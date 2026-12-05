# Distributed Concurrency Control --- SDE-2 Interview Notes

A practical guide to concurrency, database locking, transaction
isolation, optimistic and pessimistic concurrency control, distributed
locks, and a BookMyShow-style seat-booking design.

------------------------------------------------------------------------

## 1. What Is Concurrency?

Concurrency means multiple tasks make progress during overlapping
periods of time. In a backend system, many users or threads may try to
read or update the same data at nearly the same time.

### Example: Two users booking one seat

Assume seat `A10` is `AVAILABLE`.

1.  Request A reads `A10 = AVAILABLE`.
2.  Request B reads `A10 = AVAILABLE`.
3.  Request A changes it to `BOOKED`.
4.  Request B also changes it to `BOOKED`.

Both requests may believe they successfully booked the same seat. This
is a **race condition**: the result depends on the timing or
interleaving of operations.

### Critical section

A critical section is the part of a program that accesses shared mutable
state and must be protected from unsafe concurrent execution.

Typical shared state includes: - Inventory counts - Bank balances - Seat
availability - Order status - User quotas - Counters and sequence values

The goal is not to prevent all concurrency. The goal is to ensure that
concurrent operations preserve the system's correctness rules.

------------------------------------------------------------------------

## 2. Java `synchronized`

Java's `synchronized` keyword uses an object's monitor lock to ensure
that only one thread at a time executes a synchronized section protected
by the same monitor.

``` java
public class SeatCounter {
    private int availableSeats = 1;

    public synchronized boolean bookSeat() {
        if (availableSeats > 0) {
            availableSeats--;
            return true;
        }
        return false;
    }
}
```

If multiple threads call `bookSeat()` on the **same `SeatCounter`
object**, only one can execute the synchronized method at a time.

### Important limitation

Java `synchronized` coordinates threads that share the same JVM-level
monitor. It does not coordinate separate application instances.

For example:

``` text
Load balancer
   ├── Request A → Application instance 1 / JVM 1
   └── Request B → Application instance 2 / JVM 2
```

Each JVM has its own memory and monitor locks. A synchronized method in
JVM 1 does not block a synchronized method in JVM 2.

For multi-instance applications, use a shared coordination mechanism
such as: - Database transactions and locks - Atomic conditional database
updates - Distributed locks, where appropriate - A single-writer or
partitioned processing design

**Interview point:** `synchronized` is a process-local concurrency
mechanism, not a distributed lock.

------------------------------------------------------------------------

## 3. Database Transactions and ACID

A database transaction is a logical unit of work. The database should
apply it according to the transaction's guarantees.

### ACID

  -----------------------------------------------------------------------
  Property                Meaning                 Example
  ----------------------- ----------------------- -----------------------
  Atomicity               All operations happen,  A transfer must not
                          or none do              debit one account
                                                  without crediting the
                                                  other

  Consistency             Constraints and         An account balance
                          invariants remain valid cannot become negative
                                                  if the database
                                                  enforces that rule

  Isolation               Concurrent transactions Two requests should not
                          should not interfere in both consume the final
                          invalid ways            item

  Durability              Committed changes       A committed payment
                          survive failures        record remains after a
                          according to the        restart
                          database's durability   
                          guarantees              
  -----------------------------------------------------------------------

### Bank transfer example

Suppose ₹1,000 is transferred from account A to account B.

``` sql
BEGIN;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 'A';

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 'B';

COMMIT;
```

If an error occurs before commit, the transaction can be rolled back.
The database should not leave the transfer half-applied.

A real implementation should also validate sufficient funds and check
affected-row counts.

------------------------------------------------------------------------

## 4. Database Locks

Locks coordinate concurrent transactions that access the same data.

### Shared lock (S)

A shared lock is generally used for reading. Multiple transactions can
hold compatible shared locks on the same row or resource.

### Exclusive lock (X)

An exclusive lock is generally used for modifying data. It prevents
conflicting access while held.

### Basic lock compatibility

  Existing lock     Requested shared (S)   Requested exclusive (X)
  --------------- ---------------------- -------------------------
  Shared (S)                     Allowed                   Blocked
  Exclusive (X)                  Blocked                   Blocked

The exact lock granularity and behavior depend on the database engine
and query plan. Databases may lock rows, pages, index ranges, or other
resources.

------------------------------------------------------------------------

## 5. Transaction Isolation and Read Anomalies

Isolation levels determine which effects of concurrent transactions may
be visible to one another.

