# Observer Design Pattern — Complete Notes (video, UML, Java, JavaScript/Node, React, interview Q&A)

**Source video:** Observer Design Pattern (the iPhone stock "Notify me" example)
**Channel (author of the video):** Concept && Coding - by Shrayansh
**Playlist:** Low Level Design from Basics to Advanced
**Related notes:** [StrategyDesignPattern](../StrategyDesignPattern/UML-and-Design-Notes.md), [AdapterDesignPattern](../AdapterDesignPattern/UML-and-Design-Notes.md), [ProxyDesignPattern](../ProxyDesignPattern/UML-and-Design-Notes.md)

> **Source note:** No transcript of the video was available while writing these notes. These notes come from the code in this folder plus standard knowledge of the Observer pattern. Part 1 therefore has **no timestamps and no quotes**. Please check Part 1 against the video and add any term the video uses that is missing here. Terms and code marked **(extra)** are not in the code of this folder but are commonly asked in interviews.

---

## Table of Contents

1. [What the Video Covers](#part-1--what-the-video-covers)
2. [What Problem Are We Solving? (short version)](#part-2--what-problem-are-we-solving-short-version)
3. [The Problem: Polling and Tight Coupling](#part-3--the-problem-polling-and-tight-coupling)
4. [What Happens Without the Pattern? (step by step)](#part-4--what-happens-without-the-pattern-step-by-step)
5. [The Solution: Observer Pattern](#part-5--the-solution-observer-pattern)
6. [Keywords / Terms](#part-6--keywords--terms)
7. [UML Class Diagram](#part-7--uml-class-diagram)
8. [IS-A and HAS-A Relationships in This Design](#part-8--is-a-and-has-a-relationships-in-this-design)
9. [Why Does Each Class Exist?](#part-9--why-does-each-class-exist)
10. [What Does This Method Signature Mean?](#part-10--what-does-this-method-signature-mean)
11. [Object Creation and Call Flow](#part-11--object-creation-and-call-flow)
12. [Project Structure and How to Run](#part-12--project-structure-and-how-to-run)
13. [JavaScript / Node Version](#part-13--javascript--node-version)
14. [React Version](#part-14--react-version)
15. [Real-World Uses](#part-15--real-world-uses)
16. [Interview-Ready Notes](#part-16--interview-ready-notes)
17. [Quick Interview Questions (with answers)](#part-17--quick-interview-questions-with-answers)
18. [10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)](#part-18--10-sde-2-level-interview-questions--set-1-design--java-with-model-answers)
19. [SDE-2 Interview Questions — Set 2 (UML and code, with model answers)](#part-19--sde-2-interview-questions--set-2-uml-and-code-with-model-answers)
20. [5 Interview Questions for JavaScript / Node / React (with model answers)](#part-20--5-interview-questions-for-javascript--node--react-with-model-answers)
21. [Quick Revision](#part-21--quick-revision)

---

## Part 1 — What the Video Covers

> These points are reconstructed from the code in this folder (no timestamps, no quotes). Verify them against the video.

1. **The real-life scenario:** an e-commerce site shows "Out of stock" for an iPhone, and the page offers a **"Notify me"** button. Users who click it want an alert (by email or on mobile) as soon as the iPhone comes back in stock.
2. **The Observable (also called the Subject):** the iPhone stock is the thing being watched. The code models it with the interface `StocksObservable` and the concrete class `IphoneObservableImpl`.
3. **The Observers (also called Subscribers or Listeners):** the users who clicked "Notify me". The code models them with the interface `NotificationAlertObserver` and the concrete classes `EmailAlertObserverImpl` (an alert by email) and `MobileAlertObserverImpl` (an alert by mobile message).
4. **The Observable's methods:** `add(observer)` (subscribe), `remove(observer)` (unsubscribe), `notifySubscribers()` (loop over the list and call `update()` on each observer), `setStockCount(int)` (the state change that triggers the notification) and `getStockCount()` (lets an observer read the current state).
5. **The Observer's method:** `update()`, which the observable calls when the state changes.
6. **HAS-A in both directions:** the observable HAS-A list of observers (`List<NotificationAlertObserver> observerList`), and each concrete observer HAS-A reference to the observable (`StocksObservable observable`), so that an observer can pull data such as `getStockCount()` and can work with more than one observable.
7. **Notification rule:** `IphoneObservableImpl.setStockCount()` notifies subscribers only when the stock was `0` before the update ("back in stock"), and then adds the new stock.
8. **The client:** `Store.java` creates one observable and three observers (two email, one mobile), registers them with `add(...)`, and calls `setStockCount(10)`, which sends three alerts.

---

## Part 2 — What Problem Are We Solving? (short version)

An e-commerce site shows the iPhone as "Out of stock" with a **"Notify me"** button.
Users who click the button want an alert (by email or by mobile message) as soon as
the iPhone is back in stock.

Without the Observer pattern there are two bad options. In the first option, every
user's alert service keeps asking the stock "are you available yet?" (this is called
**polling**), which wastes CPU and network calls and adds delay. In the second option,
the stock class itself calls `sendMail(...)` and `sendSms(...)` for every user (this
is **tight coupling**), so every new channel (for example WhatsApp or push alerts)
forces an edit to the stock class, which breaks the Open/Closed Principle.

With the Observer pattern, the iPhone stock (the **observable**, also called the
**subject**) keeps a list of **observers** (also called **subscribers** or
**listeners**) behind the `NotificationAlertObserver` interface. When the stock goes
from 0 to a positive number, the observable calls `update()` on every observer. The
observable never knows which concrete channel it is talking to. This is a
**one-to-many dependency**: one observable, many observers.

---

## Part 3 — The Problem: Polling and Tight Coupling

Imagine there is no pattern. Two naive designs exist, and both are bad.

**Bad design 1 — polling (the observers keep asking):**

```java
// Each user's alert service asks the stock again and again.
while (true) {
    if (iphoneStock.getStockCount() > 0) { sendMail("xyz1@gmail.com", "in stock"); break; }
    Thread.sleep(5000);   // wasted CPU, wasted network calls, and up to 5 seconds of delay
}
```

- **Polling wastes resources:** thousands of users each ask "is it in stock?" every few seconds, and almost every answer is "no".
- **Polling adds delay:** a user learns about the stock only at the next poll.
- **Polling scales badly:** the load grows with (number of users × poll frequency).

**Bad design 2 — tight coupling (the stock class knows every alert type):**

```java
public class IphoneStock {
    List<String> emails; List<String> mobileUsers;   // concrete knowledge of every channel
    public void setStockCount(int n) {
        for (String e : emails) sendMail(e, "in stock");
        for (String u : mobileUsers) sendSms(u, "in stock");
        // adding WhatsApp or push alerts means EDITING this class again
    }
}
```

- **Tight coupling:** the stock class depends on every concrete notification channel.
- **Open/Closed Principle is violated:** a new channel (WhatsApp, push notification) forces an edit to the stock class.
- **Single Responsibility Principle is violated:** the stock class manages stock and also sends emails and messages.

---

## Part 4 — What Happens Without the Pattern? (step by step)

Without the pattern, the iPhone stock class would hold concrete lists such as
`List<String> emails` and `List<String> mobileUsers`, and its `setStockCount(...)`
would call `sendMail(...)` and `sendSms(...)` directly. Every new channel would mean
editing the stock class (an Open/Closed Principle violation), and the stock class
would do two jobs, managing stock and sending messages (a Single Responsibility
Principle violation). The other option, polling, would make every alert service ask
`getStockCount()` again and again, which wastes resources and delays the alert.

The Observer pattern creates one clean notification path:
1. The client (or the user clicking "Notify me") subscribes an observer with `add(...)`.
2. The observable stores the observer in its list.
3. The observable's state changes (`setStockCount(10)`).
4. The observable calls `notifySubscribers()`, which calls `update()` on each observer.
5. Each observer reacts in its own way (email or mobile message) and may pull more data with `getStockCount()`.
6. An observer that no longer wants alerts is removed with `remove(...)`.

---

## Part 5 — The Solution: Observer Pattern

**Step 1 — The Observer interface** ([`Observer/NotificationAlertObserver.java`](Observer/NotificationAlertObserver.java)) is the contract that every subscriber follows:

```java
public interface NotificationAlertObserver {
    public void update();
}
```

**Step 2 — The Observable interface** ([`Observable/StocksObservable.java`](Observable/StocksObservable.java)) is the contract of the thing being watched:

```java
public interface StocksObservable {
    public void add(NotificationAlertObserver observer);     // subscribe
    public void remove(NotificationAlertObserver observer);  // unsubscribe
    public void notifySubscribers();                         // call update() on every observer
    public void setStockCount(int newStockAdded);            // the state change
    public int getStockCount();                              // observers PULL the state with this
}
```

**Step 3 — The Concrete Observable** ([`Observable/IphoneObservableImpl.java`](Observable/IphoneObservableImpl.java)) HAS-A list of observers and notifies them:

```java
public class IphoneObservableImpl implements StocksObservable {
    public List<NotificationAlertObserver> observerList = new ArrayList<>();
    public int stockCount = 0;

    public void add(NotificationAlertObserver observer)    { observerList.add(observer); }
    public void remove(NotificationAlertObserver observer) { observerList.remove(observer); }

    public void notifySubscribers() {
        for (NotificationAlertObserver observer : observerList) {
            observer.update();
        }
    }

    public void setStockCount(int newStockAdded) {
        if (stockCount == 0) {          // "back in stock" only when the old count was 0
            notifySubscribers();        // NOTE: this runs BEFORE stockCount changes (see Part 6, term 30)
        }
        stockCount = stockCount + newStockAdded;
    }

    public int getStockCount() { return stockCount; }
}
```

**Step 4 — The Concrete Observers** ([`Observer/EmailAlertObserverImpl.java`](Observer/EmailAlertObserverImpl.java), [`Observer/MobileAlertObserverImpl.java`](Observer/MobileAlertObserverImpl.java)) each HAS-A reference to the observable:

```java
public class EmailAlertObserverImpl implements NotificationAlertObserver {
    String emailId;
    StocksObservable observable;        // the observable that this observer watches

    public EmailAlertObserverImpl(String emailId, StocksObservable observable) {
        this.observable = observable;
        this.emailId = emailId;
    }

    public void update() { sendMail(emailId, "product is in stock hurry up!"); }

    private void sendMail(String emailId, String msg) {
        System.out.println("mail sent to: " + emailId);
    }
}
```

`MobileAlertObserverImpl` (the mobile channel) is the same, with a `userName` field and `sendMsgOnMobile(...)`, which prints `msg sent to: <userName>`.

**Why does the observer hold a reference to the observable?** Because `update()` takes no arguments, an observer that needs data must **pull** it from the observable, for example `observable.getStockCount()`. The reference also tells the observer *which* observable is calling it when one observer watches several observables. In this folder's code the observers store the reference but do not call `getStockCount()` yet; they only print a fixed message.

**Step 5 — The Client** ([`Store.java`](Store.java)) wires everything:

```java
StocksObservable iphoneStockObservable = new IphoneObservableImpl();
NotificationAlertObserver observer1 = new EmailAlertObserverImpl("xyz1@gmail.com", iphoneStockObservable);
NotificationAlertObserver observer2 = new EmailAlertObserverImpl("xyz2@gmail.com", iphoneStockObservable);
NotificationAlertObserver observer3 = new MobileAlertObserverImpl("xyz_username", iphoneStockObservable);
iphoneStockObservable.add(observer1);
iphoneStockObservable.add(observer2);
iphoneStockObservable.add(observer3);
iphoneStockObservable.setStockCount(10);   // 0 -> 10 triggers three alerts
```

**What we gained:**
- **Loose coupling:** the observable knows only the `NotificationAlertObserver` interface, never `EmailAlertObserverImpl` or `MobileAlertObserverImpl`.
- **No polling:** observers are told (a "push" of the event) exactly when the state changes.
- **Open/Closed Principle:** a new channel (for example a WhatsApp alert) is one new class that implements `NotificationAlertObserver`; `IphoneObservableImpl` does not change.
- **Runtime flexibility:** users can subscribe and unsubscribe while the program runs, with `add(...)` and `remove(...)`.
- **(extra) Dependency Inversion Principle:** both sides depend on abstractions (`StocksObservable` and `NotificationAlertObserver`).

---

## Part 6 — Keywords / Terms

### Core terms from the code in this folder

1. **Observer Design Pattern** is a **behavioural** design pattern (one of the 23 GoF patterns) in which an object called the **observable** keeps a list of dependent objects called **observers** and notifies them automatically whenever its state changes.

2. **The GoF definition of Observer** is: *"Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically."* GoF stands for the "Gang of Four" (Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, the authors of the 1994 book "Design Patterns").

3. **Nicknames of the Observer pattern** are **Publish-Subscribe** (loosely; see term 18), **Dependents**, **Listener pattern**, **Event-Listener pattern** and **Subscriber pattern**. Interviewers often say "pub-sub" when they mean Observer.

4. **Observable** (also called the **Subject** in GoF, or the **Publisher**) is the object whose state is being watched. In this code the observable interface is `StocksObservable`.

5. **Concrete Observable** (also called the **Concrete Subject**) is the class that really stores the state and the list of observers. In this code it is `IphoneObservableImpl` (the iPhone stock).

6. **Observer** (also called the **Subscriber** or the **Listener**) is the object that wants to be told about a change. In this code the observer interface is `NotificationAlertObserver`.

7. **Concrete Observer** is a class that implements the observer interface with real reaction logic. In this code they are `EmailAlertObserverImpl` (which sends an email alert) and `MobileAlertObserverImpl` (which sends a mobile message alert).

8. **Client** is the code that creates the observable and the observers and connects them. In this code the client is `Store.java` (the store that sells the iPhone).

9. **`add(observer)`** (also called **subscribe**, **attach**, **register** or **addListener**) puts an observer into the observable's list. This is what happens when a user clicks "Notify me".

10. **`remove(observer)`** (also called **unsubscribe**, **detach**, **deregister** or **removeListener**) takes an observer out of the list, so it gets no further alerts.

11. **`notifySubscribers()`** (also called **notifyObservers**, **notifyAll** in some books, **publish**, **emit** or **fire**) loops over the list and calls `update()` on every observer.

12. **`update()`** (also called the **callback**, the **handler** or the **listener method**) is the method on the observer that the observable calls. Here it takes no arguments.

13. **`setStockCount(int newStockAdded)`** is the **state change** (the event trigger). Despite the name "set", it **adds** `newStockAdded` to the current stock.

14. **`getStockCount()`** is the getter that observers use to **pull** the current state from the observable.

15. **"Notify me" button** is the real-world UI example from the video: users who click it become observers of the iPhone's stock.

16. **One-to-many dependency** means that one observable has many dependent observers. In `Store.java`, one `IphoneObservableImpl` has three observers.

17. **HAS-A in both directions:** the observable HAS-A `List<NotificationAlertObserver>` (the list of subscribers), and each concrete observer HAS-A `StocksObservable` reference (the observable that the observer watches). The IS-A relationships are `IphoneObservableImpl` IS-A `StocksObservable` and each concrete observer IS-A `NotificationAlertObserver`.

### Push vs pull, and related ideas

18. **Publish-Subscribe vs Observer:** in the **Observer** pattern the observable holds direct references to its observers and calls them itself, usually synchronously and in the same process, so the two sides know each other through interfaces. In **Publish-Subscribe** (pub-sub) a **message broker** or **event bus** sits in the middle (for example Kafka, RabbitMQ, Redis Pub/Sub, Google Pub/Sub), publishers send messages to a **topic** or **channel**, subscribers listen on that topic, the publisher and subscriber do not know each other at all, and delivery is usually asynchronous and can cross process boundaries.

19. **Push model** means the observable sends the changed data inside the notification, for example `update(int newStockCount)` or `update(StockEvent event)`. The observer does not need a reference back to the observable. The downside is that every observer receives all the data even if it needs only part of it, and the method signature changes when the data changes.

20. **Pull model** means the observable sends only a signal ("something changed") through `update()`, and each observer **pulls** the data it needs by calling a getter on the observable, for example `observable.getStockCount()`. This folder's design is the pull model, which is why each observer holds a `StocksObservable` reference. The downside is an extra call and the risk of reading an inconsistent state (see term 30).

21. **Hybrid model** means the observable passes itself (or an event object) into `update(StocksObservable source)`. The old `java.util.Observer.update(Observable o, Object arg)` is a hybrid: it passes the source and an optional argument.

22. **Loose coupling** means the observable depends only on the observer interface, so new observer types can be added without editing the observable.

23. **Event-driven programming** is the wider programming style built on the Observer idea: code reacts to events (clicks, messages, state changes) instead of polling.

24. **Polling vs notification (push-based callbacks):** polling means the observer keeps asking; notification means the observable tells the observer once, at the right time.

### Java and framework terms (extra)

25. **`java.util.Observer` and `java.util.Observable` are deprecated since Java 9.** Reasons: `Observable` is a **class**, not an interface, so a class that already extends another class cannot use it; its `setChanged()` method is `protected`, so composition is awkward; it is not **serializable**-friendly or reliably **thread-safe**; the notification order is unspecified; and the event model is too weak (the argument is an untyped `Object`). The JDK recommends `java.beans.PropertyChangeListener` / `PropertyChangeSupport` or `java.util.concurrent.Flow` (reactive streams) instead.

26. **`PropertyChangeListener` and `PropertyChangeSupport`** (in `java.beans`) are the JDK's recommended replacement. A class holds a `PropertyChangeSupport` object, observers implement `propertyChange(PropertyChangeEvent evt)`, and `firePropertyChange("stockCount", oldValue, newValue)` notifies them with the old and new values (a push model).

27. **Spring `ApplicationEvent` and `@EventListener`:** in Spring, a publisher calls `applicationEventPublisher.publishEvent(new StockAvailableEvent(...))`, and any bean method annotated with `@EventListener` (or a class implementing `ApplicationListener<E>`) receives it. `@Async` makes listeners asynchronous, and `@TransactionalEventListener` runs a listener only after the transaction commits.

28. **Memory leak from lapsed listeners** (the **lapsed listener problem**): the observable's list holds **strong references** to observers, so an observer that is no longer needed but was never removed cannot be garbage-collected, and it keeps receiving notifications. Fixes: always call `remove(...)` (unsubscribe in a `finally` block, in `@PreDestroy`, or in a React cleanup function), return an unsubscribe handle from `add(...)`, or use **weak references** (`WeakReference`, `WeakHashMap`) carefully.

29. **Thread safety with `CopyOnWriteArrayList`:** `IphoneObservableImpl` uses `ArrayList`. If one thread calls `notifySubscribers()` while another calls `add(...)`/`remove(...)`, or if an observer unsubscribes itself inside `update()`, the for-each loop throws **`ConcurrentModificationException`**. Using `CopyOnWriteArrayList` gives every iteration a snapshot, so changes during iteration are safe; it suits lists that are read (notified) often and changed rarely. Other options: `synchronized` methods, or copying the list before looping. The `stockCount` field also needs `synchronized`, `volatile` or `AtomicInteger` if many threads update it.

30. **Code review point (bug) in `IphoneObservableImpl.setStockCount()`:**
    ```java
    if (stockCount == 0) { notifySubscribers(); }   // (1) notify FIRST
    stockCount = stockCount + newStockAdded;         // (2) update the state SECOND
    ```
    - **Bug A — notify before update:** the method calls `notifySubscribers()` **before** it changes `stockCount`. In a pull model, an observer's `update()` would call `observable.getStockCount()` and read **`0`**, not `10`. So a message such as "10 iPhones are now in stock" would say "0 iPhones are now in stock". (The observers in this folder do not call `getStockCount()` yet, so the printed output is not affected today, but the bug appears as soon as any observer pulls the data.) The rule is: **change the state first, then notify**.
    - **Bug B — notification depends only on the old value:** the check `stockCount == 0` looks only at the old value. Calling `setStockCount(0)` while the stock is `0` still notifies everyone that the product is "in stock", although nothing was added. A negative value is also accepted. The correct condition is "the old count was 0 **and** the new count is greater than 0".
    - **Corrected version:**
      ```java
      public synchronized void setStockCount(int newStockAdded) {
          if (newStockAdded <= 0) return;                  // nothing was added
          int oldCount = stockCount;
          stockCount = stockCount + newStockAdded;         // (1) update the state first
          if (oldCount == 0 && stockCount > 0) {           // (2) a real "back in stock" transition
              notifySubscribers();                          // (3) observers now read the new value
          }
      }
      ```
    - **Other review points:** `observerList` and `stockCount` are `public`, which breaks **encapsulation** (anyone can change the list or the stock without going through the methods), so they should be `private`; `add(...)` allows the same observer twice (use a `Set` such as `LinkedHashSet`, or check before adding); one observer that throws an exception stops the loop, so the remaining observers are not notified (wrap each `update()` in try/catch); and the method name `setStockCount` suggests "set" but the code "adds", so `addStock(int)` is a clearer name.

31. **Notification order:** the GoF pattern does **not** guarantee the order in which observers are notified. With `ArrayList` the order is the insertion order (observer1, observer2, observer3), but code must not depend on it. If order matters, make it explicit (a priority, or Spring's `@Order` on listeners).

32. **Synchronous vs asynchronous notification:** in this code `update()` runs on the caller's thread, so a slow email server would block `setStockCount()`. Production code hands notifications to an `ExecutorService`, a message queue or `@Async` listeners.

33. **Cascade / update storm:** if observers themselves change observables, one change can trigger a chain (or an infinite loop) of notifications. Guard with a "changed" flag, or batch the updates.

34. **Reactive programming:** RxJava, Project Reactor (`Flux`/`Mono`) and Java 9 `java.util.concurrent.Flow` (`Publisher`, `Subscriber`, `Subscription`) are the Observer pattern plus **back-pressure** (the subscriber controls how fast it receives data), operators and completion/error signals.

35. **Mediator vs Observer:** a Mediator centralises communication among many objects in one coordinator object; an Observer lets one subject broadcast to many listeners. An **event bus** is often a mediator built from observers.

### Extra terms for JavaScript / Node / React

36. **Node.js `EventEmitter`** (in the `events` module) is the Observer pattern built into Node: `emitter.on(event, listener)` subscribes, `emitter.off(event, listener)` (or `removeListener`) unsubscribes, `emitter.once(...)` listens one time, and `emitter.emit(event, data)` notifies listeners **synchronously, in registration order** (a push model). Node prints a **`MaxListenersExceededWarning`** after 10 listeners on one event, which is a hint of a listener leak. Streams, HTTP servers and sockets are all `EventEmitter`s.

37. **DOM `addEventListener` / `removeEventListener`** is the Observer pattern in the browser: the element is the observable and the callback is the observer.

38. **RxJS** is a library of **Observables** (lazy streams of values over time). `observable.subscribe(observer)` returns a `Subscription`, `subscription.unsubscribe()` stops it, and a **`Subject`** (or `BehaviorSubject`, which also remembers the latest value) is the closest match to the GoF subject with many observers. Angular uses RxJS everywhere.

39. **React `useEffect` subscriptions:** a component subscribes inside `useEffect` and **returns a cleanup function** that unsubscribes. Without the cleanup, every re-mount adds another listener, which is a memory leak and causes duplicate updates and "setState on an unmounted component" problems.

40. **`useSyncExternalStore`** (React 18) is the official hook for subscribing a component to an external observable store. It takes `subscribe(callback)` (which must return an unsubscribe function) and `getSnapshot()` (a pull of the current value).

41. **State-management libraries are observers:** Redux (`store.subscribe(listener)`), Zustand, MobX (observable state and observer components), and the React Context provider (consumers re-render when the value changes) all use the Observer idea.

---

## Part 7 — UML Class Diagram

```mermaid
classDiagram
    direction LR

    class StocksObservable {
        <<interface>>
        +add(observer: NotificationAlertObserver) void
        +remove(observer: NotificationAlertObserver) void
        +notifySubscribers() void
        +setStockCount(newStockAdded: int) void
        +getStockCount() int
    }

    class IphoneObservableImpl {
        +observerList: List~NotificationAlertObserver~
        +stockCount: int = 0
        +add(observer: NotificationAlertObserver) void
        +remove(observer: NotificationAlertObserver) void
        +notifySubscribers() void
        +setStockCount(newStockAdded: int) void
        +getStockCount() int
    }

    class NotificationAlertObserver {
        <<interface>>
        +update() void
    }

    class EmailAlertObserverImpl {
        ~emailId: String
        ~observable: StocksObservable
        +EmailAlertObserverImpl(emailId: String, observable: StocksObservable)
        +update() void
        -sendMail(emailId: String, msg: String) void
    }

    class MobileAlertObserverImpl {
        ~userName: String
        ~observable: StocksObservable
        +MobileAlertObserverImpl(userName: String, observable: StocksObservable)
        +update() void
        -sendMsgOnMobile(userName: String, msg: String) void
    }

    class Store {
        +main(args: String[]) void
    }

    StocksObservable <|.. IphoneObservableImpl : implements / IS-A
    NotificationAlertObserver <|.. EmailAlertObserverImpl : implements / IS-A
    NotificationAlertObserver <|.. MobileAlertObserverImpl : implements / IS-A
    IphoneObservableImpl "1" o-- "0..*" NotificationAlertObserver : HAS-A list\n(one-to-many, aggregation)
    EmailAlertObserverImpl --> StocksObservable : HAS-A reference\n(pulls getStockCount)
    MobileAlertObserverImpl --> StocksObservable : HAS-A reference\n(pulls getStockCount)
    StocksObservable ..> NotificationAlertObserver : method parameter type
    Store ..> IphoneObservableImpl : creates observable
    Store ..> EmailAlertObserverImpl : creates 2 observers
    Store ..> MobileAlertObserverImpl : creates 1 observer
```

**Visibility note:** `+` means `public`, `-` means `private`, and `~` means
package-private (no modifier in Java). In the code, `observerList` and `stockCount`
are `public`, while `emailId`, `userName` and `observable` in the observers have no
modifier, so they are package-private.

**UML arrow key**

- `--|>` / hollow triangle: generalization or inheritance (`extends`).
- `..|>` / hollow triangle with dashed line: realization (`implements` an interface).
- `-->`: association / HAS-A reference in this example.
- `o--` / hollow diamond: aggregation (a HAS-A where the whole holds the parts but does not own their lifecycle). Here the observable holds a list of observers that the client created.
- `*--` / filled diamond: composition (the whole owns and creates the part; the part dies with the whole). This example does not use composition.
- `..>`: dependency / uses temporarily (for example, method parameter or local variable).
- `"0..*"`: multiplicity (zero or more observers can be in the list).

### Text version of the UML diagram

```text
                       HAS-A (list of observers, one-to-many)
 ┌─────────────────────────────────────┐ 1          * ┌──────────────────────────────────┐
 │ <<interface>> StocksObservable      │◇────────────▶│ <<interface>>                    │
 │ (Observable / Subject)              │              │ NotificationAlertObserver        │
 │ + add(NotificationAlertObserver)    │              │ (Observer)                       │
 │ + remove(NotificationAlertObserver) │              │ + update(): void                 │
 │ + notifySubscribers(): void         │              └───────────────▲──────────────────┘
 │ + setStockCount(int): void          │                              │ implements (IS-A)
 │ + getStockCount(): int              │              ┌───────────────┴──────────────────┐
 └──────────────────▲──────────────────┘              │                                  │
                    │ implements (IS-A)   ┌───────────┴─────────────┐   ┌────────────────┴──────────┐
 ┌──────────────────┴──────────────────┐  │ EmailAlertObserverImpl  │   │ MobileAlertObserverImpl   │
 │ IphoneObservableImpl                │  │ (Concrete Observer)     │   │ (Concrete Observer)       │
 │ (Concrete Observable)               │  │ emailId: String         │   │ userName: String          │
 │ + observerList: List<Notification.. │  │ observable: StocksObs.. │   │ observable: StocksObs..   │
 │ + stockCount: int = 0               │  │ + update(): void        │   │ + update(): void          │
 │ + add / remove / notifySubscribers  │  │ - sendMail(String,      │   │ - sendMsgOnMobile(String, │
 │ + setStockCount / getStockCount     │  │            String)      │   │            String)        │
 └─────────────────────────────────────┘  └───────────┬─────────────┘   └─────────────┬─────────────┘
                    ▲                                 │  HAS-A (reference back,        │
                    └─────────────────────────────────┴──── used to PULL getStockCount)┘

 Store (Client) ── creates ──▶ IphoneObservableImpl, 2 × EmailAlertObserverImpl, 1 × MobileAlertObserverImpl
```

- **IS-A arrows** (realization, `implements`): `IphoneObservableImpl` IS-A `StocksObservable`; `EmailAlertObserverImpl` and `MobileAlertObserverImpl` each IS-A `NotificationAlertObserver`.
- **HAS-A arrow from the observable** (aggregation, one-to-many): the observable holds a list of observers but does not create them or own their lifetime.
- **HAS-A arrow from each observer** (association): each concrete observer holds a `StocksObservable` reference so it can pull the state.
- A full mermaid class diagram and sequence diagram are in [UML-and-Design-Notes.md](UML-and-Design-Notes.md).

---

## Part 8 — IS-A and HAS-A Relationships in This Design

| From | To | Relationship | Why? | Java evidence |
|---|---|---|---|---|
| `IphoneObservableImpl` | `StocksObservable` | IS-A (realization) | The iPhone stock promises to provide every observable method, so the client and the observers can use it through the interface. | `implements StocksObservable` |
| `EmailAlertObserverImpl` | `NotificationAlertObserver` | IS-A (realization) | The email alert can be put into the observer list and called through `update()`. | `implements NotificationAlertObserver` |
| `MobileAlertObserverImpl` | `NotificationAlertObserver` | IS-A (realization) | The mobile alert can be put into the same observer list as the email alert. | `implements NotificationAlertObserver` |
| `IphoneObservableImpl` | `NotificationAlertObserver` | HAS-A (aggregation, one-to-many) | The observable must remember who subscribed so it can notify all of them. It does not create the observers. | `List<NotificationAlertObserver> observerList = new ArrayList<>();` |
| `EmailAlertObserverImpl` | `StocksObservable` | HAS-A (association) | The observer keeps a reference to the observable that it watches, so it can pull data such as `getStockCount()`. | `StocksObservable observable;` set in the constructor |
| `MobileAlertObserverImpl` | `StocksObservable` | HAS-A (association) | Same reason as the email observer. | `StocksObservable observable;` set in the constructor |
| `StocksObservable` | `NotificationAlertObserver` | Uses / dependency | The interface mentions the observer type in its method parameters. | `add(NotificationAlertObserver observer)`, `remove(...)` |
| `Store` | all the objects | Uses / dependency | The `main` method creates and wires the objects as local variables; it does not keep them as fields. | local variables in `main` |

**Important distinction:** A field/reference gives a structural association. A method
parameter or local variable is usually described as a dependency (uses-a), not a
long-lived HAS-A field relationship. The observable's list is a HAS-A of the
**aggregation** kind, not composition, because `Store` (the client) creates the
observers and the observers can live without the observable. The two HAS-A arrows go
in **both directions** (the observable holds the observers, and each observer holds
the observable), which is a **bidirectional association**; this is typical of the
**pull model**.

---

## Part 9 — Why Does Each Class Exist?

### `StocksObservable` — Observable / Subject (interface)
- `StocksObservable` defines the contract of anything that can be watched: `add`, `remove`, `notifySubscribers`, `setStockCount` and `getStockCount`.
- It lets the observers and the client depend on an abstraction, not on the iPhone class (the Dependency Inversion Principle).
- A new product (for example a `SamsungObservableImpl`) can implement the same interface, and the existing observers work with it unchanged.

### `IphoneObservableImpl` — Concrete Observable / Concrete Subject
- `IphoneObservableImpl` stores the real state (`stockCount`, which starts at 0) and the list of subscribers (`observerList`).
- `add(...)` and `remove(...)` change the subscription list at runtime (this is what "Notify me" and "Stop notifying me" do).
- `notifySubscribers()` loops over the list and calls `update()` on each observer in insertion order.
- `setStockCount(int)` is the state change: when the old stock is 0, it notifies everyone and then adds the new stock.
- **Code review point:** it notifies **before** it updates `stockCount`, so an observer that pulls `getStockCount()` inside `update()` would read 0, and it also notifies when `setStockCount(0)` is called while the stock is 0. The fix is to update the state first and notify only on a real change from 0 to more than 0.

### `NotificationAlertObserver` — Observer (interface)
- `NotificationAlertObserver` defines the single method `update()`, which the observable calls.
- It lets the observable treat email, mobile and any future channel the same way (polymorphism).
- Because `update()` has no parameters, this design is the **pull model**: the observer must fetch any data it needs from the observable.

### `EmailAlertObserverImpl` — Concrete Observer (email channel)
- `EmailAlertObserverImpl` holds the user's `emailId` (where the alert goes) and a `StocksObservable` reference (the observable that the observer watches).
- Its `update()` calls the private helper `sendMail(...)`, which prints `mail sent to: <emailId>`. The message text is passed but not printed.
- The private helper hides how the email is sent; a real implementation would call an email service here.

### `MobileAlertObserverImpl` — Concrete Observer (mobile channel)
- `MobileAlertObserverImpl` holds the user's `userName` (who receives the message) and a `StocksObservable` reference.
- Its `update()` calls the private helper `sendMsgOnMobile(...)`, which prints `msg sent to: <userName>`.
- Adding it did not require any change to `IphoneObservableImpl`, which shows the Open/Closed Principle.

### `Store` — Client / demo runner
- `Store` contains `main`, which Java executes first.
- It creates one `IphoneObservableImpl`, two `EmailAlertObserverImpl` objects (`xyz1@gmail.com`, `xyz2@gmail.com`) and one `MobileAlertObserverImpl` object (`xyz_username`), passing the observable into each observer's constructor.
- It registers the three observers with `add(...)` and then calls `setStockCount(10)`, which triggers the notifications.
- It declares its variables with the interface types (`StocksObservable`, `NotificationAlertObserver`), which is "program to an interface".

---

## Part 10 — What Does This Method Signature Mean?

```java
public void add(NotificationAlertObserver observer);
```

Read it from left to right:

- `public`: any class can call this method. (Interface methods are public anyway, so the word is optional here.)
- `void`: this method does not return a value. (It does not return an unsubscribe handle; that is a possible improvement.)
- `add`: the method name; its purpose is to subscribe an observer (the "Notify me" click).
- `NotificationAlertObserver`: the type of the input parameter. Because it is the **interface** type, the method accepts any concrete observer, such as `EmailAlertObserverImpl` or `MobileAlertObserverImpl`.
- `observer`: the variable name for the observer object being passed in.

A parameter is an input supplied when the method is called. For example:

```java
NotificationAlertObserver observer1 = new EmailAlertObserverImpl("xyz1@gmail.com", iphoneStockObservable);
iphoneStockObservable.add(observer1);
```

Here the `observer1` object is passed into `observer`. The `add` method does not
create the observer; the caller (`Store`) created it. `add` only stores the
reference in `observerList`.

```java
public EmailAlertObserverImpl(String emailId, StocksObservable observable)
```

Read it from left to right:

- `public`: any class can create this object.
- No return type: this is a **constructor**, not a method. Its name is the same as the class name, and it runs when the code says `new EmailAlertObserverImpl(...)`.
- `EmailAlertObserverImpl`: the class name, which is also the constructor name.
- `String emailId`: the first input, the email address where the alert goes (for example `"xyz1@gmail.com"`).
- `StocksObservable observable`: the second input, the observable that this observer watches. The type is the **interface**, so the observer can watch any product's stock, not only the iPhone.
- Inside the body, `this.observable = observable;` and `this.emailId = emailId;` copy the inputs into the fields. `this.` means "the field of this object", which separates the field from the parameter of the same name. Passing the dependency through the constructor is called **constructor injection**.

```java
public void setStockCount(int newStockAdded);
```

- `void`: nothing is returned.
- `setStockCount`: the name says "set", but the implementation **adds** `newStockAdded` to the current stock.
- `int newStockAdded`: the number of new units that arrived (for example `10`).
- Side effect: if the old stock was 0, this method calls `notifySubscribers()` (currently before it adds the stock).

```java
public void update();
```

- `void` and no parameters: the observable only says "something changed". This is the **pull model**. A **push model** signature would be `void update(int newStockCount)` or `void update(StockEvent event)`.

---

## Part 11 — Object Creation and Call Flow

```mermaid
sequenceDiagram
    actor Store as Store (client)
    participant Obs as IphoneObservableImpl
    participant E1 as EmailAlertObserverImpl (xyz1)
    participant E2 as EmailAlertObserverImpl (xyz2)
    participant M as MobileAlertObserverImpl (xyz_username)

    Store->>Obs: new IphoneObservableImpl()
    Note over Obs: observerList = [], stockCount = 0
    Store->>E1: new EmailAlertObserverImpl("xyz1@gmail.com", obs)
    Store->>E2: new EmailAlertObserverImpl("xyz2@gmail.com", obs)
    Store->>M: new MobileAlertObserverImpl("xyz_username", obs)
    Note over E1,M: Each observer stores a reference to the observable

    Store->>Obs: add(observer1)
    Store->>Obs: add(observer2)
    Store->>Obs: add(observer3)
    Note over Obs: observerList = [E1, E2, M]

    Store->>Obs: setStockCount(10)
    Obs->>Obs: stockCount == 0 ? yes
    Obs->>Obs: notifySubscribers()
    Obs->>E1: update()
    E1->>E1: sendMail -> prints "mail sent to: xyz1@gmail.com"
    Obs->>E2: update()
    E2->>E2: sendMail -> prints "mail sent to: xyz2@gmail.com"
    Obs->>M: update()
    M->>M: sendMsgOnMobile -> prints "msg sent to: xyz_username"
    Obs->>Obs: stockCount = 0 + 10 = 10 (AFTER notifying)
    Obs-->>Store: return
```

**Expected output** (derived by reading the code; it was not run because no JDK was available):

```text
mail sent to: xyz1@gmail.com
mail sent to: xyz2@gmail.com
msg sent to: xyz_username
```

---

## Part 12 — Project Structure and How to Run

```text
ObserverPattern/
├── UML-and-Design-Notes.md                    ← this file (all the notes for this pattern)
│
├── java/                                      ← Java version (JDK 8 or later)
│   ├── Store.java                             ← Client / entry point (package ObserverPattern.java)
│   ├── Observable/                            ← package ObserverPattern.java.Observable
│   │   ├── StocksObservable.java              ← Observable / Subject (interface)
│   │   └── IphoneObservableImpl.java          ← Concrete Observable (list of observers + stockCount)
│   └── Observer/                              ← package ObserverPattern.java.Observer
│       ├── NotificationAlertObserver.java     ← Observer (interface with update())
│       ├── EmailAlertObserverImpl.java        ← Concrete Observer (email alert)
│       └── MobileAlertObserverImpl.java       ← Concrete Observer (mobile message alert)
│
├── javascript-node/                           ← JavaScript (ES modules) + Node.js
│   ├── package.json
│   └── src/
│       ├── index.js                           ← Client (npm start)
│       ├── observable/                        ← StocksObservable (abstract) + IphoneObservableImpl (bug fixed)
│       ├── observer/                          ← NotificationAlertObserver (abstract) + Email / Mobile observers (pull model)
│       ├── withoutObserver/polling.js         ← the problem: polling
│       └── eventEmitter/stockEvents.js        ← (extra) Node's EventEmitter version (npm run events)
│
└── react/                                     ← React 18 + Vite
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── App.jsx                            ← "Notify me" customers, stock admin, notification log
        ├── store/createStockStore.js          ← Observable (subscribe returns an unsubscribe function)
        ├── hooks/useStock.js                  ← useSyncExternalStore (React's built-in observer hook)
        └── components/                        ← NotifyMeCustomer (observer, useEffect cleanup), StockAdminPanel
```

The JavaScript and React versions fix the `setStockCount` bug described in this file: they change the stock count **first** and notify **after**, and they notify only when the stock goes from 0 to more than 0. The Java code in `java/` is kept exactly as it was written, so the bug can be studied there.

### Run the Java version (JDK 8 or later)

The package names start at `DesignPattern/` (for example `ObserverPattern.java.Observable`), so compile from the `DesignPattern/` folder:

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern && javac -d /tmp/observer $(find ObserverPattern/java -name "*.java") && java -cp /tmp/observer ObserverPattern.java.Store
```

> No JDK was installed on the machine where these notes were written, so the program was not run. The output below was derived by reading the code line by line.

Expected output:

```text
mail sent to: xyz1@gmail.com
mail sent to: xyz2@gmail.com
msg sent to: xyz_username
```

**Why this output?** `Store` adds observer1, observer2 and observer3 in that order into an `ArrayList`. `setStockCount(10)` sees `stockCount == 0`, so it calls `notifySubscribers()`, which calls `update()` on each observer in insertion order. The two email observers print `mail sent to: ...` and the mobile observer prints `msg sent to: ...`. The message text `"product is in stock hurry up!"` is passed to `sendMail(...)`/`sendMsgOnMobile(...)` but is **not printed**. Only after the loop does `stockCount` become `10`. If `setStockCount(5)` were called again afterwards, nothing would print, because `stockCount` would no longer be `0`.

### Run the JavaScript / Node version (Node 18 or later, no dependencies)

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ObserverPattern/javascript-node && npm start
```

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ObserverPattern/javascript-node && npm run events
```

Expected output of the main part of `npm start` (the stock count is correct because the bug is fixed):

```text
=== WITH Observer Pattern (the video's example) ===
mail sent to: xyz1@gmail.com -> product is in stock hurry up! (10 left)
mail sent to: xyz2@gmail.com -> product is in stock hurry up! (10 left)
msg sent to: xyz_username -> product is in stock hurry up! (10 left)
```

### Run the React version

```bash
cd ~/Desktop/Study/LLD/src/DesignPattern/ObserverPattern/react && npm install && npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173), tick "Notify me" for some customers and click "Add 10".

---

## Part 13 — JavaScript / Node Version

The runnable code is in [`javascript-node/`](javascript-node) (see Part 12): [`IphoneObservableImpl.js`](javascript-node/src/observable/IphoneObservableImpl.js) is the Java design with the bug fixed, and [`stockEvents.js`](javascript-node/src/eventEmitter/stockEvents.js) is the `EventEmitter` version. The snippets below show the same ideas in a shorter form.

### 13.1 Class-based (a direct translation of the Java design, with the bug fixed)

```js
// The Observable (Subject)
class IphoneStockObservable {
  #observers = new Set();          // a Set prevents duplicate subscriptions
  #stockCount = 0;

  add(observer) {
    this.#observers.add(observer);
    return () => this.remove(observer);   // return an unsubscribe handle (prevents lapsed listeners)
  }
  remove(observer) { this.#observers.delete(observer); }

  notifySubscribers() {
    for (const observer of [...this.#observers]) {   // copy = safe if an observer unsubscribes itself
      try { observer.update(this); } catch (err) { console.error('observer failed', err); }
    }
  }

  setStockCount(newStockAdded) {
    if (newStockAdded <= 0) return;
    const old = this.#stockCount;
    this.#stockCount += newStockAdded;              // update the state FIRST
    if (old === 0) this.notifySubscribers();        // then notify
  }
  getStockCount() { return this.#stockCount; }
}

// A Concrete Observer that PULLS the data
class EmailAlertObserver {
  constructor(emailId) { this.emailId = emailId; }
  update(observable) {
    console.log(`mail sent to: ${this.emailId} (stock = ${observable.getStockCount()})`);
  }
}

const iphone = new IphoneStockObservable();
const unsubscribe = iphone.add(new EmailAlertObserver('xyz1@gmail.com'));
iphone.setStockCount(10);   // mail sent to: xyz1@gmail.com (stock = 10)
unsubscribe();
```

### 13.2 Node's built-in `EventEmitter` (the idiomatic Node version, push model)

```js
import { EventEmitter } from 'node:events';

class IphoneStock extends EventEmitter {
  #count = 0;
  addStock(n) {
    const old = this.#count;
    this.#count += n;
    if (old === 0 && this.#count > 0) this.emit('backInStock', { count: this.#count });
  }
}

const stock = new IphoneStock();
const onEmail = ({ count }) => console.log(`mail sent: ${count} in stock`);
stock.on('backInStock', onEmail);                       // subscribe
stock.once('backInStock', () => console.log('first restock only'));
stock.addStock(10);
stock.off('backInStock', onEmail);                      // unsubscribe (avoid leaks)
```

---

## Part 14 — React Version

The runnable app is in [`react/`](react) (see Part 12): [`createStockStore.js`](react/src/store/createStockStore.js) is the observable, [`useStock.js`](react/src/hooks/useStock.js) observes it with `useSyncExternalStore`, and [`NotifyMeCustomer.jsx`](react/src/components/NotifyMeCustomer.jsx) subscribes in `useEffect` and unsubscribes in the cleanup. The snippets below show the same ideas in a shorter form.

### 14.1 Subscribing in `useEffect` with a cleanup function

```jsx
function StockBadge({ stock }) {                 // stock = an observable with add/remove/getStockCount
  const [count, setCount] = useState(stock.getStockCount());

  useEffect(() => {
    const observer = { update: (s) => setCount(s.getStockCount()) };
    stock.add(observer);                         // subscribe on mount
    return () => stock.remove(observer);         // unsubscribe on unmount (prevents leaks)
  }, [stock]);

  return <span>{count > 0 ? `In stock (${count})` : 'Out of stock — Notify me'}</span>;
}
```

### 14.2 `useSyncExternalStore` (the React 18 way to observe an external store)

```jsx
const stockStore = {
  count: 0,
  listeners: new Set(),
  subscribe(listener) { this.listeners.add(listener); return () => this.listeners.delete(listener); },
  getSnapshot() { return this.count; },
  addStock(n) { this.count += n; this.listeners.forEach((l) => l()); },   // state first, then notify
};

function StockCount() {
  const count = useSyncExternalStore(
    stockStore.subscribe.bind(stockStore),
    stockStore.getSnapshot.bind(stockStore),
  );
  return <p>Stock: {count}</p>;
}
```

---

## Part 15 — Real-World Uses

### 15.1 In the JDK and in Java frameworks

| Where | Observable (subject) | Observer |
|---|---|---|
| `java.beans` | `PropertyChangeSupport` | `PropertyChangeListener` |
| Swing / AWT | `JButton` | `ActionListener` (`addActionListener`) |
| Servlets | the web container | `HttpSessionListener`, `ServletContextListener` |
| Java 9 `Flow` | `Flow.Publisher` | `Flow.Subscriber` |
| Spring | `ApplicationEventPublisher` | `@EventListener`, `ApplicationListener<E>` |
| RxJava / Reactor | `Observable`, `Flux`, `Mono` | `Subscriber`, `subscribe(...)` |
| Old JDK (deprecated in Java 9) | `java.util.Observable` | `java.util.Observer` |

### 15.2 Spring Boot version of the "Notify me" feature

```java
public record StockAvailableEvent(String productId, int stockCount) { }

@Service
public class InventoryService {
    private final ApplicationEventPublisher publisher;
    public InventoryService(ApplicationEventPublisher publisher) { this.publisher = publisher; }

    @Transactional
    public void addStock(String productId, int added) {
        int old = repo.getStock(productId);
        repo.setStock(productId, old + added);                    // state first
        if (old == 0 && added > 0) publisher.publishEvent(new StockAvailableEvent(productId, old + added));
    }
}

@Component
public class EmailAlertListener {
    @Async
    @TransactionalEventListener   // runs only after the stock update has committed
    public void on(StockAvailableEvent e) { /* email every user waiting for e.productId() */ }
}
```

### 15.3 Where the Observer pattern shows up in LLD interview problems

| LLD problem | Observable | Observers |
|---|---|---|
| "Notify me" on Amazon/Flipkart | product stock | email, SMS, push alerts |
| Stock market ticker | stock price | traders' dashboards, alert rules |
| YouTube channel | channel (new video) | subscribers |
| Weather station | weather data | current-conditions display, forecast display |
| Auction system | auction (new bid) | bidders |
| Elevator system | elevator position | floor displays, controller |
| Chat / group messaging | chat room | group members |
| Order tracking (Swiggy/Zomato) | order status | customer app, restaurant, delivery partner |
| Cache invalidation | config or data source | caches on each node |

---

## Part 16 — Interview-Ready Notes

- Pattern category: **Behavioural Design Pattern** (GoF).
- Main intent: define a **one-to-many dependency** so that when one object changes state, all its dependents are notified and updated automatically.
- Nicknames: **Publish-Subscribe** (loosely), **Dependents**, **Listener**, **Event-Listener**, **Subscriber** pattern.
- Participants: Subject/Observable (`StocksObservable`), Concrete Subject (`IphoneObservableImpl`), Observer (`NotificationAlertObserver`), Concrete Observers (`EmailAlertObserverImpl`, `MobileAlertObserverImpl`), Client (`Store`).
- Key methods: `add` (subscribe/attach/register), `remove` (unsubscribe/detach), `notifySubscribers` (notify/publish/emit), `update` (the callback).
- Key relationships: the observable IS-A `StocksObservable` and HAS-A list of observers (aggregation, one-to-many); each observer IS-A `NotificationAlertObserver` and HAS-A reference to the observable (association, used for pulling).
- **Push vs pull:** this code uses the pull model (`update()` has no data). The push model sends the data, ideally as an immutable event object.
- **Bug to mention in a code review:** `setStockCount` notifies before updating `stockCount`, so a pulling observer reads 0; it also notifies on `setStockCount(0)`. Update the state first, then notify only on a real 0 → >0 transition.
- **Thread safety:** `ArrayList` can throw `ConcurrentModificationException` if the list changes during notification; use `CopyOnWriteArrayList`, make the check-and-update atomic, and do not call observers while holding a lock.
- **Memory leaks:** the **lapsed listener problem**: forgotten observers stay strongly referenced; always unsubscribe.
- **Notification order** is not guaranteed by the pattern; do not depend on it.
- `java.util.Observer`/`Observable` are **deprecated since Java 9**; use `PropertyChangeListener`, `java.util.concurrent.Flow`, or Spring `ApplicationEvent` with `@EventListener`.
- JavaScript equivalents: Node `EventEmitter`, DOM `addEventListener`, RxJS `subscribe`, React `useEffect` subscriptions with cleanup, `useSyncExternalStore`.
- Do not confuse `implements` (realization, IS-A) with a field reference (association, HAS-A).

---

## Part 17 — Quick Interview Questions (with answers)

1. Why does `IphoneObservableImpl` keep a `List<NotificationAlertObserver>` instead of a list of `EmailAlertObserverImpl`?
   - Because the list must hold every kind of observer through one interface. The observable then calls `update()` without knowing the concrete channel, so new channels can be added without changing the observable.
2. Why does each observer keep a `StocksObservable observable` field?
   - Because `update()` carries no data (the pull model), the observer needs the reference to call `getStockCount()`. The reference also tells the observer which observable it is watching.
3. What prints when `Store` runs?
   - `mail sent to: xyz1@gmail.com`, then `mail sent to: xyz2@gmail.com`, then `msg sent to: xyz_username`, in the order the observers were added.
4. What happens if `setStockCount(5)` is called a second time?
   - Nothing prints, because `stockCount` is already 10, so the `stockCount == 0` check fails; the stock simply becomes 15.
5. If `update()` called `observable.getStockCount()`, what value would it see during the first notification?
   - It would see 0, because `setStockCount` calls `notifySubscribers()` before it adds the new stock. This is the main bug in the code.
6. Is Observer a structural pattern?
   - No. It is a behavioural pattern, because it is about how objects communicate.
7. Is the observable's list composition or aggregation?
   - Aggregation, because the client creates the observers and they can exist without the observable.
8. How would you add a WhatsApp alert?
   - Write one new class `WhatsAppAlertObserverImpl implements NotificationAlertObserver` and `add(...)` it to the observable. No existing class changes (the Open/Closed Principle).

---

## Part 18 — 10 SDE-2 Level Interview Questions — Set 1 (design + Java, with model answers)

### Q1. What problem does the Observer pattern solve? Explain it with the "Notify me" example.
Many objects need to react when one object's state changes, and we want neither polling nor tight coupling. Without the pattern, either every user's alert service keeps asking the stock "are you available?" (polling, which wastes CPU and network calls and adds delay), or the stock class directly calls `sendMail(...)` and `sendSms(...)` for every user (tight coupling, which violates the Open/Closed and Single Responsibility principles). The Observer pattern makes the iPhone stock an **observable** that keeps a list of **observers** behind an interface. When the stock goes from 0 to a positive value, the observable loops over the list and calls `update()` on each observer, so every channel is told exactly once and exactly on time, and new channels can be added without touching the stock class.

### Q2. Name the participants of the Observer pattern and map them to this folder's code.
The **Subject/Observable** interface is `StocksObservable`, which declares `add`, `remove`, `notifySubscribers`, `setStockCount` and `getStockCount`. The **Concrete Subject** is `IphoneObservableImpl`, which stores `observerList` and `stockCount`. The **Observer** interface is `NotificationAlertObserver`, which declares `update()`. The **Concrete Observers** are `EmailAlertObserverImpl` and `MobileAlertObserverImpl`, which hold their contact detail (an email id or a user name) and a reference to the observable. The **Client** is `Store`, which creates one observable and three observers, registers them, and changes the stock to trigger notifications.

### Q3. Review `IphoneObservableImpl.setStockCount()`. What bugs do you see and how do you fix them?
There are two logic bugs. First, the method calls `notifySubscribers()` **before** it updates `stockCount`, so in this pull-model design any observer that calls `observable.getStockCount()` inside `update()` reads `0` instead of `10`; the rule is always "change the state first, then notify". Second, the check `stockCount == 0` looks only at the old value, so `setStockCount(0)` or a negative value while out of stock still sends "in stock" alerts. The fix is to reject non-positive input, save the old count, update the count, and notify only when the old count was 0 and the new count is greater than 0. I would also make `observerList` and `stockCount` `private` (encapsulation), prevent duplicate subscriptions with a `Set`, wrap each `update()` call in try/catch so that one failing observer does not stop the others, rename the method to `addStock` because it adds rather than sets, and make it `synchronized` or use `AtomicInteger` if many threads update the stock.

### Q4. Push model vs pull model: which does this code use, and when would you pick each?
This code uses the **pull model**: `update()` carries no data, and each observer holds a `StocksObservable` reference so that it can call `getStockCount()`. The pull model keeps the `update()` signature stable and lets each observer fetch only what it needs, but it costs an extra call, couples observers to the observable's getters, and can read an inconsistent state, as the notify-before-update bug shows. The **push model** passes the data in the call, for example `update(StockEvent event)` with the product id, old count and new count; it is simpler for observers, works across threads and processes because the event is an immutable snapshot, and needs no back-reference, but every observer receives the full payload. In practice I prefer pushing an **immutable event object**, because it is the most thread-safe option and it is what `PropertyChangeEvent`, Spring `ApplicationEvent` and message queues all do.

### Q5. Why was `java.util.Observable` deprecated in Java 9, and what do you use instead?
`java.util.Observable` is a **class**, so a domain class that already extends something else cannot become observable, and that goes against "composition over inheritance". Its `setChanged()` method is `protected`, so you cannot hold an `Observable` as a field and use it through composition without subclassing. Its argument is an untyped `Object`, the order of notification is unspecified, and its thread-safety guarantees are weak, so the JDK team said the model is too limited for real applications. The replacements are `java.beans.PropertyChangeSupport` with `PropertyChangeListener` for in-process property changes, `java.util.concurrent.Flow` (or RxJava and Reactor) for reactive streams with back-pressure, Spring's `ApplicationEventPublisher` with `@EventListener` in Spring applications, or simply your own small interfaces as in this folder.

### Q6. How do you make the observable thread-safe?
With an `ArrayList`, a thread that calls `add` or `remove` while another thread is looping inside `notifySubscribers()` causes a `ConcurrentModificationException`, and so does an observer that unsubscribes itself inside `update()`. The simplest fix is `CopyOnWriteArrayList` (or `CopyOnWriteArraySet` to also avoid duplicates), which iterates over a snapshot and is ideal when notifications are frequent and subscription changes are rare. The stock count itself needs `synchronized`, a lock or an `AtomicInteger`, and the "check old value, update, decide whether to notify" sequence must be **atomic**, otherwise two threads can both see `0` and send duplicate alerts. Finally, I would **not** call observers while holding the lock, because a slow or re-entrant observer could cause contention or a deadlock; I would compute the decision inside the lock, release it, and then notify (or hand the event to an `ExecutorService`).

### Q7. What is the lapsed listener problem, and how do you prevent memory leaks in the Observer pattern?
The observable's list holds **strong references** to its observers, so an observer that is no longer used anywhere else stays alive as long as the observable lives, and it keeps receiving notifications. This is the **lapsed listener problem**, a classic memory leak in long-lived subjects such as singletons, caches, UI frameworks and event buses. Prevention: always unsubscribe when the observer's lifecycle ends (in `close()`, `@PreDestroy`, a `finally` block, or React's `useEffect` cleanup), make `add(...)` return an unsubscribe handle or an `AutoCloseable` so callers cannot forget, use `once`-style subscriptions for one-time alerts (a user who was notified about the iPhone should be removed automatically), and, only where appropriate, use weak references, knowing that a weakly held lambda observer may be garbage-collected too early.

### Q8. The email server is slow. How do you stop one observer from blocking or breaking the others?
In this code `notifySubscribers()` calls each `update()` synchronously on the caller's thread, so one slow `sendMail(...)` delays every other observer and the `setStockCount()` call itself, and one exception stops the loop. First, wrap each `update()` in try/catch and log failures so the loop continues. Second, make delivery **asynchronous**: submit each notification to an `ExecutorService`, use `CompletableFuture.runAsync`, or use Spring's `@Async @EventListener`. Third, at scale, publish one event to a message queue such as Kafka or SQS, and let separate email, SMS and push services consume it with retries, a dead-letter queue and idempotency keys, which turns the in-process Observer into a distributed **publish-subscribe** design.

### Q9. Observer vs Publish-Subscribe vs Mediator: what is the difference?
In the **Observer** pattern the subject keeps direct references to its observers (through an interface) and calls them itself, usually synchronously and in one process, so the subject knows that observers exist. In **Publish-Subscribe** a broker or event bus sits between them: publishers send messages to a topic, subscribers listen to the topic, neither side knows the other, and delivery is usually asynchronous, durable and can cross services (Kafka, RabbitMQ, Redis Pub/Sub). A **Mediator** is a central object that coordinates **many-to-many** communication between colleague objects (for example an air-traffic control tower or a chat room), while Observer is **one-to-many** broadcasting from one subject. An event bus is often described as a mediator that is built from observers.

### Q10. Design a scalable "Notify me when back in stock" feature for an e-commerce site with millions of users.
I would keep the Observer idea but split it across services. The **subscription service** stores rows `(userId, productId, channel, createdAt)` in a database indexed by `productId`, which replaces the in-memory `observerList` and survives restarts. The **inventory service** updates the stock in a transaction and, only on a real `0 → >0` transition, publishes a `BackInStock(productId, newCount)` event to Kafka using the **transactional outbox** pattern, so the event is never lost or sent for an uncommitted change. A **notification service** consumes the event, pages through the subscribers for that product, and fans out to email, SMS and push workers through separate queues, with rate limiting, retries, a dead-letter queue and an idempotency key `(userId, productId, restockId)` so that nobody gets the same alert twice. Subscriptions are removed (or marked done) after a successful notification, which avoids the lapsed listener problem, and the notification order can be fair (first come, first notified) or batched to avoid a thundering herd on the product page when the stock is small.

---

## Part 19 — SDE-2 Interview Questions — Set 2 (UML and code, with model answers)

1. **Explain the Observer pattern and why this code needs it.**
   The Observer pattern defines a one-to-many dependency in which one observable (the subject) notifies many observers when its state changes. In this code the iPhone stock (`IphoneObservableImpl`) is the observable, and the email and mobile alerts are the observers. Without the pattern, either the alert services would poll the stock repeatedly, wasting resources and adding delay, or the stock class would call every channel directly, which couples it to concrete channels and forces edits for each new channel. With the pattern, the stock class depends only on the `NotificationAlertObserver` interface, observers subscribe and unsubscribe at runtime with `add` and `remove`, and the stock class notifies them exactly when the stock changes from 0 to a positive value.

2. **Find the bugs in `setStockCount` and rewrite it.**
   The method calls `notifySubscribers()` before `stockCount = stockCount + newStockAdded`, so in this pull-model design any observer that reads `observable.getStockCount()` inside `update()` gets 0 instead of 10; the rule is to change the state first and notify afterwards. It also checks only the old value, so `setStockCount(0)` or a negative value while out of stock still sends "product is in stock" alerts. The rewrite rejects non-positive input, saves `int oldCount = stockCount`, adds the new stock, and calls `notifySubscribers()` only if `oldCount == 0 && stockCount > 0`. In a multithreaded setting I would make the method `synchronized` (or use an `AtomicInteger` with compare-and-set) so that two threads cannot both see 0 and send duplicate alerts, and I would make the fields `private` so no one can bypass the method.

3. **Push model versus pull model: which one is used here and what are the trade-offs?**
   This code uses the pull model: `update()` has no parameters, so each observer keeps a `StocksObservable` reference and must call `getStockCount()` itself. The pull model keeps the observer interface stable when new data is added and lets each observer fetch only what it needs, but it creates a bidirectional dependency, costs extra calls, and can read inconsistent state, exactly as the notify-before-update bug shows. The push model passes the data in `update(...)`, ideally as an immutable event such as `StockEvent(productId, oldCount, newCount)`; it removes the back-reference, gives every observer a consistent snapshot, and works well across threads and message queues. For production I would choose pushing an immutable event, which is what `PropertyChangeEvent`, Spring `ApplicationEvent` and Kafka messages all do.

4. **How would you make this implementation thread-safe?**
   Replace the `ArrayList` with a `CopyOnWriteArrayList` (or a `CopyOnWriteArraySet` to block duplicates), because iterating an `ArrayList` while another thread adds or removes an observer, or while an observer removes itself inside `update()`, throws `ConcurrentModificationException`. Protect the stock with a lock or an `AtomicInteger`, and make the sequence "read the old value, update, decide whether to notify" atomic so that exactly one thread performs the 0 → >0 transition. Do not call `update()` while holding the lock, because a slow or re-entrant observer could block other threads or deadlock; decide inside the lock and notify outside it. Finally, if observers are slow, hand the notifications to an `ExecutorService` so that `setStockCount` returns quickly.

5. **What is the lapsed listener problem and how do you avoid memory leaks?**
   The observable's list holds strong references, so an observer that the rest of the program has forgotten is still reachable through the list and can never be garbage-collected; it also keeps receiving notifications. This is the lapsed listener problem, and it is most dangerous when the observable is long-lived, such as a singleton service, a cache or an event bus. To avoid it, every subscription must have a matching `remove(...)`: return an unsubscribe handle or an `AutoCloseable` from `add`, unsubscribe in lifecycle hooks such as `@PreDestroy` or React's `useEffect` cleanup, and remove one-time observers automatically after notifying them (a user who received the "iPhone is back" alert does not need it again). Weak references are a last resort, because a weakly held observer can be collected while it is still wanted.

6. **Why was `java.util.Observable` deprecated in Java 9, and what are the modern alternatives?**
   `java.util.Observable` is a class rather than an interface, so a class that already extends another class cannot use it, and its `setChanged()` method is `protected`, which forces subclassing instead of composition. Its notifications carry an untyped `Object`, the notification order is unspecified, and its thread-safety and serialization guarantees are weak, so the JDK considers the model too limited. Modern alternatives are `java.beans.PropertyChangeSupport` with `PropertyChangeListener` for property changes in one process, `java.util.concurrent.Flow` or Reactor/RxJava for asynchronous streams with back-pressure, and Spring's `ApplicationEventPublisher` with `@EventListener`, `@Async` and `@TransactionalEventListener` in Spring applications. Writing small custom interfaces, as this folder does, is also perfectly acceptable.

7. **One observer throws an exception or is very slow. What happens and how do you fix it?**
   `notifySubscribers()` calls each `update()` synchronously in a plain loop, so an exception from the first email observer stops the loop and the remaining observers are never notified, and a slow email server delays every observer and the caller of `setStockCount`. The first fix is to wrap each `update()` in try/catch, log the failure and continue, so one bad observer cannot break the others. The second fix is to make delivery asynchronous with an `ExecutorService`, `CompletableFuture`, or Spring `@Async` listeners, with timeouts and retries per channel. At larger scale, publish one event to a message broker and let independent consumers handle email, SMS and push with retries and a dead-letter queue.

8. **How is the Observer pattern different from Publish-Subscribe?**
   In the Observer pattern the subject keeps direct references to its observers through an interface and calls them itself, usually synchronously and inside one process, so the subject is aware of its observers even if only through an abstraction. In Publish-Subscribe a broker or event bus such as Kafka, RabbitMQ or Redis Pub/Sub sits in the middle: publishers send messages to a topic, subscribers listen on the topic, and neither side knows the other. Pub-sub is usually asynchronous, can persist messages, can cross service boundaries and can replay events, at the cost of more infrastructure and eventual consistency. A good interview answer says that Observer is an in-process design pattern, while pub-sub is an architectural messaging style built on the same idea.

9. **Design "Notify me when back in stock" for millions of users.**
   Subscriptions go into a database table `(userId, productId, channel, status)` indexed by `productId`, which replaces the in-memory `observerList` and survives restarts and scaling to many servers. The inventory service updates the stock inside a transaction and, only on a real 0 → >0 transition, writes a `BackInStock` event using the transactional outbox pattern, so the event is published to Kafka only if the stock change committed. A notification service consumes the event, pages through subscribers in batches, and pushes jobs to separate email, SMS and push queues, each with rate limiting, retries, a dead-letter queue and an idempotency key so that no user gets the same alert twice. Subscriptions are marked done after success, which avoids lapsed listeners, and when the stock is small the service can notify in batches or in first-come order to avoid a thundering herd on the product page.

10. **When should you NOT use the Observer pattern?**
    Do not use it when there is only one fixed receiver that will never change, because a direct method call is simpler and easier to trace. Avoid it when the order of reactions matters or when the steps form a transaction, because observers run in an unspecified order and a failure in one does not roll back the others; an explicit workflow or a saga is clearer. Be careful when observers modify other observables, because chains of notifications (update storms) and cycles are hard to debug, and when many observers are attached to a long-lived subject, because forgotten subscriptions cause memory leaks. In those cases consider a direct call, a Mediator, a Chain of Responsibility, or an explicit orchestration service.

---

## Part 20 — 5 Interview Questions for JavaScript / Node / React (with model answers)

### J1. How is Node's `EventEmitter` an Observer, and what are its pitfalls?
`EventEmitter` is the subject, `on(event, listener)` and `addListener` subscribe, `off` and `removeListener` unsubscribe, `once` subscribes for a single call, and `emit(event, ...args)` pushes the data to every listener. Listeners run **synchronously in registration order**, so a slow or CPU-heavy listener blocks the emitter and the event loop, and long work should be deferred with `setImmediate` or queued. An `'error'` event with no listener **throws** and can crash the process, so every emitter that can fail needs an `'error'` handler. Adding listeners repeatedly (for example on every HTTP request) without removing them leaks memory, and Node warns with `MaxListenersExceededWarning` after 10 listeners on one event, which should be fixed rather than silenced with `setMaxListeners(0)`.

### J2. How do you correctly subscribe to an observable inside a React component?
Subscribe inside `useEffect` and **return a cleanup function** that unsubscribes, with the observable in the dependency array, so React unsubscribes on unmount and before re-subscribing when the observable changes. Without the cleanup, every mount (and every Strict Mode double mount in development) adds another listener, which leaks memory, triggers duplicate state updates and can call `setState` on an unmounted component. Keep the listener function stable or define it inside the effect, so the same reference is used in subscribe and unsubscribe. For external stores, prefer React 18's `useSyncExternalStore(subscribe, getSnapshot)`, which handles the subscription and avoids **tearing** (different components showing different values of the same store) in concurrent rendering.

### J3. What is RxJS, and how is an RxJS Observable different from the GoF Observer?
RxJS models values over time as **Observables**: you call `subscribe({ next, error, complete })`, get back a `Subscription`, and call `unsubscribe()` to stop. Unlike the GoF subject, a plain RxJS Observable is usually **lazy and cold**: nothing runs until someone subscribes, and each subscriber gets its own execution (for example its own HTTP request). A **`Subject`** is hot and multicasts to many subscribers like the GoF subject, and a **`BehaviorSubject`** also remembers the latest value and gives it to new subscribers, which matches the pull of `getStockCount()`. RxJS adds operators (`map`, `filter`, `debounceTime`, `switchMap`), completion and error signals, which the GoF pattern does not have, and forgetting to unsubscribe (or to use `takeUntil`) is the usual source of leaks in Angular apps.

### J4. Implement a minimal typed observable store in JavaScript that React can use, and explain the design choices.
I would keep state in a closure, keep listeners in a `Set` (no duplicates, O(1) removal), and expose `getState()`, `setState(updater)` and `subscribe(listener)`, where `subscribe` returns an unsubscribe function. `setState` computes the new state, returns early if it is the same reference (no useless notifications), assigns the new state **first**, and only then loops over a copy of the listeners so that listeners can unsubscribe safely during notification. React components use it through `useSyncExternalStore(store.subscribe, store.getState)`, and `getState` must return the same reference when nothing changed, otherwise React re-renders in a loop. This is essentially how Zustand and Redux's `store.subscribe` work, and it directly avoids the notify-before-update bug in `IphoneObservableImpl`.

### J5. In the browser, what are the Observer-pattern pitfalls with DOM events, and what built-in "Observer" APIs exist?
`addEventListener` subscribes and `removeEventListener` unsubscribes, but removal only works with the **same function reference** and the same `capture` option, so an inline arrow function can never be removed; an `AbortController` signal (`{ signal }`) lets you remove many listeners at once with `controller.abort()`. Listeners on `window` or `document` added by components that are later removed are a common leak, and high-frequency events (`scroll`, `resize`, `input`) should be throttled or debounced and marked `{ passive: true }` where possible. The browser also ships Observer-named APIs: `IntersectionObserver` (element visibility, used for lazy loading and infinite scroll), `MutationObserver` (DOM changes), `ResizeObserver` (element size) and `PerformanceObserver`, and each of them must be stopped with `disconnect()` or `unobserve()` to avoid leaks.

---

## Part 21 — Quick Revision

| Item | Remember this |
|---|---|
| Type | A behavioural design pattern (GoF). Nicknames: Publish-Subscribe (loosely), Dependents, Listener, Event-Listener. |
| GoF definition | Define a one-to-many dependency so that when one object changes state, all its dependents are notified and updated automatically. |
| Video's example | The iPhone "Notify me" button: the iPhone stock is the observable, and the email and mobile alerts are the observers. |
| Observable side | `StocksObservable` (interface) and `IphoneObservableImpl` (concrete): `add`, `remove`, `notifySubscribers`, `setStockCount`, `getStockCount`. |
| Observer side | `NotificationAlertObserver` (interface with `update()`) and `EmailAlertObserverImpl`, `MobileAlertObserverImpl` (concrete). |
| Relationships | IS-A = `implements` on both sides; HAS-A = observable → list of observers (one-to-many), and observer → observable reference. |
| Model used | Pull model: `update()` has no arguments, so observers call `getStockCount()` through their stored reference. |
| Expected output | `mail sent to: xyz1@gmail.com`, `mail sent to: xyz2@gmail.com`, `msg sent to: xyz_username` (insertion order). |
| Code review bug | `setStockCount` notifies BEFORE updating `stockCount`, so a pulling observer reads 0; it also notifies on `setStockCount(0)`. Fix: update first, then notify only on a real 0 → >0 change. |
| Principles | Loose coupling, Open/Closed, Dependency Inversion, program to an interface, composition over inheritance. |
| Java | `java.util.Observer`/`Observable` deprecated in Java 9; use `PropertyChangeListener`, `Flow`, Spring `@EventListener`. |
| Thread safety | `CopyOnWriteArrayList` for the list, atomic check-and-update for the state, do not notify while holding a lock. |
| Pitfalls | Lapsed listener memory leaks, unspecified notification order, slow synchronous observers, exceptions that stop the loop, update storms. |
| Observer vs Pub-Sub | Observer = direct references, usually synchronous, in-process; Pub-Sub = broker/topic, decoupled, usually asynchronous. |
| JavaScript / Node | `EventEmitter` (`on`, `off`, `once`, `emit`), DOM `addEventListener`, RxJS `subscribe`/`unsubscribe`, `Subject`/`BehaviorSubject`. |
| React | Subscribe in `useEffect` and return a cleanup; `useSyncExternalStore`; Redux/Zustand/MobX are observers. |

---
