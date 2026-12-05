# SDE-2 Interview Preparation -- Complete Topic Checklist

A comprehensive checklist for **LLD, HLD, Backend, Frontend, Core
Computer Science, and DSA** preparation for Software Development
Engineer II interviews.

Use this as a syllabus and track topics as you complete them. For every
concept, aim to understand: - What it is and why it exists - How it
works internally - When to use it and when not to use it - Trade-offs
and failure scenarios - A practical example - Time/space complexity
where relevant

------------------------------------------------------------------------

# 1. Low-Level Design (LLD)

## 1.1 Object-Oriented Programming Fundamentals

-   [ ] Classes and objects
-   [ ] Encapsulation
-   [ ] Abstraction
-   [ ] Inheritance
-   [ ] Polymorphism
-   [ ] Method overloading and overriding
-   [ ] Composition vs. inheritance
-   [ ] Association, aggregation, and composition
-   [ ] Static vs. instance members
-   [ ] Abstract classes vs. interfaces
-   [ ] Access modifiers
-   [ ] Constructors and destructors
-   [ ] Object lifecycle
-   [ ] Immutability
-   [ ] Dependency management

## 1.2 SOLID Principles

-   [ ] Single Responsibility Principle (SRP)
-   [ ] Open/Closed Principle (OCP)
-   [ ] Liskov Substitution Principle (LSP)
-   [ ] Interface Segregation Principle (ISP)
-   [ ] Dependency Inversion Principle (DIP)

For each principle, be able to explain a violation, refactor it, and
discuss the trade-offs.

## 1.3 Design Patterns

### Creational

-   [ ] Singleton
-   [ ] Factory Method
-   [ ] Abstract Factory
-   [ ] Builder
-   [ ] Prototype

### Structural

-   [ ] Adapter
-   [ ] Decorator
-   [ ] Facade
-   [ ] Proxy
-   [ ] Composite
-   [ ] Bridge
-   [ ] Flyweight

### Behavioral

-   [ ] Strategy
-   [ ] Observer
-   [ ] State
-   [ ] Command
-   [ ] Chain of Responsibility
-   [ ] Template Method
-   [ ] Iterator
-   [ ] Mediator
-   [ ] Visitor
-   [ ] Memento

## 1.4 UML and Design Artifacts

-   [ ] Class diagrams
-   [ ] Sequence diagrams
-   [ ] Activity diagrams
-   [ ] State diagrams
-   [ ] Use-case diagrams
-   [ ] Object relationships and multiplicity
-   [ ] Interface contracts
-   [ ] State transitions
-   [ ] Sequence of interactions

## 1.5 Concurrency and Thread Safety

-   [ ] Process vs. thread
-   [ ] Concurrency vs. parallelism
-   [ ] Race conditions
-   [ ] Critical sections
-   [ ] Deadlocks
-   [ ] Starvation and livelock
-   [ ] Mutexes and locks
-   [ ] Semaphores
-   [ ] Read-write locks
-   [ ] Thread pools
-   [ ] Atomic operations
-   [ ] Thread safety
-   [ ] Immutable objects
-   [ ] Producer-consumer pattern
-   [ ] Synchronized collections
-   [ ] Optimistic concurrency

## 1.6 LLD Interview Problems

Implement these with clean code, extensible interfaces, validation,
error handling, and tests.

### Core problems

-   [ ] Parking lot
-   [ ] Elevator system
-   [ ] ATM machine
-   [ ] Movie ticket booking
-   [ ] Shopping cart
-   [ ] Library management system

### Additional problems

-   [ ] Splitwise
-   [ ] Chess game
-   [ ] Tic-Tac-Toe
-   [ ] BookMyShow
-   [ ] Food ordering system
-   [ ] Notification system
-   [ ] Logging framework
-   [ ] Rate limiter
-   [ ] LRU cache
-   [ ] LFU cache
-   [ ] Vending machine
-   [ ] File system
-   [ ] Cab booking system
-   [ ] Meeting room scheduler
-   [ ] Expense-sharing application
-   [ ] Task scheduler

For each design, cover requirements, entities, class responsibilities,
interfaces, relationships, workflows, edge cases, concurrency, and
extensibility.

------------------------------------------------------------------------

# 2. High-Level Design (HLD) and Distributed Systems

## 2.1 Distributed Systems Fundamentals

-   [ ] Monolithic vs. microservices architecture
-   [ ] Service-oriented architecture
-   [ ] Distributed computing fundamentals
-   [ ] Horizontal vs. vertical scaling
-   [ ] Stateless vs. stateful services
-   [ ] Service discovery and service registry
-   [ ] Load balancing
-   [ ] API gateway
-   [ ] Reverse proxy
-   [ ] Circuit breaker
-   [ ] Bulkhead pattern
-   [ ] Retry mechanisms
-   [ ] Exponential backoff and jitter
-   [ ] Timeouts
-   [ ] Rate limiting
-   [ ] Fault tolerance
-   [ ] High availability
-   [ ] Disaster recovery
-   [ ] Redundancy and failover
-   [ ] Graceful degradation
-   [ ] Idempotency
-   [ ] Distributed locks
-   [ ] Leader election
-   [ ] Health checks
-   [ ] Backpressure
-   [ ] Multi-region architecture