### 5.1 Dirty read

A transaction reads data written by another transaction that has not
committed.

Example:

1.  Transaction A changes a balance from ₹5,000 to ₹1,000 but has not
    committed.
2.  Transaction B reads ₹1,000.
3.  Transaction A rolls back.
4.  Transaction B has read a value that was never committed.


This is because At READ UNCOMMITTED isolation, the database is allowed to expose uncommitted changes to other transactions.
This can reduce some waiting because readers don't necessarily need to wait for writers to commit.
The reason dirty reads are possible is that some databases allow applications to choose weaker isolation in exchange for potentially better concurrency.

**Prevention:**

-   Use **Read Committed** or stronger. The database then returns only
    committed data, so uncommitted changes of other transactions are
    never visible.
-   Never use Read Uncommitted for correctness-sensitive flows (money,
    inventory, bookings).
-   In MVCC engines (PostgreSQL, Oracle, InnoDB at its default level)
    readers see the last committed version of a row, so dirty reads are
    prevented without readers blocking writers. PostgreSQL treats Read
    Uncommitted as Read Committed.
-   In lock-based engines, a writer holds an exclusive (X) lock until
    commit or rollback, so readers must wait (or read an older version).



### 5.2 Non-repeatable read

A transaction reads the same row twice and gets different values because
another transaction committed an update between the reads.

Example:

1.  Transaction A reads product price = ₹100.
2.  Transaction B updates the price to ₹120 and commits.
3.  Transaction A reads the same row again and sees ₹120.

**Why it happens (cause):**

Non-repeatable reads occur because the database only guarantees that
each *individual read* sees committed data. At **Read Committed**
(the default in PostgreSQL, Oracle, SQL Server), every statement gets a
fresh view of the latest committed data. It does not promise that two
statements in the same transaction see the same view. So when another
transaction commits an update between your two reads, the second read
legitimately returns the new value.(Read Committed guarantees that every individual SQL query sees committed data, but it does not guarantee that every query inside a transaction sees the same database state.)

Two mechanisms produce this, depending on the engine:

-   **Lock-based engines:** a shared (S) lock is released right after
    the read finishes, not at the end of the transaction. Once it is
    released, a writer can take the X lock, update the row and commit.
-   **MVCC engines:** each statement takes a new snapshot. A commit that
    lands between statement 1 and statement 2 is visible to statement 2.

The trade-off is deliberate: short locks / per-statement snapshots mean
less blocking and higher concurrency, at the cost of a less stable view
inside the transaction.

Timeline:

```
Time   Transaction A (Read Committed)       Transaction B
----   ----------------------------------   --------------------------
t1     BEGIN
t2     SELECT price WHERE id=1  -> 100
t3                                          BEGIN
t4                                          UPDATE price=120 WHERE id=1
t5                                          COMMIT
t6     SELECT price WHERE id=1  -> 120   <-- same query, different result
t7     COMMIT
```

Why it matters: if A used ₹100 for a decision at t2 (e.g. computing an
order total or checking a discount) and then acts on ₹120 at t6, its
logic is based on inconsistent data. Typical failure: an order total is
calculated from one price but the invoice line is written with another.

**Prevention:**

-   Use **Repeatable Read** or **Serializable**. With MVCC, the
    transaction reads from a snapshot taken at transaction start (or at
    first read), so later commits by others are invisible to it.
-   In lock-based engines, keep shared (S) locks on rows read until the
    end of the transaction (Strict 2PL), so no one can update them
    meanwhile.
-   Lock explicitly when the row will be used for a decision:
    `SELECT ... FOR UPDATE` (or `FOR SHARE`) blocks concurrent updates
    until commit.
-   Read the value once and reuse it in application memory instead of
    re-reading it inside the same transaction.
-   For a later write based on the read, use optimistic locking (a
    `version` column checked in the `UPDATE ... WHERE version = ?`) so a
    stale read is detected rather than silently overwritten.

### 5.3 Phantom read

A transaction runs the same predicate query twice and gets a different
set of rows because another transaction inserted, deleted, or changed
rows matching the predicate.

Example:

``` sql
SELECT *
FROM orders
WHERE amount > 1000;
```

A second execution may return an additional matching order inserted by
another transaction.

**Prevention:**

-   Use **Serializable** isolation. It protects the predicate, not just
    the rows already seen (via predicate/range/next-key locks, or
    SSI in PostgreSQL). Be ready to retry on serialization failures.
-   In MySQL InnoDB, Repeatable Read uses next-key/gap locks for locking
    reads (`SELECT ... FOR UPDATE`), which blocks inserts into the
    scanned range. Plain snapshot reads see a consistent snapshot.
-   In PostgreSQL, Repeatable Read uses a snapshot and already prevents
    phantoms for reads, but write skew can still occur; use Serializable
    when the invariant spans multiple rows.
-   Lock a parent/guard row (e.g. the show or account row) with
    `SELECT ... FOR UPDATE` so concurrent inserters serialize on it.
-   Enforce the invariant in the database: unique constraints,
    exclusion constraints, or a counter row updated atomically
    (`UPDATE ... SET count = count + 1 WHERE count < limit`).
-   Run the check and the insert in one atomic statement instead of
    check-then-insert in application code.

### 5.4 Standard isolation-level overview

  -----------------------------------------------------------------------
  Isolation level   Dirty reads       Non-repeatable    Phantom reads
                                      reads             
  ----------------- ----------------- ----------------- -----------------
  Read Uncommitted  Possible          Possible          Possible

  Read Committed    Prevented         Possible          Possible

  Repeatable Read   Prevented         Prevented         Possible under
                                                        the SQL standard

  Serializable      Prevented         Prevented         Prevented as
                                                        standard
                                                        serialization
                                                        anomalies
  -----------------------------------------------------------------------

**Quick prevention summary:**

  -----------------------------------------------------------------------
  Anomaly           Minimum isolation  Other mechanisms
                    level
  ----------------- ------------------ ----------------------------------
  Dirty read        Read Committed     MVCC snapshots, X locks held until
                                       commit

  Non-repeatable    Repeatable Read    `FOR UPDATE`, Strict 2PL, optimistic
  read                                 version check

  Phantom read      Serializable       Range/gap locks, guard-row lock,
                                       DB constraints, atomic statements
  -----------------------------------------------------------------------

**Important:** Real behavior varies by database engine. For example,
MVCC implementations and predicate/range locking can change the
practical behavior. Do not assume every database implements each
isolation level identically. Know the behavior of the database used by
your system.

### When to choose an isolation level

-   **Read Uncommitted:** Rarely appropriate for correctness-sensitive
    application workflows.
-   **Read Committed:** Common default; each statement sees committed
    data, but repeated reads may differ.
-   **Repeatable Read:** Useful when a transaction needs a stable view
    of rows it reads; understand engine-specific phantom behavior.
-   **Serializable:** Strongest standard isolation; can reduce
    concurrency and may cause transactions to abort and require retries.

------------------------------------------------------------------------

## 6. MVCC --- Multi-Version Concurrency Control

MVCC allows the database to maintain multiple versions of a row. A
transaction reads a version appropriate to its snapshot or visibility
rules rather than necessarily waiting for every concurrent writer.

### Example

A row has this history:

``` text
Version 1: balance = 5000
Version 2: balance = 4000
Version 3: balance = 3500
```

A transaction that started earlier may continue to see an older
committed version, while a later transaction sees a newer version,
depending on the database's isolation and snapshot rules.

### Benefits

-   Ordinary readers often do not block writers.
-   Writers may not block ordinary snapshot readers.
-   Consistent snapshots can be provided efficiently.

### What MVCC does not mean

MVCC does not eliminate all locks, write conflicts, deadlocks, or
serialization failures. Databases still need mechanisms to coordinate
writes and enforce constraints.

### MVCC in real databases

| Database        | Concurrency approach                                                                      |
|-----------------|-------------------------------------------------------------------------------------------|
| PostgreSQL      | MVCC                                                                                      |
| Oracle          | MVCC (consistent reads using undo data)                                                   |
| MySQL InnoDB    | MVCC + row-level locking                                                                  |
| SQL Server      | Lock-based by default; also supports row versioning through RCSI and Snapshot Isolation   |

------------------------------------------------------------------------

## 7. Optimistic Concurrency Control (OCC)
https://www.youtube.com/shorts/E5PkcBuWkMM,  https://www.youtube.com/shorts/zej1Q2sKvps

Optimistic concurrency control assumes conflicts are relatively
uncommon. A transaction reads data, performs work, and checks at write
time that the data has not changed unexpectedly.

A common implementation uses a **version column**.

### Example table

``` sql
CREATE TABLE movie_seats (
    seat_id BIGINT PRIMARY KEY,
    status VARCHAR(20) NOT NULL,
    version BIGINT NOT NULL DEFAULT 0
);
```