## 2.2 Database Architecture and Concepts

### Relational databases

-   [ ] Relational data modelling
-   [ ] Primary and foreign keys
-   [ ] Constraints
-   [ ] Normalization: 1NF, 2NF, 3NF, BCNF
-   [ ] Denormalization
-   [ ] Indexes and composite indexes
-   [ ] Clustered vs. non-clustered indexes
-   [ ] B-tree and B+ tree
-   [ ] Query execution plans
-   [ ] Query optimization
-   [ ] ACID properties
-   [ ] Transactions
-   [ ] Isolation levels
-   [ ] Dirty reads
-   [ ] Non-repeatable reads
-   [ ] Phantom reads
-   [ ] MVCC
-   [ ] Locks and deadlocks
-   [ ] Optimistic vs. pessimistic locking
-   [ ] Connection pooling
-   [ ] Read replicas

### NoSQL databases

-   [ ] Key-value databases
-   [ ] Document databases
-   [ ] Wide-column databases
-   [ ] Graph databases
-   [ ] MongoDB data modelling and indexes
-   [ ] Cassandra data modelling
-   [ ] Partitioning and sharding
-   [ ] Replication
-   [ ] Consistency models
-   [ ] Strong vs. eventual consistency
-   [ ] CAP theorem
-   [ ] PACELC theorem
-   [ ] Hot partitions and hot keys

## 2.3 Caching

-   [ ] Cache hit, miss, and hit ratio
-   [ ] Cache-aside
-   [ ] Read-through cache
-   [ ] Write-through cache
-   [ ] Write-behind/write-back cache
-   [ ] Write-around cache
-   [ ] TTL and expiration
-   [ ] Cache invalidation
-   [ ] Cache stampede/thundering herd
-   [ ] Cache penetration
-   [ ] Cache avalanche
-   [ ] LRU and LFU eviction
-   [ ] Local vs. distributed caching
-   [ ] Redis architecture
-   [ ] Redis data structures
-   [ ] Redis persistence
-   [ ] Redis Pub/Sub
-   [ ] Redis Streams
-   [ ] Redis Sentinel
-   [ ] Redis Cluster
-   [ ] Cache consistency and stale data

## 2.4 Messaging and Event-Driven Architecture

-   [ ] Synchronous vs. asynchronous communication
-   [ ] Message queues
-   [ ] Event-driven architecture
-   [ ] Producer-consumer model
-   [ ] Kafka brokers, topics, and partitions
-   [ ] Kafka producers and consumers
-   [ ] Consumer groups
-   [ ] Offsets and offset commits
-   [ ] Replication factor
-   [ ] Leader and follower replicas
-   [ ] Message ordering
-   [ ] At-most-once delivery
-   [ ] At-least-once delivery
-   [ ] Exactly-once processing semantics and their limitations
-   [ ] Acknowledgements
-   [ ] Retry topics and retry queues
-   [ ] Dead-letter queues
-   [ ] Backpressure
-   [ ] RabbitMQ exchanges, queues, and bindings
-   [ ] Pub/Sub systems
-   [ ] Event sourcing
-   [ ] CQRS
-   [ ] Transactional outbox pattern
-   [ ] Saga pattern
-   [ ] Choreography vs. orchestration
-   [ ] Schema evolution and compatibility
-   [ ] Duplicate event handling and idempotent consumers

## 2.5 Networking and Communication

-   [ ] OSI model
-   [ ] TCP/IP model
-   [ ] TCP vs. UDP
-   [ ] HTTP vs. HTTPS
-   [ ] HTTP/1.1 vs. HTTP/2 vs. HTTP/3
-   [ ] HTTP methods and status codes
-   [ ] REST APIs
-   [ ] GraphQL
-   [ ] gRPC and Protocol Buffers
-   [ ] WebSockets
-   [ ] Server-Sent Events
-   [ ] DNS resolution
-   [ ] TLS handshake
-   [ ] TCP three-way handshake
-   [ ] Connection pooling
-   [ ] Keep-alive
-   [ ] Cookies vs. sessions
-   [ ] CORS
-   [ ] CDN
-   [ ] Webhooks
-   [ ] Long polling
-   [ ] Compression
-   [ ] Network latency and throughput

## 2.6 Common System Design Components