Suppose seat 101 is `AVAILABLE` with version `1`.

### Conditional update

``` sql
UPDATE movie_seats
SET status = 'BOOKED',
    version = version + 1
WHERE seat_id = 101
  AND status = 'AVAILABLE'
  AND version = 1;
```

Then inspect the affected-row count:

-   **1 row updated:** This request successfully claimed the seat.
-   **0 rows updated:** The row no longer matches the expected
    state/version. Another request may have changed it, or the seat may
    already be unavailable.

This is an atomic check-and-update operation performed by the database.

### Why the version matters

Without a version check, an application may overwrite a change made
after it read the row. The version makes the update conditional on the
exact version the application observed.

### JPA example

``` java
@Entity
public class MovieSeat {
    @Id
    private Long id;

    private String status;

    @Version
    private Long version;
}
```

With JPA optimistic locking, the persistence provider checks the version
during updates. A conflicting update can raise an
`OptimisticLockException` (often surfaced in Spring as an
`ObjectOptimisticLockingFailureException`).

### When OCC is useful

-   Conflicts are relatively rare.
-   Many requests read the same data, but relatively few modify the same
    row simultaneously.
-   You want to avoid holding locks for long periods.

### Trade-off

If conflicts are frequent, many requests may fail and need to retry.
Retrying should be bounded and use backoff where appropriate.

------------------------------------------------------------------------

## 8. Pessimistic Concurrency Control (PCC)

Pessimistic concurrency control assumes conflicts are likely. It
acquires a lock before making a change so competing transactions must
wait or fail.

### SQL example

``` sql
BEGIN;

SELECT *
FROM movie_seats
WHERE seat_id = 101
FOR UPDATE;

-- Validate the current state, then update it.
UPDATE movie_seats
SET status = 'BOOKED'
WHERE seat_id = 101
  AND status = 'AVAILABLE';

COMMIT;
```

`SELECT ... FOR UPDATE` requests a row lock in databases that support
this syntax. A competing transaction attempting a conflicting lock may
wait until the first transaction commits or rolls back.

### Spring Data JPA example

``` java
public interface MovieSeatRepository
        extends JpaRepository<MovieSeat, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM MovieSeat s WHERE s.id = :id")
    Optional<MovieSeat> findByIdForUpdate(Long id);
}
```

### When PCC is useful

-   Contention is high.
-   Conflicts are expensive to resolve after the fact.
-   The critical transaction can be kept short.

### Trade-off

Locks can cause waiting, reduce throughput, and contribute to deadlocks.
Never keep a database transaction open while waiting for a slow external
service such as a payment gateway.

------------------------------------------------------------------------

## 9. Optimistic vs. Pessimistic Concurrency Control https://www.youtube.com/shorts/sOyBdmCWVM4

  -------------------------------------------------------------------------
  Dimension               Optimistic (OCC)        Pessimistic (PCC)
  ----------------------- ----------------------- -------------------------
  Assumption              Conflicts are uncommon  Conflicts are likely

  Main technique          Validate version/state  Acquire a lock before
                          at write time           modifying

  Contending requests     May both proceed        One may wait or fail to
                          initially; one may fail acquire the lock
                          validation              

  Throughput              Often good when         Can decline under heavy
                          contention is low       contention

  Retry behavior          Conflicts commonly      Waiting may avoid some
                          require retry or        failed work, but
                          user-visible failure    timeouts/deadlocks remain
                                                  possible

  Typical mechanism       Version column /        `SELECT ... FOR UPDATE`
                          conditional update      

  Good fit                Low-contention updates  High-contention critical
                                                  sections
  -------------------------------------------------------------------------

There is no universally best approach. Choose based on contention,
transaction duration, correctness requirements, and database behavior.

------------------------------------------------------------------------

## 10. Deadlocks

A deadlock occurs when transactions wait on one another in a cycle, so
none can proceed.

### Example

-   Transaction A locks row 1.
-   Transaction B locks row 2.
-   Transaction A requests row 2 and waits for B.
-   Transaction B requests row 1 and waits for A.

``` text
Transaction A holds Lock 1 → waits for Lock 2
Transaction B holds Lock 2 → waits for Lock 1
```

### How to reduce deadlocks

1.  **Use a consistent lock order.** If transactions need rows A and B,
    always lock A before B.
2.  **Keep transactions short.** Do not perform slow network calls while
    holding database locks.