-   [ ] Blob/object storage
-   [ ] CDN architecture
-   [ ] Distributed file storage
-   [ ] Search engines
-   [ ] Elasticsearch fundamentals
-   [ ] Notification services
-   [ ] Email and SMS services
-   [ ] Authentication and authorization services
-   [ ] OAuth 2.0 and OpenID Connect
-   [ ] JWT
-   [ ] Single sign-on (SSO)
-   [ ] RBAC and ABAC
-   [ ] API rate limiter
-   [ ] Distributed ID generation
-   [ ] Snowflake-style IDs
-   [ ] URL shortener components
-   [ ] Geospatial indexing
-   [ ] Web crawlers
-   [ ] Real-time analytics
-   [ ] Observability architecture

## 2.7 HLD Interview Problems

### Core designs

-   [ ] URL shortener
-   [ ] WhatsApp/messaging system
-   [ ] YouTube/video streaming
-   [ ] Instagram
-   [ ] Uber/ride-hailing
-   [ ] Netflix/video streaming
-   [ ] Twitter/X news feed
-   [ ] Notification system
-   [ ] Distributed rate limiter
-   [ ] Payment system
-   [ ] E-commerce platform
-   [ ] Cab booking system

### Additional designs

-   [ ] Google Drive
-   [ ] Dropbox
-   [ ] Group chat
-   [ ] Ticket booking system
-   [ ] Search autocomplete
-   [ ] Distributed cache
-   [ ] Logging and monitoring platform
-   [ ] Real-time location tracking
-   [ ] Food delivery platform
-   [ ] Job scheduler
-   [ ] Metrics collection system
-   [ ] Collaborative document editor

## 2.8 System Design Estimation

-   [ ] Functional and non-functional requirements
-   [ ] QPS and RPS estimation
-   [ ] Average and peak traffic
-   [ ] Read/write ratio
-   [ ] Storage estimation
-   [ ] Bandwidth estimation
-   [ ] Cache memory estimation
-   [ ] Database capacity
-   [ ] Replication overhead
-   [ ] Network throughput
-   [ ] Concurrent users
-   [ ] Latency vs. throughput
-   [ ] p50, p95, and p99 latency
-   [ ] Availability and SLA/SLO/SLI
-   [ ] 99%, 99.9%, 99.99%, and 99.999% availability
-   [ ] Little's Law
-   [ ] Capacity planning and headroom

## 2.9 A Repeatable HLD Interview Framework

1.  Clarify functional requirements and scope.
2.  Identify non-functional requirements: scale, latency, availability,
    consistency, durability, and security.
3.  Estimate traffic, storage, and bandwidth.
4.  Define APIs and key data models.
5.  Draw the high-level architecture.
6.  Explain each component and its responsibilities.
7.  Deep-dive into database choice, indexes, partitioning, and
    replication.
8.  Explain caching and invalidation.
9.  Explain messaging and asynchronous workflows.
10. Discuss consistency, idempotency, retries, and failure handling.
11. Address observability, deployment, and disaster recovery.
12. Explain bottlenecks, trade-offs, and future scaling.

------------------------------------------------------------------------

# 3. Backend Engineering

Recommended emphasis for a Node.js/TypeScript backend engineer: runtime
internals, API design, databases, Redis, Kafka, microservices,
reliability, and performance.

## 3.1 JavaScript Fundamentals

-   [ ] Execution context
-   [ ] Call stack
-   [ ] Hoisting
-   [ ] Scope and lexical environment
-   [ ] Closures
-   [ ] Prototypes and prototype chain
-   [ ] `this` keyword
-   [ ] Event loop
-   [ ] Microtask and macrotask queues
-   [ ] Promises and promise chaining
-   [ ] Async/await
-   [ ] `Promise.all`
-   [ ] `Promise.allSettled`
-   [ ] `Promise.race`
-   [ ] `Promise.any`
-   [ ] Event delegation
-   [ ] Debouncing and throttling
-   [ ] Garbage collection
-   [ ] Memory leaks
-   [ ] Shallow vs. deep copy
-   [ ] Reference vs. value
-   [ ] ES6+ features
-   [ ] Modules: CommonJS vs. ES modules

## 3.2 Node.js Internals

-   [ ] Node.js architecture
-   [ ] V8 engine
-   [ ] Libuv
-   [ ] Event loop phases
-   [ ] Thread pool
-   [ ] Worker threads
-   [ ] Child processes
-   [ ] Cluster module and multi-process scaling
-   [ ] Streams: readable, writable, duplex, transform
-   [ ] Buffers
-   [ ] Backpressure
-   [ ] EventEmitter
-   [ ] Error handling
-   [ ] Unhandled promise rejections
-   [ ] Process and OS modules
-   [ ] Graceful shutdown
-   [ ] Memory management
-   [ ] Heap and stack
-   [ ] CPU profiling
-   [ ] Memory profiling
-   [ ] Blocking vs. non-blocking I/O
-   [ ] Handling CPU-intensive work

## 3.3 TypeScript