3.  **Use suitable indexes.** Poor query plans can cause broader locking
    than expected.
4.  **Access only required rows.** Keep the locked set small.
5.  **Use timeouts where appropriate.**
6.  **Retry safely.** Databases may detect a deadlock and abort one
    transaction. Retry the whole transaction with a bounded retry policy
    and backoff.
7.  **Make operations idempotent where possible.** A retry should not
    accidentally duplicate a business action.

A deadlock is not necessarily a database bug. It can be a consequence of
valid concurrent transactions acquiring locks in conflicting orders.

------------------------------------------------------------------------

## 11. Two-Phase Locking (2PL) https://www.youtube.com/watch?v=1pUaEDNLWi4

Two-Phase Locking is a locking protocol used to guarantee conflict
serializability.

It has two phases:

### Growing phase

-   A transaction may acquire locks.
-   It does not release locks.

### Shrinking phase

-   A transaction may release locks.
-   It does not acquire new locks.

``` text
Growing phase                 Shrinking phase
Acquire Lock A                 Release Lock A
Acquire Lock B                 Release Lock B
Acquire Lock C                 Release Lock C
       |                              |
       └──── lock point ──────────────┘
```

### Strict 2PL

Strict Two-Phase Locking holds exclusive locks until the transaction
commits or aborts. This helps prevent other transactions from reading or
overwriting uncommitted writes and simplifies recovery.

### Important distinction

2PL helps guarantee conflict serializability, but it does **not**
prevent deadlocks. Transactions can still acquire locks in an order that
creates a cycle.

------------------------------------------------------------------------

## 12. Distributed Locks with Redis https://www.youtube.com/shorts/kDEXrciEEwk

A distributed lock coordinates work across multiple application
instances. Redis is one possible coordination system.

### Basic acquisition

``` redis
SET lock:seat:101 unique-owner-token NX PX 10000
```

Meaning:

-   `lock:seat:101`: lock key
-   `unique-owner-token`: unique token generated by the lock owner
-   `NX`: create the key only if it does not already exist
-   `PX 10000`: set a 10-second expiry in milliseconds

If the command succeeds, the caller acquired the lock. If the key
already exists, acquisition fails.

### Safe release

Do not blindly delete the lock key. The lock may have expired and been
acquired by another owner. The original owner could then delete the new
owner's lock.

Use an atomic compare-and-delete operation, commonly implemented with a
Lua script:

``` lua
if redis.call("GET", KEYS[1]) == ARGV[1] then
    return redis.call("DEL", KEYS[1])
else
    return 0
end
```

This deletes the lock only if the stored token matches the caller's
token.

### Lease expiry and stale owners

Suppose a process acquires a 10-second lock, pauses for 15 seconds, and
then resumes. Its lock may have expired and another process may have
acquired the resource. The old process is now a **stale owner**.

A lock token alone does not necessarily prevent a stale process from
writing to the protected resource.

### Fencing tokens

A fencing token is a monotonically increasing number issued for each new
lock owner.

Example:

``` text
Owner A receives fencing token 41
Owner A pauses
Owner B receives fencing token 42
Owner B writes with token 42
Owner A resumes and tries to write with token 41
Resource rejects token 41 because 42 is newer
```

The protected resource must enforce the fencing-token rule. This is what
prevents stale owners from overwriting newer work.

**Interview point:** A Redis lock is not a replacement for database
constraints or atomic updates. For critical correctness, the resource
being protected should enforce the invariant.

------------------------------------------------------------------------

## 13. BookMyShow-Style Seat Booking Design

The core invariant is:

> A seat must not be confirmed for more than one booking for the same
> show.

### 13.1 Use a database constraint and atomic state transition

A simplified table:

``` sql
CREATE TABLE show_seats (
    show_id BIGINT NOT NULL,
    seat_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL,
    booking_id BIGINT,
    version BIGINT NOT NULL DEFAULT 0,
    PRIMARY KEY (show_id, seat_id)
);
```

The composite primary key ensures one seat record per show.

A conditional update can atomically claim an available seat:

``` sql
UPDATE show_seats
SET status = 'HELD',
    booking_id = :booking_id,
    version = version + 1
WHERE show_id = :show_id
  AND seat_id = :seat_id
  AND status = 'AVAILABLE';
```

Check the affected-row count: - 1 means the seat was claimed. - 0 means
it was no longer available.