-   [ ] Type system and type inference
-   [ ] Interfaces vs. type aliases
-   [ ] Union and intersection types
-   [ ] Generics
-   [ ] Utility types
-   [ ] Conditional types
-   [ ] Mapped types
-   [ ] Type guards
-   [ ] Type narrowing
-   [ ] Enums
-   [ ] Decorators
-   [ ] Strict mode
-   [ ] `unknown` vs. `any`
-   [ ] `never` and `void`
-   [ ] Declaration files
-   [ ] Type-safe API design
-   [ ] Runtime validation vs. compile-time types

## 3.4 Backend Architecture and API Engineering

-   [ ] Layered architecture
-   [ ] MVC architecture
-   [ ] Clean architecture
-   [ ] Hexagonal/ports-and-adapters architecture
-   [ ] Domain-driven design fundamentals
-   [ ] Repository pattern
-   [ ] Service layer pattern
-   [ ] Dependency injection
-   [ ] Middleware
-   [ ] Controllers and services
-   [ ] DTOs
-   [ ] Request validation
-   [ ] Centralized error handling
-   [ ] Configuration management
-   [ ] Structured logging
-   [ ] API versioning
-   [ ] Pagination: offset and cursor
-   [ ] Filtering and sorting
-   [ ] Idempotent APIs
-   [ ] API documentation with Swagger/OpenAPI
-   [ ] API compatibility and deprecation
-   [ ] Request correlation IDs
-   [ ] Bulk APIs and batch processing

## 3.5 Databases and ORM

-   [ ] MySQL internals
-   [ ] PostgreSQL internals
-   [ ] MongoDB internals
-   [ ] Transactions
-   [ ] Isolation levels
-   [ ] Indexing strategies
-   [ ] Query execution plans
-   [ ] Joins and subqueries
-   [ ] Window functions
-   [ ] Stored procedures
-   [ ] Connection pooling
-   [ ] N+1 query problem
-   [ ] ORM vs. raw SQL
-   [ ] Prisma, Sequelize, or TypeORM
-   [ ] Database migrations
-   [ ] Schema design
-   [ ] Query optimization
-   [ ] Pagination at scale
-   [ ] Lock contention
-   [ ] Read replicas and replication lag

## 3.6 Authentication and Security

-   [ ] Authentication vs. authorization
-   [ ] JWT
-   [ ] Access and refresh tokens
-   [ ] OAuth 2.0
-   [ ] OpenID Connect
-   [ ] SSO
-   [ ] RBAC
-   [ ] ABAC
-   [ ] Password hashing
-   [ ] bcrypt and Argon2
-   [ ] Session management
-   [ ] CSRF
-   [ ] XSS
-   [ ] SQL injection
-   [ ] NoSQL injection
-   [ ] CORS
-   [ ] Rate limiting
-   [ ] API security
-   [ ] Secrets management
-   [ ] OWASP Top 10
-   [ ] Input validation and output encoding
-   [ ] Secure headers and TLS

## 3.7 Microservices

-   [ ] Service-to-service communication
-   [ ] REST vs. gRPC
-   [ ] Synchronous vs. asynchronous communication
-   [ ] API gateway
-   [ ] Service discovery
-   [ ] Circuit breaker
-   [ ] Retry and timeout policies
-   [ ] Distributed transactions
-   [ ] Saga pattern
-   [ ] Transactional outbox pattern
-   [ ] Idempotency
-   [ ] Eventual consistency
-   [ ] Service isolation
-   [ ] Distributed tracing
-   [ ] Centralized logging
-   [ ] Health checks
-   [ ] Service and API versioning
-   [ ] Backward compatibility
-   [ ] Configuration and secret management
-   [ ] Graceful shutdown
-   [ ] Deployment and rollback strategies

## 3.8 Backend Performance and Reliability

-   [ ] Database query optimization
-   [ ] Redis caching
-   [ ] Connection pool tuning
-   [ ] Memory optimization
-   [ ] CPU optimization
-   [ ] Event-loop blocking
-   [ ] N+1 query optimization
-   [ ] Batch processing
-   [ ] Streaming
-   [ ] Asynchronous processing
-   [ ] Rate limiting
-   [ ] Load balancing
-   [ ] Horizontal scaling
-   [ ] Profiling
-   [ ] Latency reduction
-   [ ] Throughput improvement
-   [ ] Timeouts and retries
-   [ ] Bulkheads and circuit breakers
-   [ ] Backpressure
-   [ ] Graceful degradation

## 3.9 Testing

-   [ ] Unit testing
-   [ ] Integration testing
-   [ ] End-to-end testing
-   [ ] Contract testing
-   [ ] Load testing
-   [ ] Stress testing
-   [ ] Jest
-   [ ] Supertest
-   [ ] Mocking and stubbing
-   [ ] Test coverage
-   [ ] Test isolation
-   [ ] Regression testing
-   [ ] Test data management
-   [ ] Testing asynchronous workflows and message consumers

------------------------------------------------------------------------

# 4. Frontend Engineering

Recommended emphasis for a React engineer: JavaScript, React rendering,
browser internals, state management, performance, architecture,
accessibility, and security.

## 4.1 HTML

-   [ ] Semantic HTML
-   [ ] DOM fundamentals
-   [ ] Forms and validation
-   [ ] Accessibility
-   [ ] ARIA
-   [ ] SEO fundamentals
-   [ ] HTML5 APIs
-   [ ] Script loading: async vs. defer

## 4.2 CSS

-   [ ] Box model
-   [ ] Flexbox
-   [ ] CSS Grid
-   [ ] Positioning
-   [ ] Display properties
-   [ ] Specificity and cascade
-   [ ] Inheritance
-   [ ] Pseudo-classes
-   [ ] Pseudo-elements
-   [ ] Media queries
-   [ ] Responsive design
-   [ ] CSS variables
-   [ ] Animations and transitions
-   [ ] Stacking context and z-index
-   [ ] CSS Modules
-   [ ] Tailwind CSS
-   [ ] Layout debugging

## 4.3 JavaScript in the Browser

-   [ ] DOM and DOM manipulation
-   [ ] Event bubbling
-   [ ] Event capturing
-   [ ] Event delegation
-   [ ] Browser rendering pipeline
-   [ ] Critical rendering path
-   [ ] Reflow vs. repaint
-   [ ] LocalStorage
-   [ ] SessionStorage
-   [ ] IndexedDB
-   [ ] Cookies
-   [ ] Web Workers
-   [ ] Service Workers
-   [ ] Browser caching
-   [ ] Lazy loading
-   [ ] Debouncing and throttling
-   [ ] Memory leaks
-   [ ] Same-origin policy

## 4.4 React Fundamentals

-   [ ] JSX
-   [ ] Components
-   [ ] Props and state
-   [ ] Functional components
-   [ ] Component lifecycle concepts
-   [ ] Conditional rendering
-   [ ] Lists and keys
-   [ ] Controlled vs. uncontrolled components
-   [ ] Forms
-   [ ] Lifting state up
-   [ ] Component composition
-   [ ] Context API
-   [ ] Reconciliation
-   [ ] Virtual DOM
-   [ ] React Fiber
-   [ ] Error boundaries
-   [ ] Portals
-   [ ] Fragments
-   [ ] Refs

## 4.5 React Hooks

-   [ ] `useState`
-   [ ] `useEffect`
-   [ ] `useContext`
-   [ ] `useRef`
-   [ ] `useMemo`
-   [ ] `useCallback`
-   [ ] `useReducer`
-   [ ] `useLayoutEffect`
-   [ ] `useImperativeHandle`
-   [ ] Custom hooks
-   [ ] Rules of Hooks
-   [ ] Effect dependency arrays
-   [ ] Cleanup functions
-   [ ] Stale closures
-   [ ] When not to use memoization

## 4.6 Advanced React

-   [ ] React rendering lifecycle
-   [ ] Reconciliation algorithm
-   [ ] React Fiber architecture
-   [ ] Concurrent rendering concepts
-   [ ] Automatic batching
-   [ ] Suspense
-   [ ] Lazy loading
-   [ ] Code splitting
-   [ ] Memoization
-   [ ] `React.memo`
-   [ ] Hydration
-   [ ] Server Components
-   [ ] Client Components
-   [ ] Error boundaries
-   [ ] Performance optimization
-   [ ] Avoiding unnecessary renders
-   [ ] State colocation
-   [ ] Compound components
-   [ ] Controlled component patterns

## 4.7 State Management

-   [ ] Redux fundamentals
-   [ ] Redux Toolkit
-   [ ] RTK Query
-   [ ] Zustand
-   [ ] Context API
-   [ ] Server state vs. client state
-   [ ] State normalization
-   [ ] Middleware
-   [ ] Redux Thunk
-   [ ] Redux Saga
-   [ ] Immutable updates
-   [ ] Global vs. local state
-   [ ] Cache invalidation for server state

## 4.8 Frontend Architecture

-   [ ] Component-based architecture
-   [ ] Feature-based folder structure
-   [ ] Micro frontends
-   [ ] Module Federation
-   [ ] Design systems
-   [ ] Reusable components
-   [ ] Shared component libraries
-   [ ] Routing
-   [ ] Protected routes
-   [ ] Lazy routes
-   [ ] API integration
-   [ ] Error handling
-   [ ] Form validation
-   [ ] Authentication flow
-   [ ] Authorization
-   [ ] Frontend logging
-   [ ] Feature flags
-   [ ] Internationalization
-   [ ] Accessibility standards

## 4.9 Frontend Performance