For multiple seats, claim them in a transaction and roll back if any
required seat cannot be claimed. Use a consistent ordering of seat IDs
to reduce deadlocks.

### 13.2 Temporary holds

Do not keep a database transaction open while a user completes payment.

A better flow:

1.  User selects seats.
2.  Backend atomically changes them from `AVAILABLE` to `HELD`.
3.  Store `hold_expires_at`.
4.  Commit the transaction.
5.  User completes payment outside the database transaction.
6.  If payment succeeds, confirm the booking and mark seats `BOOKED`.
7.  If payment fails or the hold expires, release the seats.

A background worker or scheduled process can find expired holds. The
release operation must be conditional so it does not release a seat that
has already been confirmed or re-held by another request.

### 13.3 State machine

``` text
AVAILABLE
    |
    | successful hold
    v
HELD
  |  \
  |   \ payment fails / hold expires
  |    \
  v     v
BOOKED  AVAILABLE
```

In a production system, transitions should be guarded by current state,
booking identity, and relevant expiry conditions.

### 13.4 Idempotency

A client may retry a request because of a timeout even though the server
already processed it.

Use an idempotency key for operations such as booking creation or
payment initiation.

Example:

``` text
POST /bookings
Idempotency-Key: 8f1c...
```

Persist the key and the result so repeated requests with the same key do
not create duplicate bookings or charges.

### 13.5 Payment and distributed workflow

A database transaction cannot usually atomically commit both a local
database update and an external payment-provider operation.

A robust design may use: - A booking state machine - Idempotent payment
requests - Payment webhooks with signature validation - Retryable
asynchronous processing - An outbox table to publish events reliably
after a database commit - A saga or compensating action for multi-step
workflows - Reconciliation jobs for uncertain payment outcomes

Do not assume that a payment timeout means the payment failed. The
provider may have processed it while the response was lost. Query or
reconcile the provider's payment state using the provider's transaction
reference and idempotency support.

------------------------------------------------------------------------

## 14. Common Mistakes and Important Corrections

1.  **"`synchronized` prevents all double booking."**\
    It only coordinates threads sharing the relevant JVM monitor.
    Multiple application instances need shared coordination.

2.  **"MVCC means there are no locks."**\
    MVCC reduces some reader/writer blocking but does not remove all
    locks or write conflicts.

3.  **"Repeatable Read always prevents phantom reads."**\
    The SQL standard and individual database engines differ. Check the
    actual engine's implementation.

4.  **"A Redis lock guarantees correctness by itself."**\
    Expiry, pauses, network partitions, and stale owners matter. Use
    ownership-safe release and fencing where required; preserve database
    invariants.

5.  **"A transaction should remain open during payment."**\
    Avoid holding database locks while waiting on an external network
    call. Use a short hold transaction and a separate payment workflow.

6.  **"A deadlock means the database is broken."**\
    Deadlocks can result from normal concurrent access. Handle them with
    consistent lock ordering, short transactions, and safe retries.

7.  **"If an update returns zero rows, it must be a server error."**\
    It may be a legitimate concurrency conflict or a failed state
    precondition. Translate it into the correct business response.

------------------------------------------------------------------------

## 15. SDE-2 Interview Questions and Short Answers

### Q1. Why is Java `synchronized` insufficient in a horizontally scaled service?

Because each JVM has its own monitor locks and memory. Different
application instances do not share the same Java object monitor. Use a
shared database operation or distributed coordination mechanism.

### Q2. How would you prevent two users from booking the same seat?

Use an atomic conditional database update or a row lock inside a short
transaction. Check affected-row count. Add database constraints and a
robust hold/payment state machine.

### Q3. What is the difference between optimistic and pessimistic locking?

Optimistic locking validates that the row has not changed, usually with
a version column. Pessimistic locking acquires a lock before the update
so conflicting transactions wait or fail.

### Q4. What does `SELECT ... FOR UPDATE` do?

It requests a lock on the selected rows so conflicting transactions
cannot modify or lock them incompatibly until the transaction ends.
Exact semantics depend on the database.

### Q5. What is a dirty read?

Reading a value written by another transaction before that transaction
commits.

### Q6. What is a non-repeatable read?

Reading the same row twice in one transaction and seeing a different
committed value on the second read.

### Q7. What is a phantom read?

Repeating a predicate query and seeing a different set of rows because
concurrent transactions changed which rows match the predicate.

### Q8. Does MVCC eliminate deadlocks?