-   [ ] Core Web Vitals
-   [ ] LCP
-   [ ] INP
-   [ ] CLS
-   [ ] FCP
-   [ ] TTFB
-   [ ] Lighthouse
-   [ ] Bundle-size optimization
-   [ ] Tree shaking
-   [ ] Code splitting
-   [ ] Lazy loading
-   [ ] Image optimization
-   [ ] CDN
-   [ ] Browser caching
-   [ ] Virtualization
-   [ ] Debouncing and throttling
-   [ ] React Profiler
-   [ ] Network optimization
-   [ ] Web Vitals monitoring

## 4.10 Frontend Security

-   [ ] XSS
-   [ ] CSRF
-   [ ] CORS
-   [ ] Content Security Policy
-   [ ] Secure cookies
-   [ ] Token storage trade-offs
-   [ ] Clickjacking
-   [ ] Input sanitization
-   [ ] Dependency vulnerabilities
-   [ ] HTTPS
-   [ ] Avoiding sensitive data in browser storage and logs

## 4.11 Frontend Coding Problems

-   [ ] Autocomplete search
-   [ ] Debounced search
-   [ ] Infinite scrolling
-   [ ] Pagination
-   [ ] Modal component
-   [ ] Tabs component
-   [ ] Accordion
-   [ ] Toast notification
-   [ ] Nested comments
-   [ ] File upload
-   [ ] Drag and drop
-   [ ] Multi-step form
-   [ ] Data table with sorting and filtering
-   [ ] Virtualized list
-   [ ] Custom `useDebounce` hook
-   [ ] Custom `useFetch` hook
-   [ ] Shopping cart
-   [ ] Nested folder explorer
-   [ ] Reusable form components

------------------------------------------------------------------------

# 5. Core Computer Science Fundamentals

## 5.1 Operating Systems

-   [ ] Process vs. thread
-   [ ] Context switching
-   [ ] CPU scheduling
-   [ ] Deadlocks: conditions, prevention, avoidance, detection
-   [ ] Race conditions
-   [ ] Critical section
-   [ ] Mutex
-   [ ] Semaphore
-   [ ] Paging
-   [ ] Segmentation
-   [ ] Virtual memory
-   [ ] Page faults
-   [ ] Memory management
-   [ ] Stack vs. heap
-   [ ] Multithreading
-   [ ] Synchronization
-   [ ] System calls
-   [ ] User mode vs. kernel mode

## 5.2 DBMS

-   [ ] ACID properties
-   [ ] Transactions
-   [ ] Normalization
-   [ ] Denormalization
-   [ ] Indexing
-   [ ] B-tree and B+ tree
-   [ ] SQL joins
-   [ ] Isolation levels
-   [ ] Dirty reads
-   [ ] Non-repeatable reads
-   [ ] Phantom reads
-   [ ] MVCC
-   [ ] Locks
-   [ ] Deadlocks
-   [ ] Query optimization
-   [ ] Replication
-   [ ] Sharding
-   [ ] Constraints and keys
-   [ ] Views
-   [ ] Stored procedures
-   [ ] Triggers

## 5.3 Computer Networks

-   [ ] OSI model
-   [ ] TCP/IP
-   [ ] TCP vs. UDP
-   [ ] DNS
-   [ ] HTTP
-   [ ] HTTPS
-   [ ] TLS
-   [ ] TCP handshake and connection termination
-   [ ] IP addressing
-   [ ] Subnetting basics
-   [ ] Routing
-   [ ] Load balancing
-   [ ] WebSockets
-   [ ] REST
-   [ ] gRPC
-   [ ] CDN
-   [ ] Cookies and sessions
-   [ ] Proxies
-   [ ] NAT
-   [ ] Latency and packet loss

------------------------------------------------------------------------

# 6. Data Structures and Algorithms (DSA)

DSA remains important for SDE-2 coding rounds. Practice explaining the
approach, correctness, complexity, edge cases, and alternatives.

  Topic                 Important concepts
  --------------------- -----------------------------------------------
  Arrays                Prefix sum, sliding window, two pointers
  Strings               Pattern matching, hashing, manipulation
  Hashing               HashMap, HashSet, frequency counting
  Linked lists          Reversal, cycle detection, merging
  Stack                 Monotonic stack, expression evaluation
  Queue                 Deque, circular queue, monotonic queue
  Binary search         Search space, lower/upper bound
  Trees                 DFS, BFS, traversals, recursion
  BST                   Search, insertion, deletion, validation
  Heap                  Top K, priority queue, merge K lists
  Graphs                BFS, DFS, connected components
  Advanced graphs       Dijkstra, topological sort, Union-Find, MST
  Dynamic programming   1D, 2D, knapsack, LIS, grid DP
  Greedy                Interval scheduling, sorting-based strategies
  Backtracking          Subsets, permutations, combinations
  Tries                 Prefix search, word dictionary
  Intervals             Merge, insert, overlap
  Bit manipulation      XOR, bitmasks, shifts
  Design problems       LRU cache, LFU cache, data structure design