No. MVCC can reduce reader/writer blocking, but writes, explicit locks,
indexes, and other resources can still create conflicts and deadlocks.

### Q9. What is the difference between 2PL and Strict 2PL?

2PL separates lock acquisition and release into growing and shrinking
phases. Strict 2PL additionally holds exclusive locks until commit or
abort.

### Q10. Why use a fencing token with a distributed lock?

A process may continue after its lease expires. A newer owner may
already have acquired the lock. A monotonically increasing fencing token
lets the protected resource reject stale writes from the old owner.

### Q11. How do you handle a database deadlock?

Let the database abort a victim transaction, then retry the entire
transaction when safe, with bounded retries and backoff. Reduce
deadlocks through consistent lock order, short transactions, and
appropriate indexes.

### Q12. Why use an idempotency key in booking or payment APIs?

Clients and infrastructure retry requests. An idempotency key lets the
server recognize a repeated logical request and return the original
result rather than creating duplicate work.

------------------------------------------------------------------------

## 16. Practical Study Checklist

Use this checklist to test whether you can explain the concepts without
memorizing definitions.

-   [ ] Explain a race condition with a seat-booking example.
-   [ ] Explain the scope and limitation of Java `synchronized`.
-   [ ] Explain ACID with a bank-transfer example.
-   [ ] Distinguish shared and exclusive locks.
-   [ ] Explain dirty, non-repeatable, and phantom reads.
-   [ ] Compare the four standard isolation levels.
-   [ ] Explain MVCC and its limitations.
-   [ ] Write a version-based optimistic update.
-   [ ] Explain JPA `@Version`.
-   [ ] Write a `SELECT ... FOR UPDATE` example.
-   [ ] Compare OCC and PCC and explain when to use each.
-   [ ] Draw a deadlock cycle and explain prevention.
-   [ ] Explain growing and shrinking phases of 2PL.
-   [ ] Explain Redis lock acquisition and token-safe release.
-   [ ] Explain why fencing tokens matter.
-   [ ] Design a seat hold, payment, confirmation, and expiry flow.
-   [ ] Explain idempotency, outbox, and saga at a high level.

------------------------------------------------------------------------

## 17. A Strong SDE-2 Answer Structure

When asked to design a concurrency-sensitive feature, structure your
answer like this:

1.  **State the invariant.** What must never happen? Example: one seat
    must not have two confirmed bookings.
2.  **Identify the shared resource.** Which database row, inventory
    item, account, or aggregate is contested?
3.  **Choose the atomic boundary.** Use a conditional update,
    transaction, unique constraint, or lock.
4.  **Explain conflict behavior.** What happens to the losing request:
    wait, retry, or return a conflict?
5.  **Handle external services.** Do not hold database locks during slow
    network calls.
6.  **Handle retries.** Use idempotency keys and bounded retry policies.
7.  **Handle failures.** Cover timeouts, process crashes, payment
    uncertainty, and expired holds.
8.  **Discuss scale and observability.** Mention indexes, contention,
    metrics, deadlock rates, queue lag, and reconciliation.

A good SDE-2 answer does more than name a lock. It explains the
invariant, the atomic operation that enforces it, and what happens when
requests race or components fail.

------------------------------------------------------------------------

## 18. Detailed Notes: X Lock Lifetime and How MVCC Works

### 18.1 Does the X lock release after UPDATE or at COMMIT?

**The X (exclusive) lock is generally held until the transaction commits
or rolls back, not merely until the UPDATE statement finishes.**

``` sql
-- Transaction B
BEGIN;

UPDATE products
SET price = 120
WHERE id = 101;

-- UPDATE finishes here

-- Other business operations...

COMMIT;
```

| Step | Transaction B    | X lock           |
|------|------------------|------------------|
| 1    | BEGIN            | Not acquired yet |
| 2    | UPDATE executes  | Acquired         |
| 3    | UPDATE finishes  | Still held       |
| 4    | Other operations | Still held       |
| 5    | COMMIT           | Released         |

**Why?** Until COMMIT, the transaction could still ROLLBACK:

``` sql
BEGIN;
UPDATE products SET price = 120 WHERE id = 101;
ROLLBACK;
```

The database must prevent conflicting modifications while the
transaction is still deciding whether to commit or roll back.

*Note: this describes typical transactional row-lock behaviour in
databases such as PostgreSQL and InnoDB.*

This is the difference from **shared (S) locks** at Read Committed in
lock-based engines, which can be released right after the read. Write
locks are held to the end of the transaction (see Strict 2PL, section
11).