### Suggested DSA practice target

-   [ ] 20--30 easy problems
-   [ ] 100--120 medium problems
-   [ ] 30--40 hard problems
-   [ ] Re-solve previously completed problems without looking at
    solutions
-   [ ] Practice timed coding interviews
-   [ ] Explain time and space complexity aloud

------------------------------------------------------------------------

# 7. DevOps, Cloud, and Production Engineering

These topics are especially useful for engineers expected to own
services in production.

## 7.1 Linux and Shell

-   [ ] Filesystem and permissions
-   [ ] Processes and signals
-   [ ] CPU, memory, and disk inspection
-   [ ] Networking commands
-   [ ] Logs and log rotation
-   [ ] Shell scripting
-   [ ] Environment variables
-   [ ] SSH
-   [ ] Package management
-   [ ] Troubleshooting resource usage

## 7.2 Git and CI/CD

-   [ ] Git branching strategies
-   [ ] Merge vs. rebase
-   [ ] Cherry-pick and revert
-   [ ] Conflict resolution
-   [ ] Pull request reviews
-   [ ] CI/CD pipelines
-   [ ] Build and test automation
-   [ ] Deployment strategies
-   [ ] Rollbacks
-   [ ] Blue-green deployment
-   [ ] Canary deployment
-   [ ] Feature flags

## 7.3 Docker and Kubernetes

-   [ ] Containers vs. virtual machines
-   [ ] Docker images and layers
-   [ ] Dockerfiles
-   [ ] Multi-stage builds
-   [ ] Volumes and networks
-   [ ] Container health checks
-   [ ] Kubernetes architecture
-   [ ] Pods
-   [ ] Deployments
-   [ ] Services and Ingress
-   [ ] ConfigMaps and Secrets
-   [ ] Liveness and readiness probes
-   [ ] Autoscaling
-   [ ] Resource requests and limits
-   [ ] Rolling updates

## 7.4 Cloud and Observability

-   [ ] Compute, storage, and networking fundamentals
-   [ ] Object storage
-   [ ] Load balancers
-   [ ] IAM and least privilege
-   [ ] VPC and security groups
-   [ ] Managed databases
-   [ ] Cloud monitoring
-   [ ] Metrics, logs, and traces
-   [ ] Distributed tracing
-   [ ] Alerting
-   [ ] Dashboards
-   [ ] SLI, SLO, and SLA
-   [ ] Incident response
-   [ ] Root-cause analysis
-   [ ] Capacity planning
-   [ ] Backup and disaster recovery

------------------------------------------------------------------------

# 8. SDE-2 Engineering Expectations

The distinction between SDE-1 and SDE-2 is not simply the number of
technologies known. SDE-2 interviews often assess independent ownership,
sound technical judgment, reliability, and the ability to handle
ambiguity.

  -----------------------------------------------------------------------
  SDE-1 expectation                   SDE-2 expectation
  ----------------------------------- -----------------------------------
  Implement a feature                 Own a feature end-to-end

  Write working APIs                  Design reliable and scalable APIs

  Write basic SQL queries             Optimize complex queries

  Use Redis                           Choose cache strategies and handle
                                      invalidation

  Use Kafka                           Handle ordering, retries,
                                      duplicates, and idempotency

  Build React components              Design performant frontend
                                      architecture

  Understand microservices            Handle distributed failures and
                                      consistency

  Fix bugs                            Find root causes and prevent
                                      recurrence

  Write unit tests                    Design an effective testing
                                      strategy

  Follow architecture                 Make and explain architecture
                                      decisions

  Deploy applications                 Understand production operations
                                      and incidents
  -----------------------------------------------------------------------

## 8.1 Project Deep-Dive Preparation

For every major project on your resume, prepare to explain:

-   [ ] Business problem and requirements
-   [ ] Your exact ownership and contribution
-   [ ] Architecture and component boundaries
-   [ ] API contracts and data models
-   [ ] Database schema and indexes
-   [ ] Why you selected each technology
-   [ ] Kafka topics, partitions, consumer groups, and event flow
-   [ ] Redis keys, TTLs, and invalidation strategy
-   [ ] Idempotency and duplicate processing
-   [ ] Retry, timeout, and dead-letter handling
-   [ ] Concurrency and transaction handling
-   [ ] Authentication and authorization
-   [ ] Performance bottlenecks and optimizations
-   [ ] Monitoring, logging, and alerting
-   [ ] Production incidents and root-cause analysis
-   [ ] Trade-offs and alternatives considered
-   [ ] What you would redesign today

Be precise about which work you personally implemented, which decisions
you influenced, and which outcomes were measured.

------------------------------------------------------------------------

# 9. Priority Matrix