### 18.2 MVCC from scratch

**MVCC = Multi-Version Concurrency Control.**

Forget shared and exclusive locks for a moment. Imagine a notebook
holding a product's price.

Initially: product **iPhone**, price **₹100** (Version 1).

Two transactions start:

-   **A** wants to read the price.
-   **B** wants to update the price to ₹120.

#### Step 1. Transaction A reads ₹100

``` sql
BEGIN;
SELECT price FROM products WHERE id = 101;   -- sees ₹100 (Version 1)
```

A has finished its SELECT, but its transaction is still open.

#### Step 2. Transaction B updates the price

``` sql
BEGIN;
UPDATE products SET price = 120 WHERE id = 101;
```

Instead of destroying the old value, MVCC keeps multiple versions of
the row:

``` text
Version 1: price = 100   (old, previous row version)
Version 2: price = 120   (new, created by B, NOT committed yet)
```

Because B has not committed, other normal transactions cannot see the
uncommitted ₹120.

#### Step 3. Transaction B commits

``` sql
COMMIT;
```

₹120 is now committed and visible to subsequent Read Committed queries.
The old ₹100 version may still exist, because some transactions (older
snapshots) may still need it.

> **Key idea:** the database retains older versions so that readers can
> access the version appropriate to their snapshot.

#### Step 4. Transaction A reads again

``` sql
SELECT price FROM products WHERE id = 101;
```

At PostgreSQL's Read Committed level, every new SQL statement gets a
fresh snapshot. The database checks:

-   Is ₹100 the latest committed version? No.
-   Has ₹120 been committed? Yes.
-   Should this new SELECT see ₹120? Yes.

**Result: A sees ₹120.** That is how a non-repeatable read happens
under MVCC.

### 18.3 How MVCC decides which version to show

Assume the row has two committed versions:

| Version | Price | Committed? |
|---------|-------|------------|
| V1      | ₹100  | Yes        |
| V2      | ₹120  | Yes        |

**Case A: Read Committed**

``` sql
BEGIN;
SELECT price FROM products WHERE id = 101;   -- ₹100
-- B updates and commits ₹120
SELECT price FROM products WHERE id = 101;   -- ₹120
```

Each SELECT gets a new snapshot, so the two reads differ.

**Case B: Repeatable Read (PostgreSQL)**

``` sql
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SELECT price FROM products WHERE id = 101;   -- ₹100
-- B updates and commits ₹120
SELECT price FROM products WHERE id = 101;   -- ₹100
COMMIT;
```

A uses one transaction-level snapshot for both reads. Even though ₹120
is committed, A keeps seeing ₹100.

| Isolation level (PostgreSQL) | Snapshot taken | Read 1 | Read 2 |
|------------------------------|----------------|--------|--------|
| Read Committed               | Per statement  | ₹100   | ₹120   |
| Repeatable Read              | Per transaction| ₹100   | ₹100   |

### 18.4 Lock-based vs MVCC: the fundamental difference

**Lock-based approach**

-   Readers acquire shared locks in implementations that use read locks.
-   Writers need exclusive locks.
-   Conflicting locks cause transactions to wait.
-   At Read Committed, read locks can be released after each statement.

**MVCC approach**

-   The database maintains multiple row versions.
-   Readers select a visible version using a snapshot.
-   Readers generally don't block writers.
-   At Read Committed, each statement gets a fresh snapshot.

**Clarification:** MVCC does not mean there are no locks. PostgreSQL and
MySQL InnoDB still use locks for updates and other operations. MVCC
mainly helps with consistent reads without requiring ordinary readers to
block writers.

### 18.5 Check your understanding

**Question:** Transaction A starts at Read Committed and reads ₹100.
Transaction B updates the price to ₹150 and commits. Transaction A reads
the same row again. What happens in PostgreSQL?

-   A. Transaction A sees ₹150.
-   B. Transaction A sees ₹100.
-   C. Transaction A must wait until B commits.
-   D. Transaction A automatically rolls back.

**Answer: A.** Read Committed takes a fresh snapshot per statement, and
B has already committed. B (₹100) would be correct only at Repeatable
Read. C is wrong because B has already committed and readers don't block
on writers under MVCC. D is wrong because nothing conflicts.

### 18.6 One sentence to remember for interviews

> MVCC allows multiple versions of a database row to coexist, and the
> database uses transaction snapshots to decide which version a query is
> allowed to see.