Use this as a suggested prioritization guide, not as a universal
interview scoring rubric.

  Domain              Priority                    Preparation target
  ------------------- -------------- -------------------------------
  DSA                 Critical                      Thorough mastery
  LLD                 Critical              Strong practical ability
  HLD                 Critical              Strong practical ability
  Backend             Critical                        Deep knowledge
  JavaScript          Critical                      Thorough mastery
  React               High                  Strong practical ability
  DBMS                High                       Strong fundamentals
  OS                  Medium--High                 Good fundamentals
  Computer Networks   Medium--High                 Good fundamentals
  Testing             High                      Practical competence
  DevOps / Cloud      High             Production-level fundamentals
  Security            High                      Practical competence

------------------------------------------------------------------------

# 10. Suggested 12-Week Preparation Roadmap

This is a suggested sequence. Adjust it based on interview dates,
current strengths, and available study time.

  -----------------------------------------------------------------------
  Weeks                   Focus                   Topics and deliverables
  ----------------------- ----------------------- -----------------------
  1--2                    DSA + JavaScript        Arrays, strings, trees,
                                                  graphs, closures,
                                                  promises, event loop

  3--4                    Backend                 Node.js internals,
                                                  TypeScript, API design,
                                                  SQL, Redis, Kafka

  5--6                    LLD                     OOP, SOLID, patterns,
                                                  6--8 design exercises

  7--8                    HLD                     Distributed systems,
                                                  database scaling,
                                                  caching, messaging,
                                                  system designs

  9--10                   Frontend + Core CS      Advanced React, browser
                                                  internals, OS, DBMS,
                                                  networking

  11--12                  Interview simulation    DSA revision, LLD/HLD
                                                  mocks, project deep
                                                  dives, behavioral
                                                  rounds
  -----------------------------------------------------------------------

## 10.1 Daily Study Schedule (3--4 Hours)

  Duration     Activity
  ------------ ----------------------
  90 minutes   DSA practice
  60 minutes   Backend / JavaScript
  45 minutes   LLD or HLD
  30 minutes   React / Core CS
  15 minutes   Revision and notes

Alternate LLD and HLD focus across days. Include at least one timed mock
interview each week as the interview date approaches.

------------------------------------------------------------------------

# 11. Recommended Learning Resources

-   [NeetCode](https://neetcode.io/) --- DSA patterns and practice
-   [Refactoring Guru](https://refactoring.guru/) --- Design patterns
    and refactoring
-   [Awesome Low-Level
    Design](https://github.com/ashishps1/awesome-low-level-design) ---
    LLD practice
-   [System Design
    Primer](https://github.com/donnemartin/system-design-primer) --- HLD
    and distributed systems
-   [Roadmap.sh Backend](https://roadmap.sh/backend) --- Backend
    learning roadmap
-   [Roadmap.sh React](https://roadmap.sh/react) --- React learning
    roadmap
-   [MDN Web Docs](https://developer.mozilla.org/) --- JavaScript,
    browser, HTML, CSS, and networking
-   [Node.js Learn](https://nodejs.org/en/learn) --- Node.js concepts
    and internals

------------------------------------------------------------------------

# 12. Final Preparation Checklist

Before considering yourself interview-ready, check that you can:

## Coding and DSA

-   [ ] Solve common medium problems independently
-   [ ] Explain complexity and edge cases
-   [ ] Write clean, testable code
-   [ ] Recognize common DSA patterns

## LLD

-   [ ] Translate requirements into classes and interfaces
-   [ ] Apply SOLID principles appropriately
-   [ ] Select patterns based on actual design needs
-   [ ] Handle state, errors, and concurrency
-   [ ] Explain extensibility and trade-offs

## HLD

-   [ ] Clarify requirements and estimate scale
-   [ ] Design APIs and data models
-   [ ] Explain database, cache, and messaging choices
-   [ ] Handle failures, retries, consistency, and idempotency
-   [ ] Identify bottlenecks and scaling strategies

## Backend

-   [ ] Explain Node.js event loop and runtime behavior
-   [ ] Design secure, versioned APIs
-   [ ] Diagnose slow database queries
-   [ ] Explain Redis and Kafka failure scenarios
-   [ ] Design reliable microservice workflows
-   [ ] Test and observe production services

## Frontend

-   [ ] Explain React rendering and reconciliation
-   [ ] Build reusable and accessible components
-   [ ] Manage client and server state appropriately
-   [ ] Diagnose unnecessary renders and performance issues
-   [ ] Explain browser rendering and frontend security

## Production and ownership

-   [ ] Explain project architecture and personal contribution
-   [ ] Discuss a production incident and its root cause
-   [ ] Explain deployment, rollback, monitoring, and alerting
-   [ ] Defend technical decisions with trade-offs
-   [ ] Communicate clearly with engineers and stakeholders

------------------------------------------------------------------------

## Preparation principle

Do not try to memorize every item. For SDE-2 interviews, prioritize
**depth over breadth**: understand internals, make design decisions,
write working code, discuss trade-offs, and connect concepts to real
production experience.
