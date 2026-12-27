/* Curriculum: every topic, what it covers, what it builds on (pre) and the same idea elsewhere (rel). */
const SH_SECTIONS = {
  js: "JavaScript core", react: "React", ts: "TypeScript", py: "Python", fa: "FastAPI",
  db: "Postgres and Redis", web: "Web and APIs", hld: "System design (HLD)", lld: "LLD and machine coding",
  dsa: "DSA patterns (in Python)", ops: "Delivery and tooling", sec: "Security", ai: "AI in apps", beh: "Interviews and behavioural",
};
const SH_TOPICS = [
 // JavaScript core
 { id: "scope-hoisting", t: "Scope, hoisting and the TDZ", s: "js", r: 1, c: "How JavaScript registers declarations before running, var vs let vs const, block scope, the scope chain and the temporal dead zone.", pre: [], rel: [["py-decorators", "Python's LEGB scope rules"], ["values-references", "what a variable actually holds"]] },
 { id: "closures", t: "Closures", s: "js", r: 1, c: "Functions that keep their outer variables alive: private state, factories, once, memoize, and the loop and stale-closure bugs.", pre: ["scope-hoisting"], rel: [["py-decorators", "closures and decorators in Python"], ["use-effect", "stale closures in React"], ["lld-rate-limiter", "state kept inside a closure"], ["hld-rate-limit", "the same limiter across many servers"]] },
 { id: "this-keyword", t: "The this keyword", s: "js", r: 1, c: "How this is decided at call time, call/apply/bind, arrow functions, and why passing a method as a callback breaks it.", pre: ["scope-hoisting"], rel: [["py-classes", "Python's explicit self"], ["prototypes", "where shared methods live"], ["lld-solid", "classes in machine-coding rounds"]] },
 { id: "event-loop", t: "The event loop", s: "js", r: 1, c: "One thread, the call stack, tasks vs microtasks, why promises beat setTimeout(0), blocking, and Node's phases.", pre: ["closures"], rel: [["py-asyncio", "Python's asyncio loop"], ["fa-async", "async endpoints in FastAPI"], ["hld-queues", "async work at system scale"], ["dsa-stack", "the call stack is a stack"]] },
 { id: "promises-async", t: "Promises and async/await", s: "js", c: "Promise states, chaining, error handling, Promise.all, allSettled, race and any, writing your own Promise.all, and async/await error patterns.", pre: ["event-loop"], rel: [["py-asyncio", "coroutines and await in Python"], ["data-fetching", "promises inside React"]] },
 { id: "values-references", t: "Values, references and copying", s: "js", c: "Primitives vs objects, how arguments are passed, shallow vs deep copy, structuredClone, and why React state has to be treated as immutable.", pre: ["scope-hoisting"], rel: [["py-references", "the same model in Python"], ["state-updates", "immutable updates in React"]] },
 { id: "equality-coercion", t: "Types, equality and coercion", s: "js", c: "== vs ===, truthy and falsy values, the coercion rules, NaN, Object.is and typeof quirks.", pre: ["values-references"], rel: [["ts-narrowing", "types catch coercion bugs early"]] },
 { id: "prototypes", t: "Prototypes and classes", s: "js", c: "The prototype chain, what class turns into underneath, inheritance, own vs inherited properties, and Object.create.", pre: ["this-keyword"], rel: [["py-classes", "classes and inheritance in Python"], ["lld-solid", "inheritance vs composition"]] },
 { id: "debounce-throttle", t: "Debounce and throttle", s: "js", c: "When to use which, building both from scratch with closures and timers, and leading vs trailing calls.", pre: ["closures", "event-loop"], rel: [["hld-rate-limit", "throttling at system scale"], ["custom-hooks", "useDebounce"], ["dsa-tries", "autocomplete search boxes"]] },
 { id: "abort-fetch", t: "Fetch, AbortController and race conditions", s: "js", c: "fetch basics and error handling, cancelling requests with AbortController, and stale responses in search boxes.", pre: ["promises-async"], rel: [["data-fetching", "race conditions in React"], ["web-http", "what fetch actually sends"]] },
 // React
 { id: "react-rendering", t: "How React renders", s: "react", c: "Render vs commit, what triggers a re-render, why children re-render, and the virtual DOM in plain words.", pre: ["closures"], rel: [["dsa-trees", "the component tree is a tree"], ["performance", "measuring renders"]] },
 { id: "state-updates", t: "State, batching and immutability", s: "react", c: "useState, batching, updater functions, immutable updates to objects and arrays, and derived state.", pre: ["react-rendering", "values-references"], rel: [["py-references", "aliasing bugs in Python"]] },
 { id: "keys-reconciliation", t: "Keys and reconciliation", s: "react", c: "How React compares lists, why index keys break things, and resetting state with a key.", pre: ["react-rendering"], rel: [["dsa-hashing", "keys are identity lookups"]] },
 { id: "use-effect", t: "useEffect, cleanup and stale closures", s: "react", c: "Effects as synchronisation, dependency arrays, cleanup, stale closures, and when you don't need an effect at all.", pre: ["state-updates", "closures"], rel: [["abort-fetch", "cancel requests in cleanup"], ["py-context-managers", "setup and cleanup in Python"]] },
 { id: "use-ref", t: "useRef and the DOM", s: "react", c: "Refs vs state, DOM access, storing values without re-rendering, and passing refs to children.", pre: ["react-rendering"], rel: [] },
 { id: "memoization", t: "useMemo, useCallback and React.memo", s: "react", c: "What each one costs, when they actually help, and what the React Compiler changes.", pre: ["react-rendering", "closures"], rel: [["py-decorators", "functools.cache"], ["hld-caching", "caching at system scale"], ["dsa-dp", "memoised recursion"]] },
 { id: "custom-hooks", t: "Custom hooks", s: "react", c: "Extracting logic, the rules of hooks, and building useFetch, useDebounce and useLocalStorage.", pre: ["use-effect"], rel: [["debounce-throttle", "the logic inside useDebounce"]] },
 { id: "forms", t: "Forms: controlled vs uncontrolled", s: "react", c: "Controlled and uncontrolled inputs, validation, form libraries, and React 19 form actions.", pre: ["state-updates"], rel: [["fa-basics", "validating the same data with Pydantic"], ["lld-state-machine", "form states are a state machine"]] },
 { id: "context-state", t: "Context vs state libraries", s: "react", c: "Context and its re-render cost, useReducer, Zustand and Redux Toolkit, and server state vs client state.", pre: ["state-updates"], rel: [["lld-solid", "observer pattern"], ["lld-state-machine", "reducers are state machines"]] },
 { id: "data-fetching", t: "Data fetching and TanStack Query", s: "react", c: "Loading and error states, race conditions, caching, and TanStack Query basics.", pre: ["use-effect", "promises-async"], rel: [["web-caching", "HTTP caching"], ["web-api-design", "pagination from the API side"]] },
 { id: "error-suspense", t: "Error boundaries, Suspense and code splitting", s: "react", c: "Catching render errors, Suspense, lazy loading routes and components.", pre: ["react-rendering"], rel: [["py-errors", "error handling in Python"]] },
 { id: "performance", t: "Profiling and performance", s: "react", c: "The React DevTools Profiler, finding wasted renders, virtualised lists and bundle size.", pre: ["memoization", "keys-reconciliation"], rel: [["ops-observability", "measuring in production"], ["db-indexes", "measure before you optimise"]] },
 { id: "testing", t: "Testing: RTL and Playwright", s: "react", c: "React Testing Library, user-event, mocking network calls, and Playwright end-to-end basics.", pre: ["custom-hooks"], rel: [["py-testing", "pytest"], ["fa-testing", "testing the API"], ["ai-coding", "tests catch AI mistakes"]] },
 { id: "react-19", t: "React 19: Actions, use, useOptimistic", s: "react", c: "Actions, useActionState, useOptimistic, the use API, and Server Components in plain words.", pre: ["forms", "data-fetching"], rel: [] },
 // TypeScript
 { id: "ts-narrowing", t: "Types, unions and narrowing", s: "ts", c: "Annotations, union types, narrowing with typeof, in and discriminated unions, and unknown vs any.", pre: ["equality-coercion"], rel: [["py-typing", "type hints in Python"]] },
 { id: "ts-generics", t: "Generics", s: "ts", c: "Generic functions and types, constraints, inference and keyof.", pre: ["ts-narrowing"], rel: [["py-typing", "generics and Protocols in Python"]] },
 { id: "ts-utility", t: "Utility types", s: "ts", c: "Partial, Pick, Omit, Record, ReturnType, and writing your own mapped types.", pre: ["ts-generics"], rel: [["fa-basics", "Pydantic models as API types"]] },
 { id: "ts-react", t: "Typing React", s: "ts", c: "Typing props, children, events, useState, useRef, custom hooks and context.", pre: ["ts-utility", "custom-hooks"], rel: [] },
 // Python
 { id: "py-references", t: "Names, references and mutability", s: "py", r: 1, c: "Names stuck on objects, mutable vs immutable, call by sharing, shallow vs deep copy, and the mutable default argument bug.", pre: [], rel: [["values-references", "the same model in JavaScript"], ["dsa-hashing", "why dict keys must be immutable"], ["dsa-backtracking", "copying the path when saving results"]] },
 { id: "py-decorators", t: "Scope, closures and decorators", s: "py", r: 1, c: "LEGB lookup, nonlocal, closures, writing decorators with and without arguments, functools.wraps and functools.cache.", pre: ["py-references"], rel: [["closures", "closures in JavaScript"], ["fa-depends", "FastAPI is built on decorators"], ["memoization", "useMemo vs functools.cache"], ["dsa-dp", "@cache for top-down DP"]] },
 { id: "py-iterators", t: "Iterators, generators and comprehensions", s: "py", c: "The iteration protocol, yield, lazy pipelines, generator expressions vs list comprehensions, and memory use.", pre: ["py-references"], rel: [["fa-realtime", "streaming responses"], ["dsa-trees", "lazy tree traversal"]] },
 { id: "py-context-managers", t: "Context managers and with", s: "py", c: "What with does, __enter__/__exit__, contextlib.contextmanager, and cleanup that always runs.", pre: ["py-decorators", "py-errors"], rel: [["fa-db", "sessions closed with yield dependencies"], ["db-transactions", "transactions as with-blocks"], ["use-effect", "cleanup functions in React"]] },
 { id: "py-classes", t: "Classes, dunder methods and dataclasses", s: "py", c: "self, class vs instance attributes, special methods, inheritance and the MRO, properties, dataclasses and slots.", pre: ["py-references"], rel: [["this-keyword", "this in JavaScript"], ["prototypes", "JavaScript's classes underneath"], ["lld-solid", "OOP in machine coding"]] },
 { id: "py-typing", t: "Type hints, Protocols and generics", s: "py", c: "Annotations, Optional and unions, generics, Protocols for duck typing, TypedDict, and running mypy or pyright.", pre: ["py-classes"], rel: [["ts-narrowing", "the TypeScript side"], ["ts-generics", "generics in TypeScript"], ["fa-basics", "FastAPI reads your type hints"]] },
 { id: "py-stdlib-dsa", t: "collections, heapq, bisect and itertools", s: "py", c: "Counter, defaultdict, deque, heapq, bisect, itertools and functools: the standard library you use in every DSA round.", pre: ["py-iterators"], rel: [["dsa-heaps", "heapq in practice"], ["dsa-binary-search", "bisect"], ["dsa-hashing", "Counter and defaultdict"]] },
 { id: "py-errors", t: "Exceptions and error handling", s: "py", c: "try/except/else/finally, exception hierarchies, custom exceptions, raise from, and when not to catch.", pre: ["py-classes"], rel: [["error-suspense", "error boundaries in React"], ["web-http", "mapping errors to status codes"]] },
 { id: "py-concurrency", t: "The GIL, threads and processes", s: "py", c: "What the GIL blocks and what it doesn't, threads for I/O, processes for CPU, concurrent.futures, and the free-threaded build.", pre: ["py-errors"], rel: [["event-loop", "one thread in JavaScript"], ["lld-concurrency", "locks and thread safety"], ["hld-scaling", "scaling out with processes"]] },
 { id: "py-asyncio", t: "asyncio and the event loop", s: "py", r: 1, c: "Coroutines, tasks and the loop, gather and TaskGroup, blocking the loop, semaphores, queues, and how it maps to JavaScript.", pre: ["py-iterators", "py-concurrency"], rel: [["event-loop", "the JavaScript event loop"], ["promises-async", "await in JavaScript"], ["fa-async", "async endpoints in FastAPI"], ["hld-queues", "producers and consumers at scale"]] },
 { id: "py-testing", t: "Testing with pytest", s: "py", c: "Test layout, fixtures, parametrize, mocking with monkeypatch, coverage, and testing async code.", pre: ["py-errors"], rel: [["testing", "React tests"], ["fa-testing", "API tests"]] },
 { id: "py-packaging", t: "Environments and packaging", s: "py", c: "venv, pip, uv, pyproject.toml, lock files, and keeping dependencies reproducible.", pre: [], rel: [["ops-docker", "packaging the app in a container"]] },
 // FastAPI
 { id: "fa-basics", t: "Routes, parameters and Pydantic models", s: "fa", c: "Path and query parameters, request bodies, response models, validation errors, and the auto-generated docs.", pre: ["py-typing"], rel: [["web-http", "HTTP methods and status codes"], ["forms", "validation on the client"], ["ts-utility", "typing the same shapes in TypeScript"]] },
 { id: "fa-depends", t: "Dependency injection with Depends", s: "fa", c: "How Depends works, yield dependencies for setup and teardown, sub-dependencies, and overriding them in tests.", pre: ["fa-basics", "py-decorators"], rel: [["lld-solid", "dependency inversion"], ["py-context-managers", "yield-based cleanup"]] },
 { id: "fa-async", t: "async def vs def endpoints", s: "fa", c: "When FastAPI runs your code on the event loop vs a thread pool, blocking calls, and async database drivers.", pre: ["fa-basics", "py-asyncio"], rel: [["event-loop", "don't block the loop"], ["hld-scaling", "concurrency per server"]] },
 { id: "fa-auth", t: "Auth: hashing, JWT and OAuth2", s: "fa", c: "Password hashing, OAuth2 password flow, JWT access and refresh tokens, and protecting routes with dependencies.", pre: ["fa-depends"], rel: [["web-auth", "how auth works on the web"], ["sec-auth-pitfalls", "token and password mistakes"]] },
 { id: "fa-db", t: "Database sessions and transactions", s: "fa", c: "SQLAlchemy 2.0 sessions per request, commits and rollbacks, async sessions, and Alembic migrations.", pre: ["fa-depends", "py-context-managers"], rel: [["db-transactions", "what a transaction guarantees"], ["db-n-plus-one", "query patterns that hurt"]] },
 { id: "fa-realtime", t: "Background tasks, WebSockets and SSE", s: "fa", c: "BackgroundTasks, when to use a real job queue, WebSocket endpoints, Server-Sent Events and streaming responses.", pre: ["fa-async"], rel: [["web-realtime", "choosing between them"], ["hld-chat", "a real-time system end to end"], ["hld-queues", "when you need a real queue"]] },
 { id: "fa-testing", t: "Testing FastAPI apps", s: "fa", c: "TestClient and httpx, dependency overrides, a test database, and testing auth.", pre: ["fa-depends", "py-testing"], rel: [["testing", "frontend tests"]] },
 { id: "fa-deploy", t: "Settings, middleware, CORS and deployment", s: "fa", c: "pydantic-settings, middleware, CORS, lifespan events, uvicorn workers and running in Docker.", pre: ["fa-basics"], rel: [["web-cors", "why CORS exists"], ["ops-docker", "containers"]] },
 // Postgres and Redis
 { id: "sql-joins", t: "SQL: joins, GROUP BY and HAVING", s: "db", c: "Inner and outer joins, aggregation, HAVING vs WHERE, subqueries, and parameterised queries.", pre: [], rel: [["dsa-hashing", "hash joins are hash maps"], ["sec-owasp", "SQL injection"]] },
 { id: "sql-windows", t: "Window functions and CTEs", s: "db", c: "ROW_NUMBER, RANK, running totals, LAG and LEAD, and readable queries with CTEs.", pre: ["sql-joins"], rel: [["dsa-sliding-window", "running windows over data"]] },
 { id: "db-schema", t: "Schema design and normalisation", s: "db", c: "Tables from entities, keys and constraints, one-to-many and many-to-many, normal forms and when to denormalise.", pre: ["sql-joins"], rel: [["lld-framework", "entities become tables"], ["hld-data", "SQL vs NoSQL"]] },
 { id: "db-indexes", t: "Indexes and EXPLAIN", s: "db", c: "B-tree indexes, composite and covering indexes, reading EXPLAIN ANALYZE, and when indexes hurt.", pre: ["db-schema"], rel: [["dsa-binary-search", "B-trees are sorted search"], ["dsa-complexity", "why lookups are O(log n)"]] },
 { id: "db-transactions", t: "Transactions, ACID and isolation levels", s: "db", c: "ACID, read committed vs repeatable read vs serializable, dirty and phantom reads, and what Postgres defaults to.", pre: ["db-schema"], rel: [["py-context-managers", "transactions as with-blocks"], ["hld-consistency", "consistency across services"]] },
 { id: "db-locks", t: "Locks, deadlocks and optimistic concurrency", s: "db", c: "Row locks, SELECT ... FOR UPDATE, deadlocks, and optimistic locking with version columns.", pre: ["db-transactions"], rel: [["lld-concurrency", "locks in application code"], ["py-concurrency", "threads and shared data"]] },
 { id: "db-n-plus-one", t: "N+1 queries and pagination", s: "db", c: "Spotting N+1 queries, eager loading in the ORM, and offset vs keyset pagination.", pre: ["sql-joins", "fa-db"], rel: [["web-api-design", "cursor pagination in APIs"], ["data-fetching", "infinite scroll on the client"]] },
 { id: "db-scaling", t: "Replication, sharding and connection pooling", s: "db", c: "Read replicas and lag, partitioning and sharding, connection pools and PgBouncer.", pre: ["db-indexes", "db-transactions"], rel: [["hld-data", "databases in a design round"]] },
 { id: "redis-caching", t: "Redis: data structures and caching", s: "db", c: "Strings, hashes, sets, sorted sets, TTLs, cache-aside and write-through, and invalidation.", pre: ["db-indexes"], rel: [["hld-caching", "caching strategy"], ["memoization", "the same idea in the UI"], ["hld-rate-limit", "Redis counters for limits"], ["lld-lru", "eviction policies"]] },
 // Web and APIs
 { id: "web-http", t: "HTTP, REST and status codes", s: "web", c: "Methods, headers, status codes, REST resource design, and what happens when you type a URL.", pre: [], rel: [["fa-basics", "building endpoints"], ["abort-fetch", "calling them from the browser"]] },
 { id: "web-auth", t: "Cookies, sessions, JWT and OAuth", s: "web", c: "Session cookies vs tokens, where to store tokens, refresh flows, and OAuth and OpenID Connect in plain words.", pre: ["web-http"], rel: [["fa-auth", "implementing it in FastAPI"], ["sec-auth-pitfalls", "common mistakes"]] },
 { id: "web-cors", t: "CORS and browser security", s: "web", c: "Same-origin policy, CORS preflights, XSS, CSRF, and the headers that defend against them.", pre: ["web-http"], rel: [["fa-deploy", "CORS middleware"], ["sec-owasp", "the wider list of attacks"]] },
 { id: "web-realtime", t: "WebSockets vs SSE vs polling", s: "web", c: "How each works, the trade-offs, reconnects and heartbeats, and scaling connections.", pre: ["web-http", "event-loop"], rel: [["fa-realtime", "building them in FastAPI"], ["hld-chat", "a chat system design"]] },
 { id: "web-api-design", t: "API design: pagination, idempotency, versioning", s: "web", c: "Consistent errors, pagination styles, idempotency keys, versioning, and rate-limit headers.", pre: ["web-http"], rel: [["hld-consistency", "idempotency at system scale"], ["db-n-plus-one", "keyset pagination in SQL"]] },
 { id: "web-caching", t: "HTTP caching and CDNs", s: "web", c: "Cache-Control, ETags, revalidation, CDNs and what to cache where.", pre: ["web-http"], rel: [["hld-caching", "caching layers"], ["data-fetching", "client-side caching"]] },
 // System design
 { id: "hld-basics", t: "How to run a system design round", s: "hld", c: "Requirements, estimates, API, data model, high-level design, deep dives and trade-offs, in 45 minutes.", pre: ["web-http"], rel: [["lld-framework", "the same requirements-first habit"], ["beh-intro", "explaining your own projects"]] },
 { id: "hld-scaling", t: "Scaling: load balancers and stateless services", s: "hld", c: "Vertical vs horizontal scaling, load balancing, stateless services, autoscaling and back-pressure.", pre: ["hld-basics"], rel: [["py-concurrency", "processes per machine"], ["event-loop", "Node's single thread"], ["ops-cloud", "running it in the cloud"]] },
 { id: "hld-caching", t: "Caching strategies and invalidation", s: "hld", c: "Where to cache, cache-aside vs write-through, TTLs, invalidation, stampedes and hot keys.", pre: ["hld-scaling"], rel: [["redis-caching", "Redis in practice"], ["web-caching", "HTTP and CDN caching"], ["memoization", "caching in the UI"]] },
 { id: "hld-data", t: "Databases at scale", s: "hld", c: "SQL vs NoSQL, replication, sharding keys, and choosing storage for the access pattern.", pre: ["hld-scaling", "db-scaling"], rel: [["db-schema", "modelling the data"], ["db-indexes", "indexes for access patterns"]] },
 { id: "hld-queues", t: "Queues, Kafka and async processing", s: "hld", c: "Why queues, Kafka topics and partitions, consumer groups, at-least-once delivery and retries.", pre: ["hld-scaling"], rel: [["event-loop", "the same producer and consumer idea"], ["py-asyncio", "asyncio.Queue"], ["fa-realtime", "moving work off the request"]] },
 { id: "hld-consistency", t: "Consistency, CAP and idempotency", s: "hld", c: "Strong vs eventual consistency, CAP and PACELC, idempotent operations, and the outbox pattern.", pre: ["hld-data"], rel: [["db-transactions", "consistency inside one database"], ["web-api-design", "idempotency keys"]] },
 { id: "hld-rate-limit", t: "Design: rate limiter", s: "hld", c: "Fixed window, sliding window and token bucket, Redis-based limits, and limits across many servers.", pre: ["hld-caching"], rel: [["lld-rate-limiter", "the code version"], ["closures", "a limiter in one process"], ["debounce-throttle", "throttling on the client"]] },
 { id: "hld-url-shortener", t: "Design: URL shortener", s: "hld", c: "ID generation, storage, redirects, caching hot links and analytics.", pre: ["hld-caching", "hld-data"], rel: [["lld-framework", "you've already done the LLD version"]] },
 { id: "hld-chat", t: "Design: chat and notifications", s: "hld", c: "WebSocket gateways, message storage, fan-out, presence, delivery receipts and push notifications.", pre: ["hld-queues", "web-realtime"], rel: [["fa-realtime", "WebSockets in FastAPI"]] },
 // LLD
 { id: "lld-framework", t: "The 4-step LLD framework", s: "lld", c: "Requirements as testable sentences, entities from nouns, classes from what the orchestrator needs, then happy path and edge cases.", pre: [], rel: [["hld-basics", "the same habit at system level"], ["db-schema", "entities become tables"]] },
 { id: "lld-solid", t: "SOLID and the patterns that matter", s: "lld", c: "SOLID in plain words, composition over inheritance, and strategy, observer, factory, builder and state patterns.", pre: ["lld-framework"], rel: [["py-classes", "OOP in Python"], ["prototypes", "OOP in JavaScript"], ["fa-depends", "dependency injection in practice"]] },
 { id: "lld-lru", t: "LRU cache", s: "lld", c: "O(1) get and put with a hash map and a doubly linked list, OrderedDict, and thread safety.", pre: ["lld-framework", "dsa-linked-list", "dsa-hashing"], rel: [["redis-caching", "eviction in Redis"], ["memoization", "bounded memo caches"]] },
 { id: "lld-rate-limiter", t: "Machine coding: rate limiter", s: "lld", c: "Strategy pattern for fixed window, sliding log and token bucket, per-user limits, and clean tests.", pre: ["lld-framework"], rel: [["hld-rate-limit", "the system design version"], ["closures", "limiter state in a closure"]] },
 { id: "lld-state-machine", t: "State machines: vending machine and ATM", s: "lld", c: "Modelling states and transitions, the state pattern, invalid transitions and error handling.", pre: ["lld-solid"], rel: [["context-state", "reducers are state machines"], ["forms", "form states"]] },
 { id: "lld-elevator", t: "Elevator and scheduling problems", s: "lld", c: "Requests, direction, picking a car, the step loop, and extending to many elevators.", pre: ["lld-state-machine"], rel: [["dsa-heaps", "choosing the nearest request"]] },
 { id: "lld-concurrency", t: "Concurrency in LLD: locks and thread safety", s: "lld", c: "Race conditions in shared objects, locks, atomic operations, and talking about concurrency in an interview.", pre: ["lld-solid"], rel: [["py-concurrency", "threads in Python"], ["db-locks", "locks in the database"], ["event-loop", "why JavaScript rarely needs locks"]] },
 // DSA
 { id: "dsa-complexity", t: "Big-O and analysing your code", s: "dsa", c: "Time and space complexity, amortised cost, the cost of Python built-ins, and estimating from constraints.", pre: [], rel: [["db-indexes", "why indexes make lookups fast"]] },
 { id: "dsa-hashing", t: "Arrays and hashing", s: "dsa", c: "Hash maps and sets, counting, prefix sums, and grouping problems.", pre: ["dsa-complexity", "py-stdlib-dsa"], rel: [["py-references", "keys must be hashable"], ["sql-joins", "hash joins"]] },
 { id: "dsa-two-pointers", t: "Two pointers", s: "dsa", c: "Opposite ends, fast and slow pointers, and in-place array problems.", pre: ["dsa-hashing"], rel: [] },
 { id: "dsa-sliding-window", t: "Sliding window", s: "dsa", c: "Fixed and variable windows, when to shrink, and counting with a hash map.", pre: ["dsa-two-pointers"], rel: [["sql-windows", "window functions in SQL"], ["hld-rate-limit", "sliding window rate limits"]] },
 { id: "dsa-stack", t: "Stacks and monotonic stacks", s: "dsa", c: "Matching brackets, next greater element, monotonic stacks and evaluating expressions.", pre: ["dsa-complexity"], rel: [["event-loop", "the call stack"]] },
 { id: "dsa-binary-search", t: "Binary search", s: "dsa", c: "The template that avoids off-by-one errors, searching on the answer, and rotated arrays.", pre: ["dsa-complexity"], rel: [["db-indexes", "B-tree lookups"], ["py-stdlib-dsa", "bisect"]] },
 { id: "dsa-linked-list", t: "Linked lists", s: "dsa", c: "Reversal, dummy nodes, fast and slow pointers, and merging.", pre: ["dsa-complexity"], rel: [["lld-lru", "the LRU cache's list"]] },
 { id: "dsa-trees", t: "Trees: DFS and BFS", s: "dsa", c: "Recursive and iterative traversals, level order, binary search trees and lowest common ancestor.", pre: ["dsa-stack", "dsa-linked-list"], rel: [["react-rendering", "the component tree"], ["db-indexes", "B-trees"]] },
 { id: "dsa-heaps", t: "Heaps and top-K", s: "dsa", c: "heapq, top-K, merging K sorted lists, and running medians.", pre: ["dsa-trees"], rel: [["py-stdlib-dsa", "heapq"], ["lld-elevator", "scheduling"]] },
 { id: "dsa-graphs", t: "Graphs: BFS, DFS, topo sort, Dijkstra", s: "dsa", c: "Adjacency lists, grid BFS, cycle detection, topological sort, union-find and shortest paths.", pre: ["dsa-trees"], rel: [["ops-cicd", "build steps form a DAG"]] },
 { id: "dsa-backtracking", t: "Backtracking", s: "dsa", c: "The choose, explore, undo template, subsets, permutations and pruning.", pre: ["dsa-trees"], rel: [["py-references", "copying the path when you save it"]] },
 { id: "dsa-dp", t: "Dynamic programming", s: "dsa", c: "From recursion to memo to table, 1D and 2D DP, and the classic patterns.", pre: ["dsa-backtracking"], rel: [["py-decorators", "@functools.cache"], ["memoization", "memoising in React"]] },
 { id: "dsa-intervals-greedy", t: "Intervals and greedy", s: "dsa", c: "Merging intervals, meeting rooms, and when a greedy choice is safe.", pre: ["dsa-complexity"], rel: [] },
 { id: "dsa-tries", t: "Tries", s: "dsa", c: "Insert and search, prefix matching, and word search problems.", pre: ["dsa-trees"], rel: [["debounce-throttle", "autocomplete boxes"]] },
 // Delivery and tooling
 { id: "ops-git", t: "Git beyond add, commit, push", s: "ops", c: "Branches, rebase vs merge, resolving conflicts, reset vs revert, and a clean pull request.", pre: [], rel: [["ops-cicd", "what runs on every push"]] },
 { id: "ops-linux", t: "Linux and the command line", s: "ops", c: "Files and permissions, processes and signals, grep, find, pipes, and debugging a server.", pre: [], rel: [["ops-docker", "containers are Linux processes"]] },
 { id: "ops-docker", t: "Docker and Docker Compose", s: "ops", c: "Images vs containers, writing a good Dockerfile, layers and caching, volumes, and Compose for local stacks.", pre: ["ops-linux"], rel: [["py-packaging", "reproducible dependencies"], ["fa-deploy", "running FastAPI in a container"]] },
 { id: "ops-cicd", t: "CI/CD with GitHub Actions", s: "ops", c: "Workflows, jobs and steps, running tests and builds, secrets, and deploying on merge.", pre: ["ops-git", "ops-docker"], rel: [["testing", "frontend tests in CI"], ["py-testing", "pytest in CI"], ["dsa-graphs", "jobs form a DAG"]] },
 { id: "ops-cloud", t: "Cloud basics (AWS)", s: "ops", c: "Compute, storage, databases, networking basics, IAM, and what to say about deployment in interviews.", pre: ["ops-docker"], rel: [["hld-scaling", "scaling in a design round"]] },
 { id: "ops-observability", t: "Observability: logs, metrics and traces", s: "ops", c: "Structured logs, metrics and alerts, distributed tracing, and debugging production issues.", pre: ["ops-cloud"], rel: [["performance", "frontend performance"], ["hld-basics", "monitoring in a design"]] },
 // Security
 { id: "sec-owasp", t: "OWASP Top 10 in practice", s: "sec", c: "Injection, broken access control, XSS, insecure design and misconfiguration, with the fix for each.", pre: ["web-http"], rel: [["web-cors", "browser-side defences"], ["sql-joins", "parameterised queries"]] },
 { id: "sec-auth-pitfalls", t: "Passwords, tokens and secrets", s: "sec", c: "Hashing with bcrypt or argon2, token storage, expiry and rotation, and keeping secrets out of code.", pre: ["web-auth"], rel: [["fa-auth", "doing it right in FastAPI"]] },
 // AI in apps
 { id: "ai-llm-apis", t: "Calling LLM APIs", s: "ai", c: "Structured output, streaming, retries and timeouts, token costs, and keeping keys on the server.", pre: ["promises-async", "fa-async"], rel: [["fa-realtime", "streaming responses"]] },
 { id: "ai-rag", t: "RAG with embeddings and pgvector", s: "ai", c: "Embeddings, chunking, vector search in Postgres, and when RAG beats putting text in the prompt.", pre: ["ai-llm-apis", "db-indexes"], rel: [["hld-data", "choosing storage"]] },
 { id: "ai-coding", t: "Working with AI coding tools", s: "ai", c: "Using assistants without losing the skill, reviewing AI-written code, and testing what it produces.", pre: [], rel: [["testing", "tests catch AI mistakes"]] },
 // Interviews and behavioural
 { id: "beh-star", t: "Behavioural answers with STAR", s: "beh", c: "Situation, task, action, result, plus what you learned, and how to keep answers to two minutes.", pre: [], rel: [] },
 { id: "beh-intro", t: "Tell me about yourself and your projects", s: "beh", c: "A 90-second intro, walking through a project like a design, and handling deep follow-ups honestly.", pre: ["beh-star"], rel: [["hld-basics", "explain projects like a design"]] },
 { id: "beh-questions", t: "Questions to ask, salary and offers", s: "beh", c: "Good questions for each round, talking about notice periods and CTC, and comparing offers.", pre: ["beh-intro"], rel: [] },
];
const SH_WRITTEN = ["scope-hoisting", "closures", "this-keyword", "event-loop", "promises-async", "values-references", "equality-coercion", "prototypes", "debounce-throttle", "abort-fetch", "react-rendering", "state-updates", "keys-reconciliation", "use-effect", "use-ref", "memoization", "custom-hooks", "forms", "context-state", "data-fetching", "error-suspense", "performance", "testing", "react-19", "ts-narrowing", "ts-generics", "ts-utility", "ts-react", "py-references", "py-decorators", "py-iterators", "py-context-managers", "py-classes", "py-typing", "py-stdlib-dsa", "py-errors", "py-concurrency", "py-asyncio", "py-testing", "py-packaging", "fa-basics", "fa-depends", "fa-async", "fa-auth", "fa-db", "fa-realtime", "fa-testing", "fa-deploy", "sql-joins", "sql-windows", "db-schema", "db-indexes", "db-transactions", "db-locks", "db-n-plus-one", "db-scaling", "redis-caching", "web-http", "web-auth", "web-cors", "web-realtime", "web-api-design", "web-caching", "hld-basics", "hld-scaling", "hld-caching", "hld-data", "hld-queues", "hld-consistency", "hld-rate-limit", "hld-url-shortener", "hld-chat", "lld-framework", "lld-solid", "lld-lru", "lld-rate-limiter", "lld-state-machine", "lld-elevator", "lld-concurrency", "dsa-complexity", "dsa-hashing", "dsa-two-pointers", "dsa-sliding-window", "dsa-stack", "dsa-binary-search", "dsa-linked-list", "dsa-trees", "dsa-heaps", "dsa-graphs", "dsa-backtracking", "dsa-dp", "dsa-intervals-greedy", "dsa-tries", "ops-git", "ops-linux", "ops-docker", "ops-cicd", "ops-cloud", "ops-observability", "sec-owasp", "sec-auth-pitfalls", "ai-llm-apis", "ai-rag", "ai-coding", "beh-star", "beh-intro", "beh-questions"];
const SH_PROBLEMS = 99;
const SH_EXCOUNT = {"scope-hoisting": 9, "closures": 11, "this-keyword": 11, "event-loop": 12, "py-references": 9, "py-decorators": 8, "py-asyncio": 8, "ai-coding": 8, "ai-llm-apis": 7, "ai-rag": 7, "beh-intro": 8, "beh-questions": 8, "beh-star": 9, "db-indexes": 9, "db-locks": 7, "db-n-plus-one": 10, "db-scaling": 8, "db-schema": 10, "db-transactions": 9, "redis-caching": 9, "sql-joins": 10, "sql-windows": 10, "dsa-backtracking": 9, "dsa-binary-search": 10, "dsa-complexity": 9, "dsa-dp": 9, "dsa-graphs": 10, "dsa-hashing": 10, "dsa-heaps": 10, "dsa-intervals-greedy": 10, "dsa-linked-list": 10, "dsa-sliding-window": 10, "dsa-stack": 10, "dsa-trees": 10, "dsa-tries": 9, "dsa-two-pointers": 10, "fa-async": 9, "fa-auth": 10, "fa-basics": 9, "fa-db": 10, "fa-depends": 9, "fa-deploy": 9, "fa-realtime": 9, "fa-testing": 7, "hld-basics": 7, "hld-caching": 7, "hld-chat": 7, "hld-consistency": 8, "hld-data": 7, "hld-queues": 7, "hld-rate-limit": 7, "hld-scaling": 7, "hld-url-shortener": 7, "abort-fetch": 10, "debounce-throttle": 10, "equality-coercion": 9, "promises-async": 9, "prototypes": 9, "values-references": 9, "lld-concurrency": 7, "lld-elevator": 7, "lld-framework": 7, "lld-lru": 7, "lld-rate-limiter": 7, "lld-solid": 8, "lld-state-machine": 7, "ops-cicd": 8, "ops-cloud": 7, "ops-docker": 8, "ops-git": 9, "ops-linux": 8, "ops-observability": 8, "py-classes": 10, "py-concurrency": 10, "py-context-managers": 10, "py-errors": 10, "py-iterators": 10, "py-packaging": 10, "py-stdlib-dsa": 10, "py-testing": 10, "py-typing": 10, "context-state": 10, "custom-hooks": 10, "data-fetching": 8, "error-suspense": 9, "forms": 10, "keys-reconciliation": 8, "memoization": 8, "performance": 9, "react-19": 8, "react-rendering": 9, "state-updates": 10, "testing": 9, "use-effect": 9, "use-ref": 8, "sec-auth-pitfalls": 8, "sec-owasp": 7, "ts-generics": 8, "ts-narrowing": 8, "ts-react": 7, "ts-utility": 8, "web-api-design": 7, "web-auth": 9, "web-caching": 7, "web-cors": 9, "web-http": 9, "web-realtime": 7};
{
/* ---------- topics (from the curriculum script) ---------- */
const S = SH_SECTIONS;
const T = SH_TOPICS;
const WRITTEN = new Set(SH_WRITTEN);
T.forEach((x) => { x.r = WRITTEN.has(x.id); });
/* each page says what it is; topic pages live at /<topic-id> */
const PAGE = document.body.dataset.page || "home";
const U = (id) => (id === "home" ? "/" : "/" + id);

/* ---------- glossary: plain-English definitions for underlined words ---------- */
const G = [
 ["call stack", "The list of functions running right now, newest on top. JavaScript always runs whatever is on top and removes it when it returns. One stack means one thing at a time.", "event-loop", "call stacks"],
 ["execution context", "The package the engine sets up for each script or function call: its variables, its this, and a link to the scope around it.", "scope-hoisting", "execution contexts"],
 ["creation phase", "The first pass over a scope, before any of its code runs, where the engine registers every declaration. That's hoisting.", "scope-hoisting"],
 ["hoisting", "Registering all of a scope's declarations before running its code. It's why some names can be used above the line that declares them.", "scope-hoisting", "hoisted", "hoists"],
 ["temporal dead zone", "The time between entering a scope and reaching a let, const or class line. Touching the name in that window throws a ReferenceError.", "scope-hoisting", "TDZ", "dead zone"],
 ["lexical scope", "Scope decided by where code is written, not where it's called from. You can work it out just by reading the code.", "scope-hoisting", "lexical scoping", "lexical"],
 ["lexical environment", "The engine's record of one scope: its variables plus a pointer to the scope around it. A closure keeps this record alive.", "closures", "lexical environments"],
 ["scope chain", "The path the engine follows to find a name: the current scope first, then the one around it, and so on out to global.", "scope-hoisting"],
 ["block scope", "A scope created by any { } block. let, const and class only exist inside the block where they're declared.", "scope-hoisting", "block-scoped"],
 ["function scope", "A scope created by a function. var ignores blocks and is visible everywhere inside its function.", "scope-hoisting", "function-scoped"],

 ["global object", "The object holding built-in globals: window in browsers, globalThis everywhere. Top-level var in old scripts and sloppy-mode assignments land on it.", "this-keyword"],
 ["shadowing", "When an inner scope declares a name that already exists outside, hiding the outer one inside that scope.", "scope-hoisting", "shadows", "shadow", "shadowed"],
 ["closure", "A function plus the outer variables it can still reach, even after the outer function has finished.", "closures", "closures"],
 ["garbage collection", "The engine automatically freeing memory that nothing can reach any more. Anything a live closure points to can't be freed.", "closures", "garbage-collected", "garbage collected", "garbage collector"],
 ["strict mode", "A safer mode, switched on by \"use strict\", ES modules and classes. Silent mistakes become errors, and a plain function call gets this = undefined.", "this-keyword"],
 ["sloppy mode", "The old default mode without \"use strict\". It's forgiving in ways that hide bugs, like creating a global when you forget let.", "scope-hoisting"],
 ["IIFE", "Immediately Invoked Function Expression: a function defined and called on the spot, like (() => { … })(). Used to get a private scope.", "closures", "IIFEs"],
 ["module pattern", "A function that returns an object of methods sharing private variables through a closure. Encapsulation without classes.", "closures"],
 ["factory function", "A plain function that builds and returns a new object or function every time you call it.", "closures", "factory functions"],
 ["callback", "A function you hand to other code so it can call it later, for example when a timer fires or a button is clicked.", "event-loop", "callbacks"],
 ["event loop", "The loop that decides what runs next: when the call stack is empty, it runs every microtask, then one task, and repeats.", "event-loop"],
 ["task queue", "The waiting line for timer callbacks, I/O results and UI events. The event loop takes one at a time, only when the stack is empty.", "event-loop", "macrotask queue", "callback queue", "macrotask", "macrotasks"],
 ["microtask", "A small high-priority job: a promise callback, the code after an await, or queueMicrotask. All of them run after each task, before the next task or a repaint.", "event-loop", "microtasks", "microtask queue"],
 ["Web APIs", "Features the browser provides outside JavaScript itself, like timers, fetch and DOM events. They do the waiting so your code doesn't have to.", "event-loop"],
 ["libuv", "The C library inside Node.js that runs its event loop, timers, and async file and network work.", "event-loop"],
 ["promise", "An object standing for a value that isn't ready yet. It starts pending, then becomes fulfilled with a value or rejected with an error.", "promises-async", "promises"],
 ["async function", "A function that always returns a promise and is allowed to use await inside.", "promises-async", "async functions"],

 ["painting", "The browser drawing pixels on screen. It only happens between tasks, so long-running JavaScript delays it.", "event-loop", "paints", "repaint"],
 ["re-render", "React calling your component function again to work out what the screen should show now.", "react-rendering", "re-renders", "re-rendering"],
 ["Web Worker", "A separate background thread for JavaScript in the browser. It can't touch the page, but it can crunch numbers without freezing it.", "event-loop", "Web Workers", "worker threads"],
 ["single-threaded", "Running one thing at a time on one thread.", "event-loop"],

 ["blocking", "Code that keeps the thread busy until it finishes, so nothing else can run in the meantime.", "event-loop"],
 ["non-blocking", "Starting slow work and moving on straight away, then getting the result later through a callback or promise.", "event-loop"],
 ["I/O", "Input/output: anything outside the CPU, like the network, the disk or a database. Mostly it's waiting.", "event-loop", "I/O-heavy", "I/O-bound"],
 ["memoize", "Caching a function's results by its arguments so repeat calls skip the work.", "closures", "memoization", "memoized"],
 ["debounce", "Waiting until calls stop for a moment, then running once. Classic use: a search box that waits until you stop typing.", "debounce-throttle", "debounced"],
 ["throttle", "Running at most once per time window, however often it's called. Classic use: scroll handlers.", "debounce-throttle"],
 ["rate limiter", "Code that caps how many requests are allowed in a time window.", "closures", "rate limiters", "rate limiting"],
 ["fixed window", "A rate-limit window with hard edges, like each clock minute. Simple, but it lets bursts through at the edges.", "closures", "fixed-window"],
 ["token bucket", "A rate limiter that refills tokens at a steady rate; each request spends one. It allows short bursts but caps the average.", "closures", "token buckets"],
 ["sliding window", "A rate-limit window that moves with time, counting requests in the last N seconds. Smoother than a fixed window.", "closures", "sliding windows"],
 ["LRU cache", "A fixed-size cache that throws out the Least Recently Used item when it's full.", "closures"],
 ["prototype", "The object another object falls back to when it doesn't have a property itself. Methods shared by all instances live there.", "prototypes"],
 ["arrow function", "The (x) => … syntax. Shorter, and it has no this of its own: it uses the this of the code around it.", "this-keyword", "arrow functions"],

 ["ES module", "A file that uses import and export. Each one has its own scope and always runs in strict mode.", "scope-hoisting", "ES modules"],
 ["CommonJS", "Node's older module system, using require() and module.exports.", "this-keyword"],
 ["stale closure", "A function still reading values from an old call or render, so it sees out-of-date data.", "closures", "stale closures", "stale-closure", "stale-state"],
 ["dependency array", "The list at the end of useEffect, useMemo or useCallback. React re-runs or recomputes only when something in it changes.", "use-effect", "dependency arrays"],
 ["encapsulation", "Keeping data private so only the code that owns it can change it.", "closures"],
 ["observer pattern", "Objects subscribe to another object's events and get notified when they happen. addEventListener is one.", "closures"],
 ["builder pattern", "Building an object step by step through chained calls, then finishing with build().", "this-keyword"],
 ["Redis", "A very fast in-memory data store, often used as a shared cache or counter across many servers.", null],
 ["load balancer", "A server that spreads incoming requests across several copies of your app.", null],
 ["race condition", "A bug where the result depends on which of two things finishes first.", "abort-fetch", "race conditions"],
 ["starvation", "When some work never gets a turn because other work keeps jumping ahead of it.", "event-loop", "starve", "starving"],
 ["reactor", "One thread waiting on many I/O sources and running a handler as each one becomes ready. The design behind Node, nginx and Netty.", "event-loop", "reactor pattern"],
 ["parameterised queries", "SQL where user input is sent separately from the query text, so it can never be run as SQL. The fix for SQL injection.", null, "parameterised query"],
 ["data races", "Two threads touching the same data at the same moment, at least one of them writing. The result depends on timing.", "event-loop", "data race"],

 ["virtualised lists", "Rendering only the rows on screen and swapping them as you scroll, so a huge list stays fast.", "performance", "virtualise", "virtualised"],
 ["job queue", "A list of background jobs that separate worker processes pick up, so slow work doesn't hold up user requests.", null],
 ["thread pool", "A fixed set of threads that take turns doing queued work.", "event-loop"],
 ["polyfill", "Code that adds a missing built-in feature, or rebuilds one to show how it works.", null],

 ["machine coding", "An interview round where you build a small working program, like a rate limiter or parking lot, in about 60–90 minutes.", null, "machine-coding"],

 ["coroutine", "What calling an async def function gives you: a paused computation that does nothing until it's awaited or scheduled as a task.", "py-asyncio", "coroutines"],
 ["GIL", "The Global Interpreter Lock: in standard CPython only one thread runs Python bytecode at a time, so threads don't speed up CPU-heavy Python code.", "py-concurrency", "Global Interpreter Lock"],
 ["free-threaded", "A CPython build without the GIL. Officially supported since Python 3.14, but you have to opt in to it.", "py-concurrency", "free-threaded build"],
 ["decorator", "A function that takes a function and returns a wrapped version. @name above a def is shorthand for f = name(f).", "py-decorators", "decorators"],
 ["LEGB", "Python's name lookup order: Local, Enclosing, Global, Built-in.", "py-decorators"],
 ["immutable", "Can't be changed after it's created; 'changing' it makes a new object. ints, strings and tuples are immutable.", "py-references", "immutability"],
 ["mutable", "Can be changed in place after it's created, like a list, dict or set.", "py-references", "mutability", "mutate", "mutates", "mutating"],
 ["hashable", "An object whose hash never changes, so it can be a dict key or set member. Immutable built-ins are hashable; lists and dicts aren't.", "py-references", "unhashable"],
 ["call by sharing", "How Python passes arguments: the function gets the caller's object itself, not a copy, but rebinding the parameter doesn't affect the caller.", "py-references", "pass by object reference"],
 ["shallow copy", "A new outer container holding the same inner objects, so nested lists and dicts are still shared.", "py-references", "shallow copies"],
 ["deep copy", "A copy that recursively copies every nested object, so nothing is shared with the original.", "py-references", "deep copies"],
 ["dataclass", "A class whose __init__, __repr__ and __eq__ are generated from its fields by @dataclass. frozen=True makes it immutable.", "py-classes", "dataclasses"],
 ["Pydantic", "A library that validates data against Python type hints. FastAPI uses it for request bodies and responses.", "fa-basics"],
 ["dependency injection", "Handing a function or class what it needs from outside instead of it creating those things itself. FastAPI's Depends does this.", "fa-depends"],
 ["semaphore", "A counter that lets at most N tasks into a section at once; the rest wait for a free slot.", "py-asyncio", "semaphores"],
 ["cooperative multitasking", "Tasks take turns by giving up control at agreed points, like await. One task that never yields blocks all the others.", "py-asyncio"],
 ["Kafka", "A distributed log used as a message queue: producers append messages to topics, and consumer groups read them at their own pace.", "hld-queues"],
 ["consumer groups", "A set of consumers sharing a Kafka topic, each partition read by one member, so the work is split and can scale out.", "hld-queues", "consumer group"],
 ["backtracking", "Trying a choice, exploring from there, then undoing it before trying the next one. Used for subsets, permutations and puzzles.", "dsa-backtracking"],
 ["top-down DP", "Dynamic programming written as recursion plus a cache, so each subproblem is solved only once.", "dsa-dp"],
 ["open/closed principle", "Code should be open to extension but closed to modification: add behaviour without editing code that already works.", "lld-solid"],
 ["middleware", "Code that runs around every request in a web app, before and after your handler, for things like logging, auth or CORS.", "fa-deploy"],
 ["circuit breaker", "A wrapper that stops calling a failing service for a while after repeated errors, so failures don't pile up.", "hld-consistency", "circuit breakers"],
 ["value object", "A small immutable object compared by its contents, like Money or a Coordinate.", "lld-solid", "value objects"],
 ["AbortController", "A built-in object that cancels async work: you pass its signal in, then call abort().", "abort-fetch"],
 ["AbortSignal", "The object given to a cancellable operation so it can tell when it has been told to stop.", "abort-fetch", "abort signal"],
 ["AbortError", "The error name you get when a fetch or other operation is cancelled with abort().", "abort-fetch"],
 ["stale response", "A reply to an older request that arrives when you already want the answer to a newer one.", "abort-fetch", "stale responses", "stale result"],
 ["idempotency key", "A unique id sent with a write so the server can recognise a retry and not perform it twice.", "abort-fetch", "idempotency keys"],
 ["exponential backoff", "Waiting longer after each failed attempt, usually doubling, before trying again.", "abort-fetch"],
 ["coding agent", "An AI tool that reads files, edits code and runs commands in a loop to finish a task.", "ai-coding", "coding agents"],
 ["hallucination", "Output from a model that sounds right but is false, such as a function or package that does not exist.", "ai-coding", "hallucinations", "hallucinated"],
 ["slopsquatting", "Publishing a malicious package under a name that AI tools tend to invent, hoping someone installs it.", "ai-coding"],
 ["differential testing", "Running two implementations on the same many inputs and investigating every disagreement.", "ai-coding"],
 ["large language model", "A model trained on huge amounts of text that generates text by predicting one token after another.", "ai-llm-apis", "large language models", "LLM", "LLMs"],
 ["context window", "The most tokens a model can handle in one request, counting both what you send and what it writes.", "ai-llm-apis", "context windows"],
 ["system prompt", "The developer's standing instructions to a model: its role, rules and output format, kept apart from user messages.", "ai-llm-apis", "system prompts"],
 ["stop reason", "The field in a model's reply that says why it stopped, such as finished, hit the length cap or wants a tool.", "ai-llm-apis", "stop_reason"],
 ["sampling temperature", "A setting that flattens or sharpens the next-token probabilities. Lower is more predictable, higher more varied.", "ai-llm-apis"],
 ["structured output", "A provider feature that shapes the model's reply to a JSON Schema you supply.", "ai-llm-apis", "structured outputs"],
 ["tool calling", "The model replies with the name and arguments of a function it wants; your code runs it and sends back the result.", "ai-llm-apis", "tool use", "function calling"],
 ["prompt injection", "Text from a user or document that tricks a model into treating it as instructions.", "ai-llm-apis"],
 ["time to first token", "How long after a request the first piece of a streamed reply arrives. It drives how fast the app feels.", "ai-llm-apis"],
 ["prompt caching", "A provider discount and speed-up for reusing an identical prompt prefix within a short time.", "ai-llm-apis"],
 ["retrieval-augmented generation", "Search your own data for relevant passages, put them in the prompt, and have the model answer from them.", "ai-rag", "RAG"],
 ["embedding model", "A model that turns text into a vector of numbers, so that similar meanings get similar vectors.", "ai-rag", "embedding models", "embedding", "embeddings"],
 ["cosine similarity", "How alike two vectors' directions are: 1 is the same direction, 0 unrelated, -1 opposite.", "ai-rag", "cosine distance"],
 ["vector search", "Finding the stored vectors closest to a query vector, so you match by meaning rather than exact words.", "ai-rag", "semantic search"],
 ["pgvector", "A Postgres extension that adds a vector column type, distance operators and vector indexes.", "ai-rag"],
 ["HNSW", "A graph-based approximate nearest neighbour index: fast and accurate, at the cost of build time and memory.", "ai-rag"],
 ["IVFFlat", "A vector index that groups vectors into lists and searches only the lists closest to the query.", "ai-rag"],
 ["approximate nearest neighbour", "Search that finds most of the closest vectors quickly, accepting that it may miss a few.", "ai-rag", "ANN", "approximate nearest neighbor"],
 ["hybrid search", "Running keyword search and vector search together and merging the results.", "ai-rag"],
 ["re-ranker", "A second model that reads the question with each candidate passage and reorders them by relevance.", "ai-rag", "re-rankers", "reranker", "re-ranking", "reranking"],
 ["Reciprocal Rank Fusion", "Merging ranked lists by adding 1 / (k + rank) for each list an item appears in.", "ai-rag", "RRF"],
 ["recall@k", "The share of the truly relevant items that show up in the top k results.", "ai-rag"],
 ["chunking", "Cutting documents into passages small enough to embed and retrieve on their own.", "ai-rag"],
 ["brag document", "A running list you keep of what you shipped, fixed and helped with, and why it mattered. Useful for reviews and interviews.", "beh-intro", "brag documents"],
 ["project walkthrough", "Explaining something you built: the problem, the shape of the system, your part, the hard decisions and the outcome.", "beh-intro", "project walkthroughs"],
 ["drill-down", "A chain of follow-up questions that goes deeper into one thing you said, to see how well you understand it.", "beh-intro", "drill-downs"],
 ["professional pitch", "A short spoken introduction: what you do now, the relevant past and why you want this role.", "beh-intro"],
 ["recruiter screen", "A short first call, usually with a non-engineer, to check fit, experience, availability and expectations.", "beh-intro", "recruiter screens"],
 ["CTC", "Cost to company: the yearly total an employer says you cost, including parts that never reach your bank account each month.", "beh-questions", "cost to company"],
 ["in-hand salary", "What actually lands in your bank account each month after deductions and tax.", "beh-questions", "in-hand"],
 ["variable pay", "The part of pay that depends on your or the company's results. The target amount is not guaranteed.", "beh-questions"],
 ["ESOPs", "Employee stock options: the right to buy company shares later at a price fixed now.", "beh-questions", "ESOP"],
 ["RSUs", "Restricted stock units: company shares promised to you and handed over as they vest.", "beh-questions", "RSU"],
 ["vesting", "Equity becoming yours gradually over time as you stay with the company.", "beh-questions", "vests", "unvested"],
 ["notice period", "How long you must keep working after you resign, as set in your employment contract.", "beh-questions", "notice periods"],
 ["notice buyout", "Paying, or having a new employer pay, for notice days you will not serve. Usually needs the employer's agreement.", "beh-questions", "buyout", "buyouts"],
 ["clawback", "A contract term that makes you repay money, such as a joining bonus, if you leave within a set time.", "beh-questions", "clawbacks"],
 ["relieving letter", "A letter from your old employer confirming you have left properly. Indian employers often ask for it.", "beh-questions"],
 ["strike price", "The fixed price you pay per share when you use a stock option.", "beh-questions", "exercise price"],
 ["salary band", "The pay range a company has set for a role or level.", "beh-questions", "salary bands"],
 ["behavioural interview", "An interview round that asks for real examples of what you did in the past, such as handling a conflict or a mistake.", "beh-star", "behavioural interviews", "behavioural round"],
 ["STAR method", "A shape for interview stories: Situation, Task, Action, Result, often with what you learnt added at the end.", "beh-star", "STAR-L"],
 ["CARL", "Context, Action, Result, Learning: a shorter variant of STAR for telling an interview story.", "beh-star"],
 ["story bank", "A short list of real incidents from your work, prepared in advance and tagged with the interview themes each can answer.", "beh-star", "story banks"],
 ["structured interview", "An interview where every candidate gets comparable questions and answers are scored against written criteria.", "beh-star", "structured interviews", "structured interviewing"],
 ["rubric", "A written description of what weak, solid and excellent answers look like, used to score candidates consistently.", "beh-star", "rubrics"],
 ["Leadership Principles", "Amazon's published list of values, such as Ownership and Dive Deep, that its interviewers assess candidates against.", "beh-star", "Leadership Principle"],
 ["hypothetical question", "An interview question that asks what you would do in an imagined situation.", "beh-star", "hypothetical questions"],
 ["prop drilling", "Passing a prop through many components that don't use it, just to reach one deep in the tree.", "context-state"],
 ["context provider", "A component that supplies a value to everything below it, so any descendant can read it with useContext without props.", "context-state", "context providers"],
 ["useReducer", "A hook for state that changes through a pure reducer function (state, action) => newState, with a dispatch function to send actions.", "context-state"],
 ["reducer function", "A pure function that takes the current state and an action and returns the next state, without mutating the old one.", "context-state", "reducer functions"],
 ["store selector", "A function that picks the slice of store state a component needs, so it re-renders only when that slice changes.", "context-state", "store selectors"],
 ["useSyncExternalStore", "React's hook for reading a store that lives outside React. It subscribes, reads a snapshot and re-renders when the snapshot changes.", "context-state"],
 ["Zustand", "A small state library: create() returns a hook, state and actions live in one object, and components subscribe with selectors, with no provider.", "context-state"],
 ["Redux Toolkit", "The official way to write Redux: configureStore, createSlice (with Immer) and hooks like useSelector and useDispatch.", "context-state", "RTK"],
 ["custom hook", "A plain function whose name starts with use and which calls other hooks, so stateful logic can be reused. Each caller gets its own state.", "custom-hooks", "custom hooks"],
 ["rules of hooks", "Call hooks only at the top level of a component or hook, never in conditions, loops or after an early return, and only from components or other hooks.", "custom-hooks"],
 ["hook call order", "React finds each hook's data by the position of the call, so the calls must happen in the same order on every render.", "custom-hooks"],
 ["useDebounce", "A hook that returns a copy of a value which only updates after the input has stayed unchanged for a set delay.", "custom-hooks"],
 ["useLocalStorage", "A hook that works like useState but reads its first value from localStorage and writes every change back.", "custom-hooks"],
 ["useFetch", "A hand-written hook that loads data in an effect and keeps loading, data and error in state, ignoring stale responses.", "custom-hooks"],
 ["lifting state up", "Moving state to the nearest common parent so several components can share and stay in sync with one value.", "custom-hooks"],
 ["server state", "Data that lives on a server and is only borrowed by your UI. Others can change it, so your copy can go stale, which is why it needs caching and refetching.", "data-fetching"],
 ["client state", "Data owned by the browser UI alone, such as whether a modal is open or what is typed in a box. Nobody else can change it, so plain useState usually suffices.", "data-fetching"],
 ["query key", "The array that identifies a cached result in TanStack Query, like [\"todos\", { page: 2 }]. Same key means same cache entry; it must include every variable the fetch uses.", "data-fetching", "query keys"],
 ["staleTime", "How long fetched data counts as fresh in TanStack Query. While fresh, the cache serves it without refetching. The default is 0, so data is stale straight away.", "data-fetching"],
 ["gcTime", "How long TanStack Query keeps data that no component is using before deleting it from memory. Default is five minutes. Called cacheTime before v5.", "data-fetching", "cacheTime"],
 ["stale-while-revalidate", "A caching strategy that shows the old cached data immediately and refetches in the background, so the user sees content at once and it fixes itself a moment later.", "data-fetching", "SWR"],
 ["query invalidation", "Marking cached queries as stale, usually after a mutation, so any that are on screen refetch. In TanStack Query it matches keys by prefix.", "data-fetching", "invalidateQueries", "invalidation"],
 ["request de-duplication", "Sharing one in-flight request between several callers that ask for the same thing, so two components mounting together cause one network call instead of two.", "data-fetching", "de-duplication", "deduplication"],
 ["fetch waterfall", "A chain of requests where each one can only start after the previous one finishes, so the page waits for the sum of all the round trips instead of the slowest one.", "data-fetching", "waterfall", "waterfalls", "fetch waterfalls"],
 ["optimistic update", "Showing the result of a change in the UI before the server confirms it, then rolling back if the server rejects it. Makes interfaces feel instant.", "data-fetching", "optimistic updates"],
 ["B-tree", "The sorted, wide, shallow tree structure behind most database indexes. Each node is a whole page of keys, so even huge tables need only three or four page reads to find a row.", "db-indexes", "B-trees", "btree"],
 ["sequential scan", "A query plan that reads every row of a table from start to finish and filters as it goes. Cheapest when the query needs most of the table or the table is tiny.", "db-indexes", "seq scan", "sequential scans"],
 ["index scan", "A plan that walks an index to find matching entries, then fetches each matching row from the table. Good when few rows match or the index gives the order you need.", "db-indexes", "index scans"],
 ["bitmap scan", "A plan that first collects, from the index, which table pages hold matches, then reads each of those pages once in physical order. Used for moderate numbers of scattered matches.", "db-indexes", "bitmap heap scan", "bitmap index scan"],
 ["index-only scan", "A plan that answers a query from the index alone, without visiting the table. It needs every column the query uses to be in the index.", "db-indexes", "index-only scans", "index only scan"],
 ["covering index", "An index that contains every column a particular query needs, so the query can be answered with an index-only scan.", "db-indexes", "covering indexes"],
 ["composite index", "An index on several columns, sorted by the first, then the second within it, and so on. Also called a multicolumn index.", "db-indexes", "composite indexes", "multicolumn index", "multicolumn indexes"],
 ["leftmost prefix", "The rule that a composite index helps queries that constrain its first column, or its first two, and so on, but normally not later columns on their own.", "db-indexes", "leftmost-prefix", "leftmost prefix rule"],
 ["partial index", "An index with a WHERE clause that covers only some rows. It is smaller and cheaper to maintain, and only serves queries that include the same condition.", "db-indexes", "partial indexes"],
 ["expression index", "An index built on the result of an expression such as lower(email). Queries must use the same expression to benefit.", "db-indexes", "expression indexes"],
 ["selectivity", "How small a fraction of a table's rows a filter keeps. Highly selective filters keep few rows, which is when an index pays off.", "db-indexes"],
 ["query plan", "The step-by-step strategy the database chooses to run a query: which scans, joins and sorts, and in what order. EXPLAIN shows it.", "db-indexes", "query plans", "execution plan"],
 ["skip scan", "A newer Postgres B-tree feature that lets a multicolumn index serve a filter on its second column when the first column has only a few distinct values.", "db-indexes"],
 ["row lock", "A lock on individual rows. UPDATE and DELETE take one automatically; SELECT ... FOR UPDATE takes one on purpose. It lasts until the transaction ends.", "db-locks", "row locks", "row-level lock", "row-level locks"],
 ["SELECT FOR UPDATE", "A SELECT that locks the rows it returns, so other transactions can't change or lock them until you commit or roll back.", "db-locks", "FOR UPDATE"],
 ["NOWAIT", "A locking clause option that makes the statement fail at once instead of waiting if a row is already locked.", "db-locks"],
 ["SKIP LOCKED", "A locking clause option that silently skips rows that other transactions have locked. Used so queue workers each grab a different job.", "db-locks"],
 ["deadlock", "Two or more transactions each hold a lock another one needs, so all wait forever. Postgres detects it and aborts one with error 40P01.", "db-locks", "deadlocks"],
 ["deadlock_timeout", "How long a waiting transaction sleeps (default 1 second) before Postgres checks whether it is part of a deadlock.", "db-locks"],
 ["lock ordering", "Always taking locks in the same global order, such as ascending id, so a cycle of waiting transactions cannot form.", "db-locks", "consistent lock order"],
 ["optimistic concurrency", "Taking no lock while working; on save, check that nobody else changed the data (usually a version column) and retry or report a conflict if they did.", "db-locks", "optimistic locking"],
 ["pessimistic locking", "Locking the data up front, before reading and changing it, so other writers wait their turn.", "db-locks"],
 ["version column", "An integer column bumped on every update. Saving with WHERE version = n detects that someone else changed the row first.", "db-locks"],
 ["lost update", "Two transactions read the same value, both write a new one based on it, and one write silently overwrites the other.", "db-locks", "lost updates"],
 ["advisory lock", "A lock on a number you choose, not tied to any table or row. Postgres only ensures no two sessions hold the same key.", "db-locks", "advisory locks"],
 ["atomic update", "A single UPDATE that computes the new value from the old one in the database, such as qty = qty - 1, so no read-modify-write race exists.", "db-locks"],
 ["N+1 query", "One query to load a list of N rows, then N more queries, one per row, to load something related. It turns one round trip into N+1 and gets slower as the list grows.", "db-n-plus-one", "N+1 queries", "N+1 problem", "N+1"],
 ["lazy loading", "An ORM default where a related object or collection is fetched only when your code first touches the attribute. Each first touch is a hidden query.", "db-n-plus-one", "lazy load", "lazy-loaded"],
 ["eager loading", "Telling the ORM up front to fetch related rows along with the parents, using a JOIN or an extra IN query, so no hidden queries happen later.", "db-n-plus-one", "eager load", "eager-loaded"],
 ["selectinload", "A SQLAlchemy loading strategy that loads the parents, then fetches all their children with one extra query using WHERE parent_id IN (...).", "db-n-plus-one"],
 ["joinedload", "A SQLAlchemy loading strategy that fetches parents and related rows in one query with a LEFT OUTER JOIN. Best for many-to-one links.", "db-n-plus-one"],
 ["DataLoader", "A small batching helper used in GraphQL servers. It collects every key requested in one tick and calls a single batch function, which removes N+1 lookups.", "db-n-plus-one", "DataLoaders"],
 ["offset pagination", "Paging with LIMIT and OFFSET. Simple, but the database reads and discards every skipped row, and rows can repeat or vanish if data changes between pages.", "db-n-plus-one"],
 ["keyset pagination", "Paging by asking for rows after the last one you saw, using its sort key in the WHERE clause. It uses an index, so deep pages cost the same as the first.", "db-n-plus-one", "cursor pagination", "seek method", "seek pagination"],
 ["row-value comparison", "A SQL comparison of tuples such as (created_at, id) < (x, y). It compares the first parts, then the next only on a tie. Used for keyset pagination.", "db-n-plus-one", "row value comparison", "row comparison"],
 ["tiebreaker", "An extra unique column, usually the primary key, added at the end of an ORDER BY so rows with equal sort values still have one fixed order.", "db-n-plus-one", "tiebreakers"],
 ["replication lag", "How far a replica is behind the primary. Under asynchronous replication a write can be committed on the primary but not yet visible on the replica.", "db-scaling", "replica lag"],
 ["read replica", "A read-only copy of the primary database that applies its changes continuously. It adds read capacity but may serve slightly stale data.", "db-scaling", "read replicas", "standby", "standbys"],
 ["read-your-writes", "A guarantee that after a user writes something, that user's next reads see it. Usually done by sending those reads to the primary or to a replica known to have caught up.", "db-scaling", "read-your-writes consistency"],
 ["streaming replication", "Postgres physical replication: the primary ships its write-ahead log and the replica replays it, becoming a byte-for-byte read-only copy of the whole cluster.", "db-scaling", "physical replication"],
 ["logical replication", "Postgres replication of row changes for chosen tables, using publications and subscriptions. The target is a normal writable database and may run a different version.", "db-scaling"],
 ["partition pruning", "When the planner skips partitions that cannot match a query because the WHERE clause constrains the partition key.", "db-scaling", "pruning"],
 ["declarative partitioning", "Postgres feature where you declare a table PARTITION BY range, list or hash and create child tables for each slice. Rows are routed to the right child automatically.", "db-scaling", "table partitioning", "partitioned table"],
 ["shard key", "The column that decides which shard owns a row, such as user_id or tenant_id. A good one spreads data evenly and appears in most queries.", "db-scaling", "partition key", "shard keys"],
 ["hot shard", "A shard that gets far more traffic or data than the others, often because of a skewed shard key. It becomes the bottleneck for the whole system.", "db-scaling", "hot shards", "hot partition"],
 ["scatter-gather", "Running a query on every shard and merging the results in the application. It is what happens when a query does not include the shard key.", "db-scaling", "fan-out query"],
 ["PgBouncer", "A lightweight connection pooler for Postgres. It sits between the app and the database and shares a small number of server connections among many client connections.", "db-scaling"],
 ["transaction pooling", "A PgBouncer mode that lends a server connection to a client only for one transaction. It saves the most connections but breaks session-level state like plain SET.", "db-scaling", "transaction mode"],
 ["connection pool", "A set of open database connections that an application reuses instead of opening a new one per query.", "db-scaling", "connection pooling", "connection pools"],
 ["foreign key", "A column whose value must exist in another table's key. It stops orphan rows and decides what happens when the parent is deleted.", "db-schema", "foreign keys"],
 ["surrogate key", "An invented identifier with no real-world meaning, such as an identity number or a UUID, used as the primary key.", "db-schema", "surrogate keys"],
 ["natural key", "A real-world value that is already unique, such as an email or an ISBN. Usually kept as a UNIQUE column, not the primary key.", "db-schema", "natural keys"],
 ["identity column", "A column that Postgres fills from a sequence (GENERATED ALWAYS AS IDENTITY). The modern replacement for serial.", "db-schema", "identity columns"],
 ["junction table", "A table with one row per pair of related rows, used to model a many-to-many relationship. It can also hold data about the pair.", "db-schema", "junction tables", "join table", "link table", "bridge table"],
 ["ON DELETE CASCADE", "A foreign key option that deletes the child rows automatically when their parent row is deleted.", "db-schema", "cascade delete"],
 ["normalisation", "Organising tables so each fact is stored once, which prevents update, insert and delete anomalies.", "db-schema", "normalise", "normalised", "normalising", "normal form", "normal forms"],
 ["update anomaly", "A bug caused by one fact stored in many rows: you change some copies and miss others, so the data disagrees with itself.", "db-schema", "update anomalies"],
 ["denormalisation", "Deliberately storing a fact more than once to make reads faster, at the cost of keeping the copies in sync.", "db-schema", "denormalise", "denormalised", "denormalising"],
 ["generated column", "A column whose value the database computes from other columns of the same row and keeps up to date.", "db-schema", "generated columns"],
 ["JSONB", "Postgres's binary JSON type. You can query inside it with operators like ->> and @>, and index it with GIN.", "db-schema"],
 ["ACID", "Four promises of a database transaction: atomicity, consistency, isolation and durability.", "db-transactions"],
 ["atomicity", "A transaction's statements all take effect together, or none of them do.", "db-transactions", "atomic"],
 ["isolation level", "A setting that decides how much of other concurrent transactions' work a transaction can see. Postgres has Read Committed, Repeatable Read and Serializable.", "db-transactions", "isolation levels"],
 ["read committed", "Postgres's default isolation level. Each statement sees a fresh snapshot of data committed before it began.", "db-transactions"],
 ["repeatable read", "An isolation level where the whole transaction uses one snapshot taken at its first query, so repeated reads give the same answer.", "db-transactions"],
 ["serializable", "The strictest isolation level: results are as if transactions ran one at a time. Postgres may abort one with a serialization error to guarantee it.", "db-transactions"],
 ["MVCC", "Multi-version concurrency control. Updates write new row versions and keep old ones, so readers see a stable snapshot and never block writers.", "db-transactions", "multi-version concurrency control"],
 ["savepoint", "A named bookmark inside a transaction that lets you roll back part of the work without abandoning the whole transaction.", "db-transactions", "savepoints"],
 ["autocommit", "A mode where every statement is its own transaction and commits immediately.", "db-transactions"],
 ["non-repeatable read", "Reading the same row twice in one transaction and getting different values because another transaction committed in between.", "db-transactions", "non-repeatable reads"],
 ["phantom read", "Running the same range query twice in one transaction and getting a different set of rows because another transaction inserted or deleted matching rows.", "db-transactions", "phantom reads", "phantom", "phantoms"],
 ["write skew", "Two transactions read the same data, then update different rows based on it, and together break a rule neither would break alone.", "db-transactions"],
 ["serialization failure", "An error (SQLSTATE 40001) where Postgres aborts a transaction to protect isolation. The application should retry the whole transaction.", "db-transactions", "serialization failures", "serialization error"],
 ["vacuum", "Postgres's cleanup process that reclaims old row versions no transaction can see any more.", "db-transactions", "autovacuum"],
 ["leading edge", "Running a debounced or throttled function at the start of a burst of calls.", "debounce-throttle", "leading call"],
 ["trailing edge", "Running a debounced or throttled function after the burst or time window ends.", "debounce-throttle", "trailing call"],
 ["maxWait", "A limit on how long a debounced call can be postponed by newer calls before it must run.", "debounce-throttle", "max wait"],
 ["typeahead", "A search box that suggests results while you are still typing.", "debounce-throttle"],
 ["requestAnimationFrame", "A browser function that runs your callback just before the next screen repaint.", "debounce-throttle"],
 ["recursion tree", "A picture of a recursive run: each call is a node and each choice is an edge. Backtracking walks this tree depth first.", "dsa-backtracking", "decision tree", "recursion trees"],
 ["choose, explore, un-choose", "The three moves of backtracking: add an option to the partial answer, recurse, then remove the option so the next branch starts clean.", "dsa-backtracking", "choose explore un-choose", "choose-explore-undo"],
 ["power set", "The set of all subsets of a set. A set of n items has 2ⁿ of them, including the empty set and the whole set.", "dsa-backtracking"],
 ["N-Queens", "The puzzle of placing n chess queens on an n×n board so no two attack each other. A standard backtracking problem.", "dsa-backtracking", "N Queens"],
 ["combination sum", "A classic problem: find all combinations of numbers that add up to a target, where numbers may or may not be reused.", "dsa-backtracking"],
 ["anti-diagonal", "A board diagonal running the other way. In a grid, cells on it share the same row plus column, while a normal diagonal shares row minus column.", "dsa-backtracking", "anti-diagonals"],
 ["Catalan number", "A counting sequence (1, 1, 2, 5, 14, 42...) that gives, for example, the number of valid strings of n bracket pairs.", "dsa-backtracking", "Catalan numbers"],
 ["mark and restore", "Marking a grid cell as used when you step on it and putting its value back when you leave, so a search never reuses a cell within one path.", "dsa-backtracking"],
 ["binary search", "Finding a value or boundary by checking the middle of a range and discarding the half that can't contain it, so n items take about log2 n steps.", "dsa-binary-search"],
 ["monotonic predicate", "A yes/no test that is false for a while and then true for ever (or the reverse). Binary search finds the point where it flips.", "dsa-binary-search", "monotonic property"],
 ["search invariant", "A statement that stays true on every loop pass, such as 'everything left of lo is false'. Writing the loop to keep it true prevents off-by-one bugs.", "dsa-binary-search", "loop invariant"],
 ["lower bound", "In sorted data, the first index whose value is greater than or equal to x. Python's bisect_left returns it.", "dsa-binary-search", "bisect_left"],
 ["upper bound", "In sorted data, the first index whose value is strictly greater than x. Python's bisect_right returns it.", "dsa-binary-search", "bisect_right"],
 ["insertion point", "The index where a value would go to keep a sorted list sorted. The bisect functions return it.", "dsa-binary-search", "insertion index"],
 ["search on the answer", "Binary searching over the possible answers (a speed, a capacity) instead of an array, using a yes/no check that flips once.", "dsa-binary-search", "binary search on the answer", "binary search on answer"],
 ["rotated sorted array", "A sorted array cut at some point with the two pieces swapped, such as [4, 5, 6, 7, 0, 1, 2]. It can still be searched in O(log n) if values are distinct.", "dsa-binary-search", "rotated array"],
 ["peak element", "An item bigger than both of its neighbours. Binary search finds one by always moving towards the larger neighbour.", "dsa-binary-search"],
 ["Big-O notation", "A way to describe how the work an algorithm does grows with input size, ignoring constants. O(n) means it grows no faster than linearly.", "dsa-complexity", "Big-O", "Big O"],
 ["time complexity", "How the number of steps an algorithm takes grows as the input gets bigger, written with Big-O.", "dsa-complexity", "time complexities"],
 ["space complexity", "How much extra memory an algorithm needs as the input grows, including the recursion call stack.", "dsa-complexity", "space complexities"],
 ["auxiliary space", "The extra memory an algorithm uses beyond its input. An in-place algorithm has O(1) auxiliary space.", "dsa-complexity"],
 ["amortised cost", "The average cost per operation over a whole sequence of operations, where a rare expensive step is spread across many cheap ones.", "dsa-complexity", "amortised", "amortized", "amortised O(1)", "amortized O(1)"],
 ["dynamic array", "An array that grows when full by allocating a bigger block and copying across. Python's list works this way.", "dsa-complexity", "dynamic arrays"],
 ["Big-Theta", "A tight bound: the algorithm grows at least and at most as fast as the given function, up to constants.", "dsa-complexity", "Theta", "Θ"],
 ["Big-Omega", "A lower bound: the algorithm needs at least this much work as the input grows.", "dsa-complexity", "Omega", "Ω"],
 ["doubling test", "Run your code on size n and 2n and compare the work. A ratio near 2 suggests linear, near 4 suggests quadratic.", "dsa-complexity"],
 ["worst case", "The input that makes an algorithm do the most work. Interviews quote the worst case unless told otherwise.", "dsa-complexity", "worst-case"],
 ["logarithmic time", "O(log n): the work grows by a constant each time the input doubles, as when you halve the search range every step.", "dsa-complexity", "O(log n)"],
 ["exponential time", "O(2ⁿ) or worse: the work doubles for every extra input item, as when you try every subset.", "dsa-complexity", "O(2^n)"],
 ["dynamic programming", "Solving a problem by combining answers to smaller versions of it, storing each answer so a repeated sub-problem is solved only once.", "dsa-dp", "DP"],
 ["overlapping sub-problems", "When a recursive solution asks for the same smaller problem many times. This repetition is what makes caching pay off.", "dsa-dp", "overlapping subproblems"],
 ["optimal substructure", "When the best answer to a problem is built from best answers to its smaller parts. The other property a DP problem needs.", "dsa-dp"],
 ["tabulation", "Bottom-up DP: fill a table from the smallest sub-problem up to the answer, in an order where every dependency is already done.", "dsa-dp", "bottom-up DP"],
 ["DP state", "The few values that identify one sub-problem, such as an index, a pair of indexes or (index, remaining amount).", "dsa-dp"],
 ["DP transition", "In DP, the rule that builds one state's answer from the answers of smaller states, for example dp[i] = dp[i-1] + dp[i-2].", "dsa-dp", "recurrence relation"],
 ["0/1 knapsack", "Choose items, each with a weight and value and usable at most once, to maximise value within a weight limit.", "dsa-dp", "knapsack"],
 ["longest common subsequence", "The longest sequence of characters appearing in both strings in the same order, not necessarily next to each other.", "dsa-dp", "LCS"],
 ["edit distance", "The fewest single-character inserts, deletes and replacements needed to turn one string into another.", "dsa-dp", "Levenshtein distance"],
 ["longest increasing subsequence", "The longest subsequence of a list whose values strictly increase. A classic 1D DP problem.", "dsa-dp", "LIS"],
 ["rolling array", "Keeping only the last row (or last few values) of a DP table because the next row reads nothing older, cutting memory.", "dsa-dp", "space optimisation"],
 ["adjacency list", "A graph stored as a dict from each node to the list of its neighbours. Uses O(V + E) space and is the default choice.", "dsa-graphs", "adjacency lists"],
 ["adjacency matrix", "A graph stored as a V by V grid where cell [a][b] says whether there is an edge from a to b. Uses O(V²) space.", "dsa-graphs", "adjacency matrices"],
 ["connected component", "A group of nodes in a graph that can all reach each other (ignoring edge direction).", "dsa-graphs", "connected components"],
 ["directed acyclic graph", "A graph whose edges have a direction and which contains no cycle. Dependencies and build steps form one.", "dsa-graphs", "DAG", "DAGs"],
 ["in-degree", "The number of edges pointing into a node. Nodes with in-degree 0 have no prerequisites.", "dsa-graphs", "indegree"],
 ["topological sort", "An ordering of a DAG's nodes where every edge goes from an earlier node to a later one. Exists only if there is no cycle.", "dsa-graphs", "topological order", "topological ordering", "topo sort"],
 ["Kahn's algorithm", "Topological sort that repeatedly removes nodes with in-degree zero. If some nodes are never removed, they are in a cycle.", "dsa-graphs", "Kahn"],
 ["multi-source BFS", "A breadth-first search that starts with several nodes already in the queue, used when something spreads from many places at once.", "dsa-graphs"],
 ["implicit graph", "A graph you never build: neighbours are computed on the fly, as with grid cells, word ladders or puzzle states.", "dsa-graphs", "implicit graphs"],
 ["union-find", "A structure that tracks which items belong to the same group. find returns a group's root, union merges two groups, both in near-constant time.", "dsa-graphs", "disjoint set union", "disjoint-set", "DSU"],
 ["path compression", "In union-find, repointing nodes closer to the root while walking up in find, so later lookups are shorter.", "dsa-graphs", "path halving"],
 ["union by size", "In union-find, attaching the smaller tree under the root of the bigger one so trees stay shallow.", "dsa-graphs", "union by rank"],
 ["Dijkstra's algorithm", "Finds cheapest paths from one start node by always expanding the closest unfinished node using a min-heap. Needs non-negative weights.", "dsa-graphs", "Dijkstra"],
 ["Bellman-Ford", "Shortest-path algorithm that relaxes every edge up to V-1 times. Handles negative edges and detects negative cycles, in O(V·E).", "dsa-graphs", "Bellman Ford"],
 ["negative cycle", "A loop in a weighted graph whose edge weights add up to less than zero, so going round again always makes the path cheaper.", "dsa-graphs", "negative cycles"],
 ["hash map", "A structure that stores key-value pairs and finds a key in O(1) on average by turning it into a slot number with a hash function. Python's dict.", "dsa-hashing", "hash maps", "hash table", "hash tables", "hashmap", "hashmaps"],
 ["hash set", "A set built on a hash table: it stores only keys and answers 'is x in here?' in O(1) on average. Python's set.", "dsa-hashing", "hash sets"],
 ["hash function", "A function that turns a key into an integer. Equal keys must always produce the same integer.", "dsa-hashing", "hash functions"],
 ["hash collision", "Two different keys landing in the same slot of a hash table. Tables handle it with chaining or probing.", "dsa-hashing", "hash collisions", "collisions"],
 ["load factor", "Items stored divided by slots available. When it gets too high a hash table resizes to keep lookups fast.", "dsa-hashing"],
 ["chaining", "Collision handling where each bucket keeps a small list of the items that hashed there.", "dsa-hashing", "separate chaining"],
 ["open addressing", "Collision handling where each slot holds one item and a clash makes the table probe other slots in a fixed pattern. CPython's dict does this.", "dsa-hashing"],
 ["prefix sum", "A running total stored for every position, so the sum of any slice is one subtraction.", "dsa-hashing", "prefix sums"],
 ["canonical form", "One agreed representation shared by all equal-in-spirit items, such as the sorted letters of an anagram, used as a grouping key.", "dsa-hashing", "canonical key"],
 ["frequency map", "A dict from each item to how many times it appears, built in one pass. Counter does it for you.", "dsa-hashing", "frequency maps", "frequency counter"],
 ["min-heap", "A heap where every parent is less than or equal to its children, so the smallest item is always at index 0. Python's heapq is one.", "dsa-heaps", "min-heaps", "min heap"],
 ["max-heap", "A heap where every parent is greater than or equal to its children, so the largest item is on top. In Python you fake one by negating values.", "dsa-heaps", "max-heaps", "max heap"],
 ["heap property", "The rule that every parent in a heap is ordered against its children (smaller for a min-heap). Siblings have no order.", "dsa-heaps"],
 ["priority queue", "A queue where you always remove the best item, not the oldest. A heap is the usual way to build one.", "dsa-heaps", "priority queues"],
 ["complete binary tree", "A binary tree where every level is full except possibly the last, which fills from the left. That shape fits in an array with no gaps.", "dsa-heaps"],
 ["sift up", "After adding a leaf to a heap, swap it with its parent while it is smaller. Walks one path, so O(log n).", "dsa-heaps", "sift-up", "bubble up"],
 ["sift down", "After moving an item to the root of a heap, swap it with its smaller child until neither child is smaller. O(log n).", "dsa-heaps", "sift-down", "bubble down"],
 ["heapify", "Rearranging a list into a heap in place by sifting down from the last parent back to the root. It takes O(n), not O(n log n).", "dsa-heaps"],
 ["top-K", "Finding the K best items of a collection, usually with a heap of size K in O(n log K) time.", "dsa-heaps", "top K"],
 ["quickselect", "A quicksort-style partitioning method that finds the kth smallest item in O(n) on average and O(n²) in the worst case.", "dsa-heaps"],
 ["lazy deletion", "Removing an item from a heap by marking it as dead and skipping it when it reaches the top, instead of digging it out.", "dsa-heaps"],
 ["two-heap median", "Keeping the lower half of a stream in a max-heap and the upper half in a min-heap, so the median sits on the tops.", "dsa-heaps", "two heaps"],
 ["greedy algorithm", "One that builds an answer by always taking the choice that looks best right now and never undoing it. It is only correct when that choice can be shown to be safe.", "dsa-intervals-greedy", "greedy", "greedy choice"],
 ["exchange argument", "A proof for greedy algorithms: take any best answer, swap its first choice for the greedy one, and show it is no worse.", "dsa-intervals-greedy"],
 ["interval scheduling", "Picking the most non-overlapping intervals from a set. The greedy rule is to sort by end time and take the one that finishes first.", "dsa-intervals-greedy", "activity selection"],
 ["merge intervals", "Combining overlapping ranges into single ranges: sort by start, then extend the last range whenever the next one overlaps it.", "dsa-intervals-greedy", "merging intervals"],
 ["sweep line", "Walking through sorted start and end events with a running count, to find things like the peak number of overlaps.", "dsa-intervals-greedy", "sweep-line"],
 ["touching intervals", "Intervals that share only an endpoint, like [1, 2] and [2, 3]. Whether they overlap is a choice each problem makes.", "dsa-intervals-greedy"],
 ["counterexample", "One small input that breaks a proposed rule. Finding one quickly shows a greedy idea is wrong.", "dsa-intervals-greedy", "counterexamples"],
 ["furthest reach", "In jump game, the highest index you could get to so far. Tracking just this number replaces trying every jump.", "dsa-intervals-greedy", "farthest reach"],
 ["linked list", "A chain of nodes where each node holds a value and a pointer to the next one. It is quick to rearrange but slow to index into.", "dsa-linked-list", "linked lists", "singly linked list"],
 ["doubly linked list", "A linked list where each node points both forwards and backwards, so a node you hold can be removed in O(1).", "dsa-linked-list", "doubly linked lists"],
 ["dummy node", "A fake node placed before the head so every real node has a predecessor. It removes the special case for changing the head.", "dsa-linked-list", "sentinel node", "dummy head"],
 ["Floyd's cycle detection", "The fast and slow pointer method for finding a cycle in O(1) space. Resetting one pointer to the head then finds where the cycle starts.", "dsa-linked-list", "Floyd's algorithm", "Floyd cycle detection"],
 ["cycle start", "The first node inside a loop in a linked list, where the chain first points back to a node it already visited.", "dsa-linked-list"],
 ["in-place reversal", "Reversing a linked list by flipping each node's next pointer as you walk it, using O(1) extra space.", "dsa-linked-list", "reverse a linked list"],
 ["singly linked list node", "An object with a value and a next reference. A list is identified by its first node, the head.", "dsa-linked-list", "list node"],
 ["monotonic deque", "A double-ended queue kept in sorted order by dropping items that can never win. Its front always holds the current window maximum or minimum.", "dsa-sliding-window", "monotonic queue", "monotonic deques"],
 ["variable-size window", "A sliding window whose right edge expands every step and whose left edge shrinks to keep the window valid.", "dsa-sliding-window", "variable window", "variable-length window", "variable-size windows"],
 ["fixed-size window", "A sliding window of constant length k: add the item entering, remove the item leaving.", "dsa-sliding-window", "fixed-length window", "fixed-size windows"],
 ["at-most-k trick", "Count subarrays with exactly k of something as 'at most k' minus 'at most k minus 1', because 'at most' behaves monotonically.", "dsa-sliding-window", "at most k"],
 ["moving average", "The mean of the last n values in a stream, kept up to date with a running sum instead of re-adding.", "dsa-sliding-window", "moving averages", "rolling average"],
 ["sliding window log", "A rate-limiting method that stores each request's timestamp and counts the ones inside the last window.", "dsa-sliding-window", "sliding window log algorithm"],
 ["monotonic condition", "A rule where adding to the window only pushes it towards invalid and removing from the left pulls it back towards valid. Windows need this.", "dsa-sliding-window", "monotonicity"],
 ["LIFO", "Last in, first out: the item added most recently is the first one removed. Stacks work this way.", "dsa-stack", "last in, first out"],
 ["monotonic stack", "A stack kept in sorted order by popping any item that would break the order before pushing a new one. Each pop finds that item's answer.", "dsa-stack", "monotonic stacks"],
 ["next greater element", "For each item in a list, the first larger item to its right. A monotonic stack finds all of them in O(n).", "dsa-stack", "next greater"],
 ["min stack", "A stack that also reports its smallest value in O(1), by storing the running minimum next to each pushed value.", "dsa-stack", "min stacks"],
 ["reverse Polish notation", "Writing maths with the operator after its operands, such as 3 4 +. It needs no brackets and is evaluated with one stack.", "dsa-stack", "RPN", "postfix notation"],
 ["shunting-yard algorithm", "Dijkstra's method for turning normal infix maths into reverse Polish notation using an operator stack.", "dsa-stack", "shunting-yard", "shunting yard"],
 ["amortised O(n)", "A total cost of O(n) over the whole run, even if one step is expensive, because the expensive steps can't happen often. Each stack item is popped at most once.", "dsa-stack"],
 ["stack frame", "The block of memory for one function call: its arguments, local variables and return address. Frames are pushed and popped on the call stack.", "dsa-stack", "stack frames"],
 ["RecursionError", "The exception Python raises when recursion goes deeper than its limit (1000 frames by default), so the interpreter doesn't crash.", "dsa-stack"],
 ["stack overflow", "A crash or error from using up the call stack, usually through recursion that is too deep or never ends.", "dsa-stack"],
 ["binary tree", "A tree where every node has at most two children, called left and right. A missing child is None.", "dsa-trees", "binary trees"],
 ["binary search tree", "A binary tree where everything in a node's left subtree is smaller than it and everything in the right subtree is bigger. Search and insert cost O(height).", "dsa-trees", "BST", "BSTs", "binary search trees"],
 ["preorder", "A depth-first walk that visits a node, then its left subtree, then its right subtree. Used for copying and serialising trees.", "dsa-trees", "pre-order"],
 ["inorder", "A depth-first walk that visits the left subtree, then the node, then the right subtree. On a binary search tree it gives sorted order.", "dsa-trees", "in-order"],
 ["postorder", "A depth-first walk that visits the left subtree, the right subtree, then the node. Used when a parent needs its children's answers first.", "dsa-trees", "post-order"],
 ["level order", "Visiting a tree row by row, from the root downwards, using a queue. Also called breadth-first order.", "dsa-trees", "level-order"],
 ["lowest common ancestor", "The deepest node that has both of two given nodes in its subtree (a node counts as its own descendant).", "dsa-trees", "LCA"],
 ["skewed tree", "A tree where every node has only one child, so it's really a linked list. Its height is n, which makes BST operations O(n).", "dsa-trees", "skewed", "degenerate tree"],
 ["tree diameter", "The longest path between any two nodes in a tree, usually counted in edges. It need not pass through the root.", "dsa-trees", "diameter of a tree"],
 ["recursion limit", "The maximum call depth Python allows, about 1000 by default. Deep recursion past it raises RecursionError.", "dsa-trees"],
 ["trie", "A tree where each edge is one character and each path from the root spells a prefix, so words with the same start share nodes. Also called a prefix tree.", "dsa-tries", "tries", "prefix tree", "prefix trees"],
 ["radix trie", "A trie that merges chains of single-child nodes into one edge holding a whole string, which saves memory. Also called a compressed trie.", "dsa-tries", "compressed trie", "radix tree", "radix trees"],
 ["end flag", "A marker on a trie node saying a stored word finishes exactly there. It separates a real word from a mere prefix of other words.", "dsa-tries", "end marker", "is_end"],
 ["longest prefix match", "Picking the stored entry that matches the longest leading part of the input. IP routers use it to choose a route.", "dsa-tries", "longest-prefix match"],
 ["binary trie", "A trie where each edge is a single bit (0 or 1), used for IP address prefixes and problems like maximum XOR of two numbers.", "dsa-tries", "bitwise trie"],
 ["top-k per node", "Storing the best few completions on every trie node so a prefix query reads them directly in O(L) instead of searching the subtree.", "dsa-tries", "top-k list"],
 ["two pointers", "A technique that walks two indexes through the data by a rule, replacing a nested loop with one pass.", "dsa-two-pointers", "two-pointer", "two pointer", "two-pointer technique"],
 ["opposite-ends pointers", "Two indexes that start at both ends of sorted data and move towards each other, discarding candidates as they go.", "dsa-two-pointers", "opposite ends"],
 ["reader and writer pointers", "A same-direction pattern: a fast reader scans every item and a slow writer places the ones worth keeping at the front.", "dsa-two-pointers", "reader/writer", "reader and writer"],
 ["in-place algorithm", "One that changes the input directly using only O(1) extra memory, instead of building a new array.", "dsa-two-pointers", "in place", "in-place"],
 ["fast and slow pointers", "Two pointers moving at different speeds, such as 2 steps against 1. Finds the middle of a list or detects a cycle.", "dsa-two-pointers", "slow and fast pointers", "fast/slow pointers", "tortoise and hare"],
 ["Dutch national flag", "Dijkstra's one-pass, in-place way to partition an array into three groups, like 0s, 1s and 2s, using three pointers.", "dsa-two-pointers", "sort colours", "sort colors"],
 ["sort-merge join", "A database join that sorts both inputs on the join key and walks them together with two pointers.", "dsa-two-pointers", "merge join"],
 ["3Sum", "Find all unique triples in an array that add to zero. Sort, fix one number, then run two pointers on the rest.", "dsa-two-pointers", "three sum"],
 ["coercion", "Automatic conversion of a value from one type to another, such as a string to a number when you use the minus operator.", "equality-coercion", "type coercion", "implicit coercion", "coerce", "coerced"],
 ["strict equality", "The === operator: values are equal only if they have the same type and the same value. No conversion happens.", "equality-coercion", "===", "triple equals"],
 ["loose equality", "The == operator: converts the operands to a common type by a fixed set of rules before comparing.", "equality-coercion", "==", "abstract equality"],
 ["falsy", "A value that becomes false when converted to a boolean. There are exactly eight in JavaScript: false, 0, -0, 0n, empty string, null, undefined and NaN.", "equality-coercion", "falsy value", "falsy values"],
 ["truthy", "Any value that becomes true when converted to a boolean, which is everything except the eight falsy values. Even \"0\", [] and {} are truthy.", "equality-coercion", "truthy value", "truthy values"],
 ["ToPrimitive", "The internal step that turns an object into a primitive by calling Symbol.toPrimitive, or valueOf and toString in an order set by a hint.", "equality-coercion"],
 ["Object.is", "A comparison called same-value equality. It matches === except that NaN equals NaN and 0 differs from -0. React uses it to compare state.", "equality-coercion", "same-value equality"],
 ["nullish coalescing", "The ?? operator: returns the right side only when the left is null or undefined, so 0, empty string and false are kept.", "equality-coercion", "??", "nullish"],
 ["NaN", "The number value meaning 'not a valid number'. It is the only value not equal to itself, and typeof NaN is \"number\".", "equality-coercion", "not a number"],
 ["same-value-zero", "The equality used by Map, Set and includes: like Object.is, but 0 and -0 count as equal. NaN equals NaN.", "equality-coercion", "SameValueZero"],
 ["error boundary", "A class component that catches errors thrown while rendering its children and shows a fallback instead of letting the whole tree unmount. It does not catch errors in event handlers or async code.", "error-suspense", "error boundaries"],
 ["getDerivedStateFromError", "The static error boundary method React calls during rendering when a child throws. It must be pure and returns the state that switches the boundary to its fallback.", "error-suspense"],
 ["componentDidCatch", "The error boundary lifecycle method that runs after a child's error is caught, in the commit phase. It receives the error and component stack, so it is where you log to a reporting service.", "error-suspense"],
 ["Suspense", "A built-in React component that shows a fallback while something below it is not ready, such as lazy code or a promise read with use, then swaps the real content in.", "error-suspense", "Suspense boundary", "Suspense boundaries"],
 ["code splitting", "Shipping JavaScript as several chunks instead of one bundle, so a page downloads only the code it needs now and fetches the rest later, usually through dynamic import().", "error-suspense"],
 ["dynamic import", "The import() expression, which loads a module on demand and returns a promise of its exports. Bundlers turn each one into a separate chunk file.", "error-suspense", "import()", "dynamic imports"],
 ["fallback UI", "What an error boundary or Suspense shows in place of content that failed or is not ready yet, such as an error message with a retry button or a spinner.", "error-suspense", "fallback UIs"],
 ["React transition", "A React update marked as non-urgent through startTransition or useTransition. If it suspends, React keeps showing the old screen instead of the fallback until the new one is ready.", "error-suspense", "startTransition", "useTransition", "transitions"],
 ["ASGI", "The Python standard for async web servers and frameworks. Uvicorn is an ASGI server and FastAPI is an ASGI app.", "fa-async"],
 ["blocking the event loop", "Running code that doesn't await (a sleep, a sync request, a heavy loop) so the loop can't serve any other request until it finishes.", "fa-async", "block the loop", "blocks the loop", "blocking the loop"],
 ["run_in_threadpool", "A FastAPI helper that runs a normal blocking function in a worker thread and lets you await it, so the event loop stays free.", "fa-async"],
 ["asyncio.to_thread", "A standard-library function that runs a blocking function in a separate thread and returns something you can await.", "fa-async", "to_thread"],
 ["asyncio.gather", "Runs several awaitables at the same time and returns their results in the order you passed them.", "fa-async", "gather"],
 ["async driver", "A database or HTTP client library written with async and await, so waiting for a reply doesn't hold a thread. Examples: asyncpg, aiosqlite, httpx.", "fa-async", "async drivers", "async library", "async libraries"],
 ["fan-out", "Calling several other services at once from one request, then combining the answers.", "fa-async", "fan out"],
 ["password hashing", "Turning a password into a one-way, slow, salted fingerprint so the real password is never stored and a leaked database is hard to crack.", "fa-auth", "password hash", "password hashes", "hashed password"],
 ["salt", "Random data mixed into each password before hashing, so equal passwords give different hashes and precomputed tables are useless.", "fa-auth", "salted", "salts"],
 ["Argon2", "A deliberately slow, memory-hungry password hashing algorithm, and the current default recommendation. Argon2id is the usual variant.", "fa-auth", "Argon2id"],
 ["bcrypt", "An older but still sound slow password hash. It has a tunable cost factor and is common in existing databases.", "fa-auth"],
 ["JWT", "JSON Web Token: a signed string of three dot-separated parts (header, claims, signature) that proves who a request is from without a server lookup.", "fa-auth", "JSON Web Token", "JWTs"],
 ["bearer token", "A token that grants access to whoever holds it, sent in the header Authorization: Bearer TOKEN. Treat it like a password.", "fa-auth", "bearer tokens"],
 ["access token", "A short-lived token (minutes) sent with each API request to prove who you are.", "fa-auth", "access tokens"],
 ["refresh token", "A longer-lived token used only to get a new access token. It is checked against server-side state so it can be revoked.", "fa-auth", "refresh tokens"],
 ["refresh token rotation", "Issuing a new refresh token on every use and invalidating the old one, so a copied token is noticed when it is replayed.", "fa-auth", "token rotation", "rotating refresh tokens"],
 ["token family", "All refresh tokens descended from one login. If an old one is reused, the whole family is revoked.", "fa-auth", "token families"],
 ["OAuth2 password flow", "The simple OAuth2 grant where a client posts username and password as a form and gets back a bearer access token.", "fa-auth", "password flow"],
 ["401 Unauthorized", "HTTP status meaning the caller is not authenticated: no valid credentials were given. Contrast 403, which means authenticated but not allowed.", "fa-auth", "401"],
 ["403 Forbidden", "HTTP status meaning the server knows who you are but you lack permission for this action.", "fa-auth", "403"],
 ["path parameter", "A value taken from part of the URL path, like the 7 in /users/7. It is always required.", "fa-basics", "path parameters"],
 ["query parameter", "A value sent after the ? in a URL, like ?limit=10. In FastAPI, simple types not in the path become query parameters.", "fa-basics", "query parameters"],
 ["response model", "A Pydantic model that FastAPI uses to validate and filter what a route sends back, so extra fields like passwords never leave.", "fa-basics", "response models", "response_model"],
 ["OpenAPI", "A standard JSON description of an API's routes, inputs and outputs. FastAPI generates it from your code and uses it for the docs pages.", "fa-basics", "openapi schema"],
 ["Swagger UI", "The interactive docs page FastAPI serves at /docs, where you can read every route and try requests in the browser.", "fa-basics"],
 ["APIRouter", "A mini FastAPI app that groups related routes, then gets mounted on the main app with include_router.", "fa-basics", "include_router"],
 ["422 error", "The status FastAPI sends when a request is well-formed but fails validation. The body lists each problem with its location.", "fa-basics", "422", "validation error", "validation errors"],
 ["Starlette", "The lightweight ASGI web toolkit FastAPI is built on. It handles routing, requests, responses and middleware.", "fa-basics"],
 ["exclude_unset", "A Pydantic option that leaves out fields nobody explicitly set. It is how a PATCH handler tells missing from null.", "fa-basics"],
 ["extra forbid", "A Pydantic setting that rejects inputs with fields the model doesn't declare, turning typos into clear errors.", "fa-basics", "extra: forbid"],
 ["unit of work", "The pattern where a session collects your changes and sends them together as one transaction. SQLAlchemy's Session is one.", "fa-db"],
 ["identity map", "A session's cache that guarantees one Python object per database row, however many times you query for it.", "fa-db"],
 ["autoflush", "The session's habit of sending pending changes to the database just before each query, so the query sees them.", "fa-db"],
 ["flush", "Sending pending changes to the database inside the open transaction. Ids are generated, but nothing is permanent until commit.", "fa-db", "flushed", "flushing"],
 ["rollback", "Throwing away everything in the current transaction so the database looks as if it never happened.", "fa-db", "rolled back", "roll back", "rolls back"],
 ["expire_on_commit", "A session setting. When true, commit marks all loaded attributes stale so the next read re-queries. Usually set to False in web apps.", "fa-db"],
 ["AsyncSession", "SQLAlchemy's async version of Session. Every database call is awaited, and implicit lazy loading is not allowed.", "fa-db"],
 ["Alembic", "SQLAlchemy's migration tool: versioned scripts that change a database schema step by step, with upgrade and downgrade.", "fa-db"],
 ["migration", "A versioned script that changes the database schema (add a column, create a table) so every environment can be updated the same way.", "fa-db", "migrations", "database migration", "database migrations"],
 ["alembic upgrade head", "The Alembic command that applies every migration not yet applied, bringing the database to the latest revision.", "fa-db"],
 ["Depends", "FastAPI's marker for a dependency: Depends(f) means call f before the route and hand its result to the route.", "fa-depends"],
 ["yield dependency", "A dependency that uses yield: code before it is setup, the yielded value goes to the route, and code after it is teardown.", "fa-depends", "yield dependencies", "dependency with yield"],
 ["sub-dependency", "A dependency that itself depends on other dependencies. FastAPI resolves the whole tree for each request.", "fa-depends", "sub-dependencies"],
 ["dependency_overrides", "A dict on the FastAPI app that swaps one dependency for another. It is the standard way to fake things in tests.", "fa-depends", "dependency override", "dependency overrides"],
 ["use_cache", "A Depends option. By default a dependency runs once per request and its result is shared; use_cache=False forces a fresh call.", "fa-depends"],
 ["class dependency", "A class used with Depends. FastAPI reads its __init__ parameters like a function's and passes the new instance to the route.", "fa-depends", "class dependencies"],
 ["dependency inversion", "The design rule that high-level code should rely on an abstraction it is given, not on concrete things it builds itself.", "fa-depends"],
 ["router-level dependency", "A dependency set on an APIRouter or the whole app, so it runs for every route in it. Its return value is thrown away.", "fa-depends", "global dependency", "global dependencies"],
 ["pydantic-settings", "A package whose BaseSettings class fills a Pydantic model from environment variables or a .env file, with type checking.", "fa-deploy", "BaseSettings"],
 ["preflight request", "An OPTIONS request a browser sends before a cross-origin call, asking the server whether the real method and headers are allowed.", "fa-deploy", "preflight", "preflight requests", "CORS preflight"],
 ["CORSMiddleware", "The Starlette and FastAPI middleware that answers preflight requests and adds the CORS headers to responses.", "fa-deploy"],
 ["same-origin policy", "The browser rule that stops a page reading responses from another origin (scheme, host, port) unless that server opts in with CORS.", "fa-deploy", "origin", "cross-origin"],
 ["lifespan", "A FastAPI function with a yield: code before it runs once at startup, code after it runs once at shutdown.", "fa-deploy", "lifespan handler", "lifespan function"],
 ["liveness probe", "A health check that asks whether the process is alive at all. If it fails, the platform restarts the container.", "fa-deploy", "liveness check", "liveness"],
 ["readiness probe", "A health check that asks whether the app can serve traffic now. If it fails, the load balancer stops sending requests but doesn't restart it.", "fa-deploy", "readiness check", "readiness"],
 ["uvicorn", "The ASGI server that runs a FastAPI app. fastapi run uses it underneath, and --workers starts several copies.", "fa-deploy", "uvicorn workers"],
 ["exception handler", "A function registered for an exception type that turns it into an HTTP response, so errors share one shape.", "fa-deploy", "exception handlers"],
 ["exec form", "The JSON-array form of a Docker CMD. The app becomes the main process, so it receives stop signals and can shut down cleanly.", "fa-deploy", "exec form CMD"],
 ["BackgroundTasks", "FastAPI's built-in way to run a function after the response is sent, in the same process. No retries and nothing survives a crash.", "fa-realtime", "background task", "background tasks"],
 ["WebSocket", "A long-lived two-way connection between browser and server, started with an HTTP upgrade request. Either side can send messages at any time.", "fa-realtime", "WebSockets"],
 ["Server-Sent Events", "A one-way stream from server to browser over plain HTTP, using the text/event-stream format. The browser reconnects automatically.", "fa-realtime", "SSE", "server-sent event"],
 ["EventSource", "The browser API that opens an SSE stream, turns each event into a JavaScript event, and reconnects after a drop.", "fa-realtime"],
 ["StreamingResponse", "A response whose body is produced piece by piece from a generator, instead of being built in memory first.", "fa-realtime"],
 ["Last-Event-ID", "A header an SSE client sends when it reconnects, holding the id of the last event it received, so the server can resume from there.", "fa-realtime"],
 ["connection manager", "A small class that keeps the open WebSocket connections so the server can send a message to one or all of them.", "fa-realtime", "connection managers"],
 ["WebSocketDisconnect", "The exception raised when a client closes a WebSocket while the server is waiting to receive. Catch it to clean up.", "fa-realtime"],
 ["heartbeat", "A small periodic message (ping) sent over an idle connection to show it is alive and stop proxies from closing it.", "fa-realtime", "heartbeats", "keep-alive", "keepalive"],
 ["pub/sub", "Publish/subscribe: senders publish to a named channel and every subscriber of that channel gets the message. Used to share WebSocket messages across servers.", "fa-realtime", "pub-sub", "publish/subscribe", "publish-subscribe"],
 ["dead-letter queue", "A holding queue for jobs that failed all their retries, so someone can inspect them instead of losing them.", "fa-realtime", "dead letter queue", "dead-letter list"],
 ["TestClient", "FastAPI's (Starlette's) test client: it calls your app in-process and returns real httpx responses, with no server or network.", "fa-testing"],
 ["ASGITransport", "An httpx transport that sends requests straight into an ASGI app, so httpx.AsyncClient can test it without a server.", "fa-testing"],
 ["StaticPool", "A SQLAlchemy pool that hands out one single connection, so an in-memory SQLite database is shared by every session in a test.", "fa-testing"],
 ["rollback per test", "A test-database pattern: wrap each test in an outer transaction and roll it back afterwards, so no data survives.", "fa-testing", "rollback-per-test"],
 ["conftest.py", "A pytest file whose fixtures are available to every test in its folder and below, with no import.", "fa-testing", "conftest"],
 ["raise_server_exceptions", "A TestClient option: when True (the default) an unhandled error in a route is re-raised in the test instead of becoming a 500 response.", "fa-testing"],
 ["lifespan events", "Startup and shutdown code for an ASGI app; TestClient runs them only inside a with block.", "fa-testing", "lifespan event"],
 ["controlled input", "A form field whose value comes from React state and is updated in onChange, so React is the single source of truth for the text.", "forms", "controlled inputs", "controlled component", "controlled components"],
 ["uncontrolled input", "A form field that keeps its own value in the DOM. You give it defaultValue and read the value later with a ref or FormData.", "forms", "uncontrolled inputs", "uncontrolled component", "uncontrolled components"],
 ["defaultValue", "The initial value of an uncontrolled input. React uses it once and then leaves the text to the browser.", "forms"],
 ["FormData", "A browser object holding the name and value of every named input in a form. React 19 passes one to a form action.", "forms"],
 ["React Hook Form", "A popular form library that registers inputs as uncontrolled and tracks errors, touched and submitting state without re-rendering on every keystroke.", "forms", "RHF"],
 ["touched field", "A field the user has focused and then left (blurred). Errors are often shown only for touched fields.", "forms", "touched fields"],
 ["schema resolver", "A small adapter that lets a form library validate with a schema from Zod or Yup, so one schema describes the whole form.", "forms"],
 ["server-side validation", "Checking input again on the server, because client-side checks can be skipped and the server knows things the browser doesn't.", "forms", "validate on the server"],
 ["back-of-envelope estimate", "A rough calculation, rounded to powers of ten, used to find out whether a design is limited by request rate, storage or bandwidth.", "hld-basics", "back-of-envelope", "back of the envelope", "napkin math"],
 ["peak factor", "The multiplier (often 2 to 3) applied to average requests per second to estimate the busiest moment the system must survive.", "hld-basics"],
 ["functional requirements", "What a system does, written as features, such as 'a user can shorten a URL'.", "hld-basics", "functional requirement"],
 ["non-functional requirements", "How well a system must do its job: latency, availability, consistency, durability and scale. These shape the design more than the features do.", "hld-basics", "non-functional requirement", "NFRs"],
 ["QPS", "Queries (requests) per second. Usually estimated separately for reads and writes, as an average and a peak.", "hld-basics", "requests per second"],
 ["deep dive", "The part of a design round where you go one level deeper on the hard components, such as the data model, caching or a queue.", "hld-basics", "deep dives"],
 ["hit rate", "The share of reads answered by the cache. The database only sees the rest, so going from 90% to 99% cuts its read load tenfold.", "hld-caching", "cache hit rate"],
 ["read-through", "A caching pattern where the application asks the cache, and the cache itself loads missing values from the database.", "hld-caching", "read-through cache"],
 ["write-around", "Writing straight to the database and skipping the cache, so only later reads put the value in it. Suits data that is rarely read back.", "hld-caching"],
 ["versioned keys", "Putting the data's version in the cache key, so a change makes readers use a new key and stale entries are simply never read again.", "hld-caching", "versioned key"],
 ["request coalescing", "Letting many requests for the same missing key share one rebuild, instead of each querying the database.", "hld-caching", "single-flight"],
 ["hot key", "A single key that receives a huge share of traffic, overloading whichever node holds it.", "hld-caching", "hot keys"],
 ["content delivery network", "Servers spread around the world that keep copies of files close to users, cutting latency and load on your own servers.", "web-caching", "CDN", "CDNs"],
 ["WebSocket gateway", "A server whose job is to hold many open client connections and pass messages between them and the backend services.", "hld-chat", "gateway server", "gateway servers"],
 ["session registry", "A shared record of which gateway server each user's devices are connected to, so messages can be routed there.", "hld-chat"],
 ["fan-out on write", "Copying a new item into every recipient's inbox when it is created, so reading is cheap but writing is multiplied.", "hld-chat"],
 ["fan-out on read", "Storing a new item once and gathering it when each recipient reads, so writing is cheap but reading does more work.", "hld-chat"],
 ["sequence number", "A counter the server assigns to each message within a conversation, used to order messages and spot missing ones.", "hld-chat", "sequence numbers"],
 ["client message ID", "A random ID the sending device puts on a message, so the server can recognise a retry and not store it twice.", "hld-chat"],
 ["read receipt", "A signal that the recipient has opened a message, often stored as 'read up to' a sequence number.", "hld-chat", "read receipts"],
 ["APNs", "Apple Push Notification service: the route your server uses to send push notifications to Apple devices.", "hld-chat"],
 ["FCM", "Firebase Cloud Messaging: Google's service for sending push notifications to Android and other apps.", "hld-chat"],
 ["linearizability", "The strongest everyday consistency promise: the system behaves as if there were one copy, and once a write returns, every later read sees it.", "hld-consistency", "linearizable", "strong consistency"],
 ["eventual consistency", "A promise that replicas will converge if writes stop, with no guarantee about when. Reads in the meantime can be stale.", "hld-consistency", "eventually consistent"],
 ["monotonic reads", "A guarantee that once you have seen some version of the data, later reads never show you an older one.", "hld-consistency"],
 ["CAP theorem", "When a network partition splits a replicated system, it must give up either consistency or availability until the split heals.", "hld-consistency", "CAP"],
 ["PACELC", "An extension of CAP: in a partition choose availability or consistency, else choose between latency and consistency.", "hld-consistency"],
 ["two-phase commit", "A protocol that makes several databases commit together: all first promise they can, then all are told to commit. A dead coordinator leaves them blocked.", "hld-consistency", "2PC"],
 ["compensating action", "A new operation that undoes the effect of an earlier committed step in a saga, such as a refund after a charge.", "hld-consistency", "compensating actions", "compensation"],
 ["saga pattern", "A long business transaction split into local transactions in different services, with compensating actions if a later step fails.", "hld-consistency", "sagas"],
 ["outbox pattern", "Writing an event to a table in the same transaction as the data change, then having a relay publish it, so events are never lost.", "hld-consistency", "transactional outbox"],
 ["dual write", "Updating two systems, such as a database and a broker, as two separate steps. A crash between them leaves them disagreeing.", "hld-consistency", "dual write problem"],
 ["quorum", "In a replicated store, the minimum number of replicas that must answer a read or write. With R + W > N, every read overlaps the latest write.", "hld-data", "quorums"],
 ["leaderless replication", "A replication style with no single leader: clients send writes to several replicas and read from several, using quorums to decide what counts as done.", "hld-data", "Dynamo-style"],
 ["multi-leader replication", "Replication where several nodes, often one per region, accept writes and copy each other's changes. It needs a rule for resolving conflicting edits.", "hld-data", "multi-leader"],
 ["last write wins", "A conflict rule that keeps the write with the newest timestamp and discards the other. Simple, but it silently loses data and trusts clocks.", "hld-data", "LWW"],
 ["read repair", "When a read notices some replicas hold an older value, it writes the newest value back to them, so replicas heal as they are read.", "hld-data"],
 ["consistent hashing", "Placing nodes and keys on a circle and giving each key to the next node clockwise. Adding or removing a node moves only about 1/N of the keys.", "hld-data", "hash ring"],
 ["virtual nodes", "Many points on a consistent-hashing ring owned by one physical node, which smooths out the load and lets a big machine take a bigger share.", "hld-data", "vnodes", "virtual node"],
 ["local secondary index", "A secondary index where each shard indexes only its own rows. Writes are simple, but a query on that column must ask every shard.", "hld-data", "local index", "document-partitioned index"],
 ["global secondary index", "One index over all shards, itself split by the indexed value. Lookups are cheap, but writes touch a second machine and the index can lag.", "hld-data", "global index", "term-partitioned index"],
 ["object storage", "A service such as S3 that stores whole files under a key, cheaply and very durably, and serves them over HTTP. Objects are replaced, not edited in place.", "hld-data", "blob storage", "S3"],
 ["pre-signed URL", "A time-limited URL signed by your server that lets a client upload or download one object in the bucket directly, without your own credentials.", "hld-data", "presigned URL", "pre-signed URLs"],
 ["multipart upload", "Uploading a large file as separate parts that can go in parallel and be retried one by one, then stitched together by the object store.", "hld-data"],
 ["message broker", "A service that sits between producers and consumers, holding messages until they are processed. RabbitMQ, SQS and Kafka are examples.", "hld-queues", "message queue", "message queues"],
 ["append-only log", "A file or sequence that is only ever added to at the end. Readers go through it in order and remember their position.", "hld-queues"],
 ["topic partition", "One of the independent logs a Kafka topic is split into. Messages are ordered inside a partition but not across partitions.", "hld-queues", "partitions per topic"],
 ["committed offset", "The position a consumer group has recorded as done in a partition. After a restart or rebalance, reading resumes from there.", "hld-queues", "offset commit", "offset commits"],
 ["consumer lag", "How far a consumer group is behind: the newest offset minus its committed offset. Growing lag means consumers can't keep up.", "hld-queues"],
 ["group rebalance", "Reassigning a topic's partitions among the members of a consumer group when one joins, leaves or crashes.", "hld-queues", "rebalancing", "rebalances"],
 ["at-least-once", "A delivery guarantee where no message is lost but some may be delivered more than once, so processing must tolerate repeats.", "hld-queues", "at-least-once delivery"],
 ["at-most-once", "A delivery guarantee where a message is never delivered twice but may be lost, for example by recording it as done before doing the work.", "hld-queues"],
 ["idempotent consumer", "A consumer built so that processing the same message again has no extra effect, usually by recording processed message ids.", "hld-queues", "idempotent consumers"],
 ["poison message", "A message that fails every time it is processed. Retried forever in place, it blocks everything behind it.", "hld-queues", "poison messages"],
 ["back-pressure", "A way for a slow consumer to push slowness back to producers, such as a bounded queue that makes them wait, so work doesn't pile up forever.", "hld-queues", "backpressure"],
 ["KRaft", "Kafka's built-in Raft-based system for storing cluster metadata. It replaced ZooKeeper, which Kafka 4.0 removed entirely.", "hld-queues"],
 ["leaky bucket", "A rate limiter where requests fill a bucket that drains at a fixed rate, so output is smooth. A full bucket drops or delays new requests.", "hld-rate-limit", "leaky buckets"],
 ["fixed window counter", "One counter per time slot that resets when the slot ends. Cheap, but it can let through twice the limit across a slot boundary.", "hld-rate-limit"],
 ["sliding window counter", "A rate limiter that keeps two counters, the previous and current slot, and weights the old one by overlap to estimate the rolling count.", "hld-rate-limit"],
 ["boundary burst", "The fixed-window flaw where a burst at the end of one window plus a burst at the start of the next lets through up to twice the limit.", "hld-rate-limit"],
 ["429 Too Many Requests", "The HTTP status a server returns when a client has hit a rate limit, usually with a Retry-After header saying when to try again.", "hld-rate-limit", "429"],
 ["Retry-After", "An HTTP header telling a client how many seconds to wait, or at what date, before sending the request again.", "hld-rate-limit"],
 ["fail open", "When a safety component such as a limiter breaks, let traffic through anyway. The service stays up but is unprotected.", "hld-rate-limit", "fails open"],
 ["fail closed", "When a safety component breaks, reject traffic. The backend stays protected, but the failure becomes an outage.", "hld-rate-limit", "fails closed"],
 ["vertical scaling", "Handling more load by moving to a bigger machine with more CPU, RAM or faster disks. Simple, but it has a ceiling and leaves one point of failure.", "hld-scaling", "scale up", "scaling up"],
 ["horizontal scaling", "Handling more load by adding more machines behind a load balancer. It scales further and tolerates failures, but the app must be stateless.", "hld-scaling", "scale out", "scaling out"],
 ["stateless service", "A service that keeps nothing about a user between requests in its own memory or disk, so any instance can serve any request.", "hld-scaling", "stateless", "stateless services"],
 ["sticky sessions", "A load balancer setting that sends one user to the same server every time, so that server's in-memory session keeps working. A workaround, not a design.", "hld-scaling", "session affinity", "sticky session"],
 ["least connections", "A load balancing algorithm that sends each request to the server with the fewest requests in progress. It copes better than round robin when requests vary in cost.", "hld-scaling", "least outstanding requests"],
 ["connection draining", "Letting a server finish its in-flight requests while the load balancer sends it no new ones, so deploys and scale-in don't cut requests off.", "hld-scaling"],
 ["target tracking", "An autoscaling policy where you pick a metric and a target, such as 60% CPU, and the scaler adds or removes instances to keep the metric near it.", "hld-scaling"],
 ["Little's law", "Requests in flight equal the arrival rate times the time each takes. At 800 requests a second and 120 ms each, about 96 are in flight.", "hld-scaling"],
 ["jitter", "Randomness added to retry delays so many clients that failed together don't all retry at the same moment.", "hld-scaling"],
 ["load shedding", "Deliberately rejecting some requests early, with a 429 or 503, so the requests you accept stay fast during overload.", "hld-scaling", "shed load", "shedding"],
 ["cascading failure", "A failure that spreads: one slow or broken component makes its callers slow, which exhausts their workers and breaks their callers in turn.", "hld-scaling", "cascading failures"],
 ["single point of failure", "A component whose failure takes the whole system down, such as one database or one load balancer.", "hld-scaling", "SPOF", "single points of failure"],
 ["availability zone", "A separate data centre location within a cloud region, with its own power and network. Spreading instances across zones survives losing one.", "hld-scaling", "availability zones"],
 ["base62", "Writing a number with 62 symbols (0-9, a-z, A-Z), giving short codes that are safe to put in a URL.", "hld-url-shortener"],
 ["Snowflake ID", "A 64-bit ID built from a timestamp, a machine number and a sequence, so many machines can create unique, roughly time-ordered IDs alone.", "hld-url-shortener", "Snowflake IDs"],
 ["key generation service", "A component that hands out unused IDs or codes in batches, so app servers don't have to check for collisions.", "hld-url-shortener"],
 ["read-heavy", "A workload with far more reads than writes, which makes caching and read replicas pay off.", "hld-url-shortener"],
 ["301 Moved Permanently", "A redirect saying the move is permanent. Browsers may cache it and stop asking the original server.", "hld-url-shortener", "301"],
 ["302 Found", "A temporary redirect. It isn't cached unless headers allow it, so each visit comes back to the original server.", "hld-url-shortener", "302"],
 ["birthday problem", "Random values start colliding far sooner than intuition suggests, roughly around the square root of the number of possible values.", "hld-url-shortener"],
 ["reconciliation", "React's process of comparing the new element tree with the previous one to decide which components to keep, update, mount or unmount.", "keys-reconciliation", "reconcile", "reconciler"],
 ["key prop", "A special prop that gives an element a stable identity among its siblings, so React can match old and new list items. It isn't passed to the component.", "keys-reconciliation", "React key", "React keys"],
 ["index key", "Using the array index as a list key. It identifies a slot rather than an item, so state follows the position when the list changes.", "keys-reconciliation", "index keys", "index as a key"],
 ["remount", "Destroying a component instance and creating a new one, which resets its state. It happens when type or key at that spot changes.", "keys-reconciliation", "remounts", "remounted", "remounting"],
 ["unmount", "Removing a component from the tree. Its state is discarded and its effect cleanups run.", "keys-reconciliation", "unmounts", "unmounted", "unmounting"],
 ["component identity", "What makes React treat two renders as the same component instance: same type at the same position, with the same key.", "keys-reconciliation", "instance identity"],
 ["diffing heuristic", "React's shortcut for comparing trees in linear time: different types mean different trees, and keys mark which list children are stable.", "keys-reconciliation", "diffing algorithm"],
 ["thread-safe", "Code that behaves correctly no matter how threads are interleaved, usually because shared data is protected or never changed.", "lld-concurrency", "thread safety", "thread-safety"],
 ["re-entrant lock", "A lock that the thread already holding it can take again. In Python, threading.RLock.", "lld-concurrency"],
 ["double-checked locking", "Check without the lock, then take the lock and check again, so only the first creation pays for locking.", "lld-concurrency"],
 ["condition variable", "A lock plus a waiting room: threads sleep until another thread signals that something may have changed.", "lld-concurrency", "condition variables"],
 ["elevator algorithm", "Sweep in one direction, serving requests on the way, then reverse. Also used to schedule disk head movement.", "lld-elevator"],
 ["LOOK algorithm", "The version of the elevator algorithm that reverses at the last pending request instead of travelling to the end of the range.", "lld-elevator"],
 ["hall call", "A lift request made from outside the car, by pressing the up or down button on a floor.", "lld-elevator", "hall calls"],
 ["dispatch strategy", "The rule a controller uses to decide which worker or elevator should take a new request.", "lld-elevator", "dispatch strategies"],
 ["tick-based simulation", "A model where time only advances when a step function is called, and each call does one small unit of work. Easy to test and trace.", "lld-elevator", "step-based simulation"],
 ["orchestrator", "The class that runs the main flow in an LLD design and calls the other classes, which only do their own small job.", "lld-framework", "orchestrators"],
 ["out-of-scope list", "A short list of things you agree not to build in an LLD round, so nobody expects them later.", "lld-framework", "out of scope"],
 ["testable requirement", "A requirement sentence concrete enough that you could write a test for it that clearly passes or fails.", "lld-framework", "testable requirements", "testable sentence", "testable sentences"],
 ["noun test", "Checking each noun in the requirements: changing data or a decision means class, plain value means field, fixed options mean enum, duplicate means merge.", "lld-framework"],
 ["has-a relationship", "One object holds another as a part, like a shortener holding a store. This is composition, as opposed to inheritance (is-a).", "lld-framework", "has-a", "is-a"],
 ["fake generator", "A stand-in object that returns scripted values, so a rare path like a random collision can be tested on purpose.", "lld-framework", "fake generators"],
 ["retry cap", "A fixed maximum number of retries, so a loop that keeps failing eventually stops with an error instead of running forever.", "lld-framework"],
 ["eviction policy", "The rule a cache uses to decide which entry to throw out when it is full, such as least recently used.", "lld-lru", "eviction policies", "eviction"],
 ["least recently used", "An eviction rule that drops the entry whose last access is the oldest. Shortened to LRU.", "lld-lru", "LRU"],
 ["least frequently used", "An eviction rule that drops the entry accessed the fewest times. Shortened to LFU.", "lld-lru", "LFU"],
 ["cache stampede", "Many requests miss on the same key at once and all recompute or refetch it, overloading the source.", "lld-lru", "thundering herd"],
 ["time to live", "How long a cache entry is allowed to live before it counts as expired. Shortened to TTL.", "lld-lru", "TTL"],
 ["approximated LRU", "Redis's way of evicting: sample a few random keys and drop the least recently used of those, instead of tracking exact order.", "lld-lru", "approximate LRU"],
 ["fake clock", "A test stand-in for the system clock whose time only moves when the test says so, which makes time-based code instant and repeatable to test.", "lld-rate-limiter", "fake clocks", "injectable clock"],
 ["monotonic clock", "A clock that only moves forward and is unaffected by system time changes. In Python, time.monotonic(). Right for measuring elapsed time.", "lld-rate-limiter", "time.monotonic"],
 ["burst allowance", "In a token bucket, the number of requests a caller can send at once after being idle, equal to the bucket's capacity.", "lld-rate-limiter"],
 ["SOLID", "Five object-oriented design principles: single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion.", "lld-solid"],
 ["single responsibility", "A class should have only one reason to change, so edits for one concern don't ripple into another.", "lld-solid", "single responsibility principle"],
 ["Liskov substitution", "Code written for a parent class must keep working when given any subclass, so a subclass must not break the parent's promises.", "lld-solid", "Liskov substitution principle"],
 ["interface segregation", "Prefer several small interfaces to one big one, so a class never has to implement methods it can't support.", "lld-solid", "interface segregation principle"],
 ["composition over inheritance", "Build behaviour by holding other objects (has-a) instead of extending a class tree (is-a), which keeps combinations flexible.", "lld-solid"],
 ["strategy pattern", "Put each interchangeable algorithm behind one method and let the caller pick which one to use, instead of an if/elif chain.", "lld-solid"],
 ["state pattern", "Give each mode of an object its own class, so behaviour changes by swapping the current state object instead of checking flags.", "lld-solid"],
 ["decorator pattern", "Wrap an object in another object with the same interface to add behaviour. Not the same thing as a Python @decorator on a function.", "lld-solid"],
 ["structural typing", "A type fits if it has the right methods, whatever it inherits from. In Python this is typing.Protocol and duck typing.", "lld-solid", "duck typing"],
 ["state machine", "A model with a fixed set of states and events, plus rules for which event moves you from which state to which. It is always in exactly one state.", "lld-state-machine", "state machines", "finite state machine"],
 ["transition table", "A table (often a dict) mapping each (state, event) pair to the next state. Any pair missing from it is an invalid transition.", "lld-state-machine", "transition tables"],
 ["invalid transition", "An event that isn't allowed in the current state, such as selecting a product with no money inserted. Good designs raise a clear error and change nothing.", "lld-state-machine", "invalid transitions"],
 ["context object", "In the state pattern, the object that holds the data and the current state, and forwards each call to that state.", "lld-state-machine"],
 ["referential equality", "Two values count as equal only if they are the very same object in memory. Two separate objects with identical contents are not referentially equal.", "memoization", "reference equality", "reference stability"],
 ["shallow comparison", "Comparing two objects by checking each top-level value with Object.is, without looking inside nested objects. It is how React.memo compares props.", "memoization", "shallowly equal"],
 ["React.memo", "A wrapper that makes React skip re-rendering a component when its props are shallowly equal to the previous render's props.", "memoization", "memo()"],
 ["useMemo", "A hook that caches a calculated value between renders and recalculates only when a value in its dependency array changes.", "memoization"],
 ["useCallback", "A hook that returns the same function between renders until a dependency changes. Equivalent to useMemo returning a function.", "memoization"],
 ["stable reference", "An object, array or function that is the same one across renders, so memo and dependency checks see no change.", "memoization", "stable references"],
 ["arePropsEqual", "The optional second argument to memo: your own function that decides whether old and new props are equal enough to skip a re-render.", "memoization"],
 ["one-entry cache", "A cache that only remembers the latest inputs and result. React's useMemo works this way, unlike functools.cache, which keeps every result.", "memoization"],
 ["continuous integration", "Merging small changes often, with an automated build and tests checking each one.", "ops-cicd"],
 ["continuous delivery", "Keeping the main branch always releasable; going to production is a manual decision.", "ops-cicd"],
 ["continuous deployment", "Every change that passes the pipeline goes to production automatically.", "ops-cicd"],
 ["CI runner", "The machine that executes a pipeline job. Hosted ones start clean each time.", "ops-cicd", "CI runners"],
 ["build artifact", "A file produced by a pipeline, such as a compiled bundle or test report, saved for later jobs or download.", "ops-cicd", "build artifacts"],
 ["branch protection", "Repository rules that stop changes reaching a branch without review and passing checks.", "ops-cicd"],
 ["preview deployment", "A temporary live copy of one branch or pull request on its own URL.", "ops-cicd", "preview deployments"],
 ["expand and contract", "Changing a schema in safe stages: add the new shape, move code and data over, remove the old shape later.", "ops-cicd"],
 ["canary release", "Sending a small share of traffic to a new version first, and widening only if it stays healthy.", "ops-cicd"],
 ["security group", "A cloud firewall attached to a resource. It lists what may connect; replies are allowed automatically.", "ops-cloud", "security groups"],
 ["private subnet", "A part of a cloud network with no direct route to or from the internet.", "ops-cloud", "private subnets"],
 ["NAT gateway", "Lets machines in a private subnet make outgoing connections without accepting incoming ones.", "ops-cloud", "NAT gateways"],
 ["least privilege", "Giving each identity only the permissions it needs, and nothing more.", "ops-cloud"],
 ["IAM role", "A cloud identity that a service or person assumes to get temporary credentials.", "ops-cloud", "IAM roles"],
 ["CloudFront", "AWS's content delivery network: it serves cached copies from locations near users.", "ops-cloud"],
 ["Fargate", "The AWS option for running containers without managing the servers underneath.", "ops-cloud"],
 ["Dockerfile", "A text file of instructions that Docker follows to build an image.", "ops-docker", "Dockerfiles"],
 ["container image", "A read-only package of an app and everything it needs to run, stored as layers.", "ops-docker", "container images", "Docker image", "Docker images"],
 ["multi-stage build", "A Dockerfile with several FROM stages, so build tools stay behind and only the results are copied into the final image.", "ops-docker", "multi-stage builds"],
 ["build context", "The folder sent to the Docker builder. COPY can only take files from here.", "ops-docker"],
 ["named volume", "Storage managed by Docker that lives on after a container is removed.", "ops-docker", "named volumes"],
 ["bind mount", "A folder or file from your machine made visible inside a container.", "ops-docker", "bind mounts"],
 ["Docker Compose", "A tool that starts several containers, with their network and volumes, from one YAML file.", "ops-docker"],
 ["cgroups", "A Linux kernel feature that limits how much CPU and memory a group of processes can use.", "ops-docker", "cgroup"],
 ["Linux namespaces", "A kernel feature that gives a process its own view of things like process ids, files and network.", "ops-docker"],
 ["staging area", "Git's holding spot for the next commit. git add copies changes into it; git commit records exactly what is there.", "ops-git"],
 ["detached HEAD", "HEAD points at a commit instead of a branch. New commits there have no branch keeping them.", "ops-git"],
 ["fast-forward", "A merge that only slides the branch pointer forward, because there is nothing to combine.", "ops-git", "fast-forwards"],
 ["merge commit", "A commit with two or more parents that joins separate lines of history.", "ops-git", "merge commits"],
 ["interactive rebase", "git rebase -i: an editable list of commits you can reorder, reword, squash or drop.", "ops-git"],
 ["reflog", "A local log of where HEAD and branches have pointed, used to recover commits that seem lost.", "ops-git"],
 ["cherry-pick", "Copy the change from one commit onto the current branch as a new commit.", "ops-git", "cherry-picks"],
 ["force-with-lease", "A safer force push that refuses if the remote branch has moved since you last saw it.", "ops-git", "--force-with-lease"],
 ["stdin", "Standard input: the stream a program reads from, the keyboard by default or the output of a pipe.", "ops-linux", "standard input"],
 ["stderr", "Standard error: a separate output stream for errors and diagnostics, so they don't mix with real output.", "ops-linux", "standard error"],
 ["stdout", "Standard output: the stream a program writes its normal results to.", "ops-linux", "standard output"],
 ["exit code", "A number a process returns when it ends. 0 means success; anything else means some kind of failure.", "ops-linux", "exit codes", "exit status"],
 ["SIGTERM", "The signal that politely asks a process to stop. The process can catch it and clean up first.", "ops-linux"],
 ["SIGKILL", "The signal that stops a process immediately. It can't be caught or ignored, so no cleanup happens.", "ops-linux"],
 ["umask", "A mask of permission bits that are removed from newly created files and folders.", "ops-linux"],
 ["shell redirection", "Pointing a command's input or output at a file or another stream, with >, >>, < or 2>&1.", "ops-linux", "redirection"],
 ["OOM killer", "The part of the Linux kernel that kills a process when memory runs out.", "ops-linux", "out-of-memory killer"],
 ["observability", "Being able to work out what is happening inside a running system from the logs, metrics and traces it emits.", "ops-observability"],
 ["structured log", "A log written as fields, usually one JSON object per event, so it can be filtered and searched.", "ops-observability", "structured logs", "structured logging"],
 ["request id", "A unique id attached to one request and written on all its log lines, so they can be found together.", "ops-observability", "request ids"],
 ["error budget", "The amount of failure an SLO allows. At 99.9% success, it is the remaining 0.1%.", "ops-observability", "error budgets"],
 ["SLO", "Service level objective: the target for a reliability measurement, such as 99.9% of requests succeeding.", "ops-observability", "SLOs"],
 ["SLI", "Service level indicator: a measured number describing how well a service is doing.", "ops-observability", "SLIs"],
 ["burn rate", "How fast an error budget is being spent compared with the rate that would use it exactly over the SLO period.", "ops-observability"],
 ["p99", "The value that 99% of measurements are at or below. It shows the slow tail that an average hides.", "ops-observability", "p95"],
 ["OpenTelemetry", "An open, vendor-neutral standard and set of libraries for producing traces, metrics and logs.", "ops-observability"],
 ["distributed tracing", "Following one request across services as a tree of timed steps that share a trace id.", "ops-observability"],
 ["Core Web Vitals", "Google's measures of real user experience: loading (LCP), responsiveness (INP) and layout stability (CLS).", "ops-observability"],
 ["LCP", "Largest Contentful Paint: how long until the biggest visible element, such as a hero image or headline, is shown. Good is 2.5 seconds or less.", "performance", "Largest Contentful Paint"],
 ["INP", "Interaction to Next Paint: how long it takes from a click, tap or key press until the browser paints the next frame. Good is 200 ms or less. It replaced FID in 2024.", "performance", "Interaction to Next Paint"],
 ["CLS", "Cumulative Layout Shift: a score for how much visible content jumps around unexpectedly while the page loads. Good is 0.1 or less.", "performance", "Cumulative Layout Shift"],
 ["wasted render", "A re-render that produces exactly the same output as before. It only matters when the render itself is expensive.", "performance", "wasted renders", "unnecessary re-render", "unnecessary re-renders"],
 ["React Profiler", "The tool, in React DevTools or as a component, that records which components rendered, how long each took, and why. Use it before optimising.", "performance", "Profiler tab"],
 ["windowing", "Rendering only the list rows that are in or near the visible area, inside a container sized for the whole list, so a huge list needs only a handful of DOM nodes.", "performance", "list virtualisation", "virtualization"],
 ["overscan", "Extra rows rendered just outside the visible area of a windowed list, so fast scrolling doesn't show blank gaps.", "performance"],
 ["React Compiler", "A build-time tool, stable since version 1.0, that automatically memoises components and hooks so you rarely need to write useMemo, useCallback or memo by hand.", "performance", "babel-plugin-react-compiler"],
 ["bundle analyser", "A tool that draws a treemap of what is inside your JavaScript bundles, showing which libraries and modules take the most space. Examples: webpack-bundle-analyzer, rollup-plugin-visualizer.", "performance", "bundle analyzer", "bundle analysers"],
 ["long task", "A piece of JavaScript that blocks the browser's main thread for more than 50 ms, so clicks and typing can't be handled until it finishes. A main cause of poor INP.", "performance", "long tasks"],
 ["unhandled rejection", "A promise that rejected with no handler attached. Node crashes on it by default, and browsers log an error and fire an unhandledrejection event.", "promises-async", "unhandled rejections", "unhandledrejection"],
 ["settled", "A promise that is no longer pending: it is either fulfilled with a value or rejected with a reason, and it never changes again.", "promises-async"],
 ["fulfilled", "A promise state meaning the operation finished successfully and the promise holds a value.", "promises-async"],
 ["thenable", "Any object with a .then method. Promises adopt thenables, which is why returning one from a .then handler makes the chain wait for it.", "promises-async", "thenables"],
 ["executor", "The function you pass to new Promise. It runs immediately and synchronously and receives resolve and reject.", "promises-async", "executor function"],
 ["promisify", "Wrapping a callback-style function (error first, result second) so it returns a promise instead.", "promises-async", "promisified"],
 ["fail fast", "Rejecting as soon as the first input fails, without waiting for the rest. Promise.all works this way.", "promises-async", "fails fast"],
 ["promise chaining", "Calling .then on the promise returned by a previous .then, so each step receives the result of the one before.", "promises-async", "promise chain", "promise chains"],
 ["AggregateError", "The error Promise.any rejects with when every input rejects. Its errors property holds all the individual reasons.", "promises-async"],
 ["floating promise", "A promise that is created but never awaited, returned or given a catch, so its failure goes unnoticed.", "promises-async", "floating promises"],
 ["prototype chain", "The linked list of objects JavaScript searches, one after another, when a property isn't on the object itself.", "prototypes", "prototype chains"],
 ["own property", "A property stored on the object itself, not found through its prototype.", "prototypes", "own properties"],
 ["delegation", "Handing a lookup or a job to another object instead of copying its code.", "prototypes", "delegates"],
 ["constructor function", "An ordinary function meant to be called with new to set up an object.", "prototypes", "constructor functions"],
 ["non-enumerable", "A property that loops and Object.keys skip, although it can still be read directly.", "prototypes"],
 ["prototype pollution", "An attack that writes onto Object.prototype, so every ordinary object appears to gain that property.", "prototypes"],
 ["null-prototype object", "An object made with Object.create(null). It inherits nothing, not even toString.", "prototypes", "null-prototype objects"],
 ["dunder method", "A special method with double underscores, like __len__ or __eq__, that Python calls for you to support built-in syntax.", "py-classes", "dunder methods", "dunder", "special method", "magic method"],
 ["bound method", "A method looked up on an instance. It carries that instance with it, so calling it needs no explicit self.", "py-classes", "bound methods"],
 ["class attribute", "A variable defined in the class body. All instances share it unless one writes its own value on top.", "py-classes", "class attributes"],
 ["instance attribute", "A variable stored on one object, usually set through self in __init__. Each instance has its own.", "py-classes", "instance attributes"],
 ["method resolution order", "The linear list of classes Python searches for an attribute, worked out by the C3 rule. See it in Class.__mro__.", "py-classes", "MRO"],
 ["C3 linearisation", "The rule that builds the MRO: children before parents, and the order of base classes is kept.", "py-classes", "C3", "C3 linearization"],
 ["super()", "Gives access to the next class after the current one in the MRO, not simply the parent.", "py-classes"],
 ["classmethod", "A method that receives the class instead of an instance. Often used as an alternative constructor.", "py-classes", "classmethods"],
 ["staticmethod", "A function placed inside a class that receives neither the instance nor the class.", "py-classes", "staticmethods"],
 ["property decorator", "@property turns a method into an attribute-style read, with an optional setter for validation.", "py-classes", "@property"],
 ["default_factory", "A dataclass field option that calls a function for each new instance, so mutable defaults aren't shared.", "py-classes"],
 ["frozen dataclass", "A dataclass made with frozen=True: fields can't be reassigned and the object is hashable.", "py-classes", "frozen dataclasses"],
 ["__slots__", "A class setting that fixes the allowed attributes and drops the per-instance __dict__, saving memory.", "py-classes"],
 ["total_ordering", "A functools decorator that fills in all comparison methods from __eq__ and one of __lt__, __le__, __gt__, __ge__.", "py-classes"],
 ["switch interval", "How often CPython asks the running thread to give up the GIL so another thread can run. The default is 5 milliseconds.", "py-concurrency"],
 ["critical section", "A piece of code that only one thread may run at a time, usually protected by a lock, because it reads and changes shared data.", "py-concurrency", "critical sections"],
 ["check-then-act", "A race where you check a condition and then act on it, but another thread changes things in between, so the check is stale. Double booking is the classic case.", "py-concurrency", "check-then-act race"],
 ["reentrant lock", "A lock (threading.RLock) that the thread already holding it can acquire again without blocking. A plain Lock would deadlock on itself.", "py-concurrency", "RLock"],
 ["ThreadPoolExecutor", "A concurrent.futures class that runs submitted functions on a fixed pool of reusable threads. Good for I/O-bound work with blocking libraries.", "py-concurrency"],
 ["ProcessPoolExecutor", "A concurrent.futures class that runs functions in separate worker processes, each with its own GIL. Used for CPU-bound work.", "py-concurrency"],
 ["pickling", "Turning a Python object into bytes (the pickle module). Process pools pickle arguments and results to move them between processes.", "py-concurrency", "pickle", "pickled", "picklable"],
 ["sentinel value", "A special marker, like None, put on a queue to tell a consumer that no more work is coming so it can stop.", "py-concurrency", "sentinel"],
 ["producer/consumer", "A pattern where some threads or services produce work and put it on a queue, and others take it off and process it, so the two sides run at their own speed.", "py-concurrency", "producer consumer", "producers and consumers"],
 ["spawn", "A process start method that launches a fresh interpreter and re-imports your main module. Default on Windows and macOS; on Linux the default is forkserver from Python 3.14.", "py-concurrency"],
 ["context manager", "An object with __enter__ and __exit__ that a with block uses to run setup before and cleanup after the block.", "py-context-managers", "context managers"],
 ["with statement", "Python syntax that runs a context manager's setup, your block, then its cleanup, even if the block raises or returns.", "py-context-managers", "with block", "with blocks"],
 ["__enter__", "The context manager method run when a with block starts. Its return value becomes the as variable.", "py-context-managers"],
 ["__exit__", "The context manager method run when a with block ends. It gets the exception details, and a truthy return suppresses the error.", "py-context-managers"],
 ["contextmanager decorator", "@contextlib.contextmanager turns a generator with one yield into a context manager. Code before yield is setup, after is cleanup.", "py-context-managers", "@contextmanager", "contextlib.contextmanager"],
 ["ExitStack", "A contextlib tool that holds a runtime-chosen number of context managers and cleanup callbacks, and unwinds them in reverse order.", "py-context-managers"],
 ["exception suppression", "Returning a truthy value from __exit__ so the exception raised in the with block is swallowed and execution continues.", "py-context-managers", "suppress an exception"],
 ["async context manager", "A context manager used with async with. It has __aenter__ and __aexit__, so setup and cleanup can await.", "py-context-managers", "async with", "asynccontextmanager"],
 ["nullcontext", "A contextlib do-nothing context manager, used when a with block's resource is optional.", "py-context-managers"],
 ["traceback", "The report Python prints when an exception is not caught: the chain of function calls that led to the error, with the error message last.", "py-errors", "tracebacks", "stack trace", "stack traces"],
 ["exception hierarchy", "The family tree of exception classes. Catching a parent class such as LookupError also catches its children, like KeyError.", "py-errors"],
 ["bare except", "An except clause with no exception type. It catches everything, including Ctrl+C and sys.exit(), so it is almost always a mistake.", "py-errors", "bare excepts"],
 ["exception chaining", "Linking one exception to the one that caused it, using raise ... from e or automatically, so the original error is not lost.", "py-errors", "raise from", "__cause__", "__context__"],
 ["ExceptionGroup", "An exception that holds several other exceptions at once. Added in Python 3.11 and handled with except*.", "py-errors", "ExceptionGroups", "except*"],
 ["EAFP", "'Easier to ask forgiveness than permission': try the operation and handle the failure instead of checking first. The usual Python style.", "py-errors"],
 ["LBYL", "'Look before you leap': check that an operation will work before doing it. Can go stale if things change between the check and the action.", "py-errors"],
 ["custom exception", "Your own exception class, usually a subclass of Exception, so callers can catch your errors by meaning and read extra fields from them.", "py-errors", "custom exceptions"],
 ["iterable", "Any object you can loop over. It has __iter__, which returns a fresh iterator each time.", "py-iterators", "iterables"],
 ["iterator", "An object that hands out one item per next() call and raises StopIteration when finished. It remembers its position and is one-shot.", "py-iterators", "iterators"],
 ["iteration protocol", "The two-method contract behind for loops: iter() gets an iterator, next() gets items until StopIteration is raised.", "py-iterators"],
 ["StopIteration", "The exception an iterator raises to say there are no more items. A for loop catches it silently.", "py-iterators"],
 ["generator function", "A function containing yield. Calling it runs nothing yet and returns a generator object.", "py-iterators", "generator functions"],
 ["generator object", "The iterator a generator function returns. It keeps the function's locals and position between next() calls.", "py-iterators", "generator objects"],
 ["generator expression", "A one-line lazy version of a list comprehension, written with round brackets: (x * x for x in nums).", "py-iterators", "generator expressions", "genexp"],
 ["yield from", "Hands control to another iterable or generator and passes its values straight through to the caller.", "py-iterators"],
 ["lazy evaluation", "Computing a value only when someone asks for it, instead of building everything up front.", "py-iterators"],
 ["lazy pipeline", "Generators chained so each stage pulls one item from the previous one. Nothing is stored between stages.", "py-iterators", "lazy pipelines"],
 ["one-shot iterator", "An iterator that is empty once consumed. Looping over it a second time gives nothing and raises no error.", "py-iterators"],
 ["virtual environment", "A private folder holding its own Python and installed packages for one project, so projects do not clash over versions.", "py-packaging", "venv", "virtual environments", "virtualenv"],
 ["transitive dependency", "A package you did not ask for directly but that one of your dependencies needs.", "py-packaging", "transitive dependencies"],
 ["lock file", "A generated file recording the exact version (and hashes) of every package, direct and transitive, so installs are identical everywhere.", "py-packaging", "lock files", "lockfile", "uv.lock"],
 ["pyproject.toml", "The standard project file where a Python project declares its name, version, dependencies and tool settings.", "py-packaging"],
 ["dependency group", "A named list of local-only dependencies (like dev or test) in pyproject.toml that is not published with the package.", "py-packaging", "dependency groups", "dependency-groups"],
 ["editable install", "Installing your own project so the environment points at your source folder, and code edits show up without reinstalling.", "py-packaging", "editable installs", "pip install -e"],
 ["version specifier", "A rule such as ==1.2.3, >=1.2 or ~=1.2 that says which versions of a dependency are acceptable.", "py-packaging", "version specifiers"],
 ["requirements.txt", "A plain list of packages for pip to install, often produced by pip freeze with exact versions.", "py-packaging"],
 ["uv", "A fast Python package and project manager that creates environments, resolves dependencies and writes a lock file.", "py-packaging"],
 ["dependency drift", "When the versions installed in different places slowly diverge, causing works-on-my-machine bugs.", "py-packaging"],
 ["Counter", "A dict subclass from collections that counts items. Missing keys read as 0, and most_common(k) returns the k biggest counts.", "py-stdlib-dsa", "Counters"],
 ["defaultdict", "A dict that creates a default value (an empty list, 0, an empty set) the first time you read a missing key.", "py-stdlib-dsa", "defaultdicts"],
 ["deque", "A double-ended queue from collections. Adding or removing at either end is O(1), unlike list.pop(0).", "py-stdlib-dsa", "deques"],
 ["heapq", "Python's heap module. It keeps a plain list arranged so the smallest item is always at index 0.", "py-stdlib-dsa"],
 ["bisect", "Python's binary-search module for sorted lists. bisect_left and bisect_right find where a value fits in O(log n).", "py-stdlib-dsa"],
 ["itertools", "A standard library module of lazy iterator tools such as combinations, permutations, product, accumulate and groupby.", "py-stdlib-dsa"],
 ["groupby gotcha", "itertools.groupby only groups neighbouring items with the same key, so unsorted input gives repeated groups.", "py-stdlib-dsa", "itertools.groupby"],
 ["lru_cache", "A decorator in functools that remembers the results of a function by argument, dropping the least recently used when full.", "py-stdlib-dsa", "functools.cache", "functools.lru_cache"],
 ["stable sort", "A sort that keeps items with equal keys in their original relative order. Python's sort is stable.", "py-stdlib-dsa", "stable"],
 ["tie-breaker", "An extra element, such as a counter, placed in a heap tuple so equal priorities never make Python compare the payloads.", "py-stdlib-dsa", "tie-breakers"],
 ["pytest", "The most widely used Python test runner. Tests are plain functions with plain assert, and it explains failures in detail.", "py-testing"],
 ["fixture", "A pytest function that prepares something a test needs, like a database or temp folder. A test gets it by naming it as a parameter.", "py-testing", "fixtures", "pytest fixture", "pytest fixtures"],
 ["fixture scope", "How long a pytest fixture lives before it is rebuilt: function (default), class, module, package or session.", "py-testing", "fixture scopes"],
 ["parametrize", "A pytest marker that runs one test function many times with different inputs, reporting each row as its own test.", "py-testing", "parametrized", "parameterize"],
 ["assert rewriting", "pytest rewrites the assert statements in test files as they are imported, so a failure shows the values on both sides.", "py-testing", "assertion rewriting"],
 ["monkeypatch", "A built-in pytest fixture that temporarily changes attributes, environment variables or dict items, and restores them after the test.", "py-testing"],
 ["unittest.mock", "The standard library module with Mock and patch, used to replace dependencies in tests and check how they were called.", "py-testing", "mock.patch", "Mock", "MagicMock"],
 ["patch where it's looked up", "Rule for mocking: patch the name in the module that uses it, not the module that defines it, because imports copy the name.", "py-testing", "patch where it is looked up"],
 ["tmp_path", "A built-in pytest fixture that gives each test its own fresh temporary folder as a pathlib.Path.", "py-testing"],
 ["code coverage", "A measure of which lines or branches of your code ran during tests. It finds untested code, not wrong code.", "py-testing", "coverage", "branch coverage", "test coverage"],
 ["pytest-asyncio", "A pytest plugin that runs async def tests and async fixtures on an event loop, in strict or auto mode.", "py-testing"],
 ["flaky test", "A test that sometimes passes and sometimes fails with no code change, usually because of timing, shared state, randomness or the network.", "py-testing", "flaky tests", "flaky"],
 ["test pyramid", "A guide to test mix: many fast unit tests, fewer integration tests, and a few end-to-end tests at the top.", "py-testing"],
 ["type hint", "An optional label on a variable, parameter or return value that says what type it should be. Python ignores it at runtime; checkers and libraries read it.", "py-typing", "type hints", "type annotation", "type annotations"],
 ["static type checker", "A tool such as mypy or pyright that reads your type hints and reports mismatches without running the code.", "py-typing", "type checker", "type checkers"],
 ["gradual typing", "Adding type hints bit by bit. Unannotated code keeps working and is simply not checked as strictly.", "py-typing"],
 ["TypedDict", "A type hint for a dict with fixed string keys and a type for each key. It is a plain dict at runtime, with no validation.", "py-typing"],
 ["type variable", "A placeholder such as T that stands for whatever type the caller uses, so a function can return the same type it received.", "py-typing", "type variables", "TypeVar"],
 ["mypy", "The most widely used static type checker for Python. Run it with mypy file.py to see type errors.", "py-typing"],
 ["pyright", "A fast Python type checker from Microsoft that also powers the Pylance editor extension.", "py-typing", "Pylance"],
 ["async Action", "In React 19, an async function run inside a transition. React tracks its pending state, errors and result, and applies its updates together when it finishes.", "react-19", "async Actions"],
 ["useActionState", "A React 19 hook that wraps an action and returns its latest result, a function to pass to a form's action, and a pending flag.", "react-19"],
 ["useFormStatus", "A react-dom hook that reads the status (pending, data) of the parent form from inside a child component, such as a submit button.", "react-19"],
 ["useOptimistic", "A React 19 hook that shows a temporary, expected value while an action is running and reverts to the real value when the action ends.", "react-19", "optimistic UI"],
 ["form action", "A function passed to a form's action prop. React calls it with the FormData inside a transition, then resets the form's uncontrolled fields.", "react-19", "form actions"],
 ["Server Component", "A React component that renders only on the server, ahead of time. Its code never ships to the browser, and it can be async and read a database directly.", "react-19", "Server Components", "RSC", "React Server Components"],
 ["Server Function", "An async function marked with \"use server\" that runs on the server and that client code can call. Called a Server Action in older docs and a form action.", "react-19", "Server Functions", "Server Action", "Server Actions"],
 ["use client", "A directive at the top of a file that marks the boundary where code ships to the browser. Props crossing it must be serialisable.", "react-19", "client boundary"],
 ["ref cleanup", "A React 19 feature: a callback ref can return a function, which React calls when the element is removed instead of calling the ref with null.", "react-19", "ref cleanup function"],
 ["render phase", "The step where React calls your components to work out what the UI should look like. It must be pure and never touches the DOM.", "react-rendering", "rendering phase"],
 ["commit phase", "The step where React applies the differences from a render to the real DOM. Effects run after it.", "react-rendering"],
 ["virtual DOM", "A tree of plain JavaScript objects describing what the DOM should look like. React diffs old and new trees to decide what to change.", "react-rendering"],
 ["bailout", "When React skips re-rendering a component because its new state is identical (by Object.is) to the old one.", "react-rendering", "bail out", "bails out"],
 ["React element", "A plain object like {type, props} that describes one piece of UI. Components return elements; React turns them into DOM.", "react-rendering", "React elements"],
 ["component tree", "The nested structure of components in your app, where each component renders its children. React walks it depth-first.", "react-rendering"],
 ["moving state down", "Putting state in the smallest component that needs it, so updates don't re-render unrelated siblings.", "react-rendering", "move state down", "colocate state", "state colocation"],
 ["pure component", "A component whose output depends only on its props, state and context, and which has no side effects while rendering.", "react-rendering", "pure render"],
 ["cache-aside", "A caching pattern where the app checks the cache first, loads from the database on a miss and fills the cache itself. Writes update the database and delete the cached key.", "redis-caching", "look-aside cache"],
 ["write-through", "A caching pattern where every write updates both the cache and the database in the same operation, so reads are always warm and fresh but writes are slower.", "redis-caching", "write-through cache"],
 ["write-behind", "A caching pattern where writes go only to the cache and a background job flushes them to the database later. Writes are very fast but unflushed data is lost if the cache dies.", "redis-caching", "write-back", "write-back cache"],
 ["cache invalidation", "Removing or updating cached data when the source changes so readers don't get stale values. Usually done by deleting the key on writes, with a TTL as a safety net.", "redis-caching", "invalidate"],
 ["sorted set", "A Redis type of unique members, each with a score, kept ordered by score. Gives O(log n) updates and fast top-N and rank queries, which makes it the usual leaderboard structure.", "redis-caching", "sorted sets", "ZSET"],
 ["pipelining", "Sending many Redis commands at once without waiting for each reply, which saves network round trips.", "redis-caching", "pipeline", "pipelines"],
 ["cache penetration", "Repeated requests for keys that exist nowhere, so every one misses the cache and hits the database. Fixed by caching a short-lived 'not found' answer.", "redis-caching", "negative caching"],
 ["fakeredis", "A Python library that imitates a Redis server in memory with the redis-py API, handy for tests and examples.", "redis-caching"],
 ["credential stuffing", "Trying username and password pairs leaked from other sites, hoping people reused them.", "sec-auth-pitfalls"],
 ["user enumeration", "When differences in messages or timing let an attacker find out which accounts exist.", "sec-auth-pitfalls", "account enumeration"],
 ["reuse detection", "Noticing that an already-used refresh token came back, a sign that it was copied, and revoking the login.", "sec-auth-pitfalls"],
 ["timing attack", "Learning a secret from how long an operation takes, for example a comparison that stops at the first mismatch.", "sec-auth-pitfalls", "timing attacks"],
 ["secret manager", "A service that stores keys and passwords encrypted, controls who can read them and records access.", "sec-auth-pitfalls", "secrets manager"],
 ["key rotation", "Replacing a secret key with a new one, usually with a short overlap so nothing breaks.", "sec-auth-pitfalls"],
 ["push protection", "A check that blocks a git push when it contains something that looks like a secret.", "sec-auth-pitfalls"],
 ["work factor", "The setting that makes a password hash slower and so costlier to guess, raised as hardware improves.", "sec-auth-pitfalls"],
 ["CSRF token", "A secret value the real page sends with a request, which another site cannot read, proving where the request came from.", "sec-auth-pitfalls", "anti-CSRF token"],
 ["OWASP Top 10", "A periodically updated awareness list of the most serious web application security risk categories.", "sec-owasp", "OWASP"],
 ["trust boundary", "The line where data passes from something you don't control into something that acts on it, so it must be checked.", "sec-owasp", "trust boundaries"],
 ["broken access control", "A flaw that lets a user reach data or actions they should not, usually because the server never checks permission.", "sec-owasp"],
 ["IDOR", "Insecure direct object reference: changing an id in a request gets you someone else's record.", "sec-owasp", "insecure direct object reference"],
 ["mass assignment", "Copying every field of a request body onto a record, so a client can set fields such as role.", "sec-owasp"],
 ["output escaping", "Encoding data for the place it lands, so the browser or interpreter shows it as text instead of running it.", "sec-owasp"],
 ["threat modelling", "Asking, before building, what could be abused, what stops it and what happens if that fails.", "sec-owasp", "threat model"],
 ["SSRF", "Server-side request forgery: tricking a server into sending requests to places the attacker chooses, often internal ones.", "sec-owasp", "server-side request forgery"],
 ["path traversal", "Using ../ or an absolute path in input to read or write files outside the intended folder.", "sec-owasp", "directory traversal"],
 ["inner join", "A join that keeps only the pairs of rows where the ON condition is true. Rows with no partner on the other side disappear.", "sql-joins", "inner joins"],
 ["left join", "A join that keeps every row from the left table and fills the right table's columns with NULLs when nothing matches.", "sql-joins", "left joins", "left outer join"],
 ["full join", "A join that keeps unmatched rows from both tables, with NULLs on whichever side is missing.", "sql-joins", "full outer join", "full joins"],
 ["cross join", "A join with no condition: every row of one table paired with every row of the other, so rows × rows results.", "sql-joins", "cross joins", "cartesian product"],
 ["self join", "Joining a table to itself under two aliases, for example employees to their managers.", "sql-joins", "self joins"],
 ["anti-join", "A query for rows that have no match in another table, written as NOT EXISTS or as LEFT JOIN with IS NULL on the right key.", "sql-joins", "anti-joins", "anti join"],
 ["correlated subquery", "A subquery that uses a column from the outer query, so it is logically evaluated once per outer row.", "sql-joins", "correlated subqueries"],
 ["scalar subquery", "A subquery that returns exactly one value, so it can be used wherever a single value is expected.", "sql-joins", "scalar subqueries"],
 ["HAVING", "The clause that filters groups after GROUP BY and aggregation. WHERE filters rows before grouping.", "sql-joins"],
 ["SQL injection", "An attack where user input pasted into a query's text changes the query's structure. Parameterised queries prevent it.", "sql-joins"],
 ["hash join", "A join strategy that builds a hash map from the smaller table and probes it with each row of the other.", "sql-joins", "hash joins"],
 ["window function", "A function with OVER (...) that computes a value for each row from a set of related rows, without collapsing the rows like GROUP BY does.", "sql-windows", "window functions"],
 ["PARTITION BY", "The part of OVER that splits rows into independent groups, so each row's window only contains rows from its own group.", "sql-windows"],
 ["window frame", "The slice of a partition that a window function looks at for the current row, such as ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.", "sql-windows", "frame clause", "window frames"],
 ["peer rows", "Rows that tie on the window's ORDER BY value. A RANGE frame includes all peers of the current row together.", "sql-windows"],
 ["ROW_NUMBER", "A window function that numbers rows 1, 2, 3 within a partition, always unique. Ties get arbitrary order unless you add a tie-breaker.", "sql-windows"],
 ["DENSE_RANK", "A window function that gives tied rows the same rank and continues with the next number without gaps (1, 1, 2).", "sql-windows"],
 ["top-N per group", "A query pattern that ranks rows within each group in a CTE or subquery, then keeps rows with rank at most N in the outer query.", "sql-windows", "top N per group"],
 ["running total", "A cumulative sum down the rows in order, written as sum(x) OVER (ORDER BY ...) with a ROWS frame to avoid peer surprises.", "sql-windows", "running totals", "cumulative sum"],
 ["common table expression", "A named subquery written with WITH before the main query, so a long query reads as a series of steps.", "sql-windows", "CTE", "CTEs", "common table expressions"],
 ["recursive CTE", "A CTE with an anchor query and a step that refers to itself, joined by UNION ALL, repeated until no new rows appear. Used for trees and graphs.", "sql-windows", "recursive CTEs", "WITH RECURSIVE"],
 ["LAG", "A window function that returns a value from an earlier row in the window order, such as last month's revenue. LEAD looks forward.", "sql-windows", "LEAD"],
 ["state snapshot", "The fixed value of state during one render. Handlers and timers created in that render keep seeing it, even after you call the setter.", "state-updates", "state as a snapshot"],
 ["updater function", "A function passed to a state setter, like setN(n => n + 1). React calls it with the latest queued state, so chained updates build on each other.", "state-updates", "updater functions", "functional update", "functional updates"],
 ["lazy initialiser", "A function passed to useState, like useState(() => load()). React calls it only on the first render, so costly setup isn't repeated.", "state-updates", "lazy initializer", "lazy initialisation", "lazy initial state"],
 ["derived state", "A value you can compute from other state or props, such as a filtered list. Compute it during render instead of storing a second copy.", "state-updates", "derived value", "derived values"],
 ["immutable update", "Changing state by building a new object or array with the change in it, instead of editing the existing one in place.", "state-updates", "immutable updates", "immutably"],
 ["structural sharing", "Reusing the unchanged parts of an old object inside a new copy, so only the path that changed is actually copied.", "state-updates"],
 ["single source of truth", "Keeping each fact in exactly one place, so copies can't drift apart and disagree.", "state-updates"],
 ["flushSync", "A react-dom function that forces React to apply a state update and render immediately instead of batching it.", "state-updates"],
 ["React Testing Library", "A library that renders React components into a fake DOM and lets you find and click things the way a user would, instead of poking at state or internals.", "testing", "RTL", "Testing Library"],
 ["jsdom", "A JavaScript imitation of a browser's DOM that runs inside Node. Fast for component tests, but it has no real layout, CSS or navigation.", "testing"],
 ["user-event", "A Testing Library package that simulates whole user interactions, such as typing key by key, with the events a real browser would fire.", "testing", "userEvent"],
 ["Vitest", "A test runner built on Vite. It finds and runs your test files, and has a Jest-like API (describe, it, expect, vi.fn).", "testing"],
 ["MSW", "Mock Service Worker: a library that fakes a server by intercepting network requests, so your real fetch code runs against made-up responses.", "testing", "Mock Service Worker"],
 ["query priority", "Testing Library's ranking of how to find elements: role first, then label, text and so on, with a test id as the last resort.", "testing"],
 ["accessible name", "The text a screen reader announces for an element, taken from its label, content or aria-label. getByRole matches it with the name option.", "testing", "accessible names"],
 ["renderHook", "A Testing Library helper that mounts a throwaway component calling your hook, and gives you result.current to inspect.", "testing"],
 ["Playwright", "A tool that drives real Chromium, Firefox and WebKit browsers for end-to-end tests, with auto-waiting actions and retrying assertions.", "testing"],
 ["auto-waiting", "Playwright waiting for an element to be visible, stable and enabled before it acts, so you rarely need manual sleeps.", "testing", "auto-wait"],
 ["trace viewer", "Playwright's recording of a test run, with screenshots, DOM snapshots and network calls at each step, for debugging failures.", "testing"],
 ["implementation details", "How a component is built inside (its state, helper functions, class names), as opposed to what a user sees and does. Tests shouldn't depend on it.", "testing", "implementation detail"],
 ["type parameter", "A placeholder type in angle brackets, like T in function first<T>(xs: T[]), that gets replaced by a real type at each use.", "ts-generics", "type parameters"],
 ["generic constraint", "A limit on a type parameter written T extends X, meaning callers may pass any type assignable to X.", "ts-generics", "constraint", "generic constraints"],
 ["keyof", "A TypeScript operator that turns an object type into the union of its property names, such as \"id\" | \"name\".", "ts-generics", "keyof operator"],
 ["indexed access type", "The type of a property looked up by key, written T[K], for example User[\"name\"] is string.", "ts-generics", "indexed access", "indexed access types"],
 ["type argument", "The concrete type you supply for a type parameter, like string in Box<string>. Often inferred instead of written.", "ts-generics", "type arguments"],
 ["type inference", "The compiler working out a type for you, for example solving T from the arguments of a generic call.", "ts-generics", "inference", "inferred"],
 ["generic default", "A fallback for a type parameter, written <T = string>, used when the caller supplies none.", "ts-generics", "default type parameter", "type parameter default"],
 ["narrowing", "TypeScript using a runtime check (typeof, in, ===, instanceof) to refine a broad type to a more specific one inside a branch.", "ts-narrowing", "type narrowing", "narrow"],
 ["discriminated union", "A union whose members share a property with a unique literal value (like kind or status), so checking it narrows the whole object.", "ts-narrowing", "tagged union", "discriminated unions"],
 ["exhaustiveness check", "Assigning the leftover value to never in a default branch, so adding a union member without handling it becomes a compile error.", "ts-narrowing", "exhaustiveness", "exhaustive check"],
 ["type predicate", "A function return type like x is Cat that tells TypeScript the argument is a Cat when the function returns true.", "ts-narrowing", "type guard", "type predicates", "type guards"],
 ["union type", "A type that allows one of several types, written A | B. You may only use what every member supports until you narrow.", "ts-narrowing", "union types"],
 ["strictNullChecks", "A compiler option (part of strict) that makes null and undefined their own types instead of values every type accepts.", "ts-narrowing"],
 ["literal type", "A type that allows exactly one value, like \"ok\" or 42. Unions of literals work like enums.", "ts-narrowing", "literal types"],
 ["ReactNode", "The React type for anything renderable: elements, strings, numbers, null, booleans and arrays of them. The usual type for children.", "ts-react"],
 ["ComponentProps", "A React utility type that gives the props of a component or HTML tag, like ComponentProps<\"button\">, so wrappers don't redeclare them.", "ts-react"],
 ["non-null context pattern", "Creating a context with null, then reading it only through a hook that throws if the provider is missing, so consumers always get a non-null value.", "ts-react", "non-null pattern"],
 ["generic component", "A React component with a type parameter, like Select<T>, so one prop's type can depend on another's.", "ts-react", "generic components"],
 ["ChangeEvent", "The React event type for input changes, written ChangeEvent<HTMLInputElement>. It makes e.target the right element type.", "ts-react"],
 ["DOM ref", "A useRef pointing at a DOM element, typed like useRef<HTMLInputElement>(null). Its current is null until the element mounts.", "ts-react", "DOM refs"],
 ["as const tuple", "Returning [a, b] as const from a hook makes it a fixed-length tuple with one type per slot, instead of an array of a union.", "ts-react", "tuple return"],
 ["utility type", "A built-in generic type like Partial or Pick that builds a new type from an existing one. It exists only at compile time.", "ts-utility", "utility types"],
 ["mapped type", "A type that loops over a set of keys to build an object type, written { [K in keyof T]: ... }.", "ts-utility", "mapped types"],
 ["conditional type", "A type-level if: T extends U ? X : Y gives X when T is assignable to U, otherwise Y.", "ts-utility", "conditional types"],
 ["infer", "A keyword used inside a conditional type's extends clause to capture a piece of the matched type into a new type variable.", "ts-utility"],
 ["satisfies", "A TypeScript operator that checks a value against a type while keeping the more specific type TypeScript inferred for it.", "ts-utility", "satisfies operator"],
 ["distributive conditional type", "A conditional type on a bare type parameter runs once for each member of a union and joins the results. This is how Exclude works.", "ts-utility", "distributive", "distribution"],
 ["as const", "A const assertion that makes a value deeply read-only with literal types, so \"dev\" stays \"dev\" instead of widening to string.", "ts-utility", "const assertion"],
 ["template literal type", "A string type built from other types with backticks, like `on${Capitalize<K>}Change`, producing literal string unions.", "ts-utility", "template literal types"],
 ["effect cleanup", "The function an effect returns. React calls it before the effect runs again and when the component unmounts, to undo the earlier setup.", "use-effect", "cleanup function", "cleanup functions"],
 ["useEffectEvent", "A React hook for logic fired from inside an effect that must read the latest props and state without making the effect re-run.", "use-effect", "effect event", "effect events"],
 ["exhaustive-deps", "The ESLint rule that warns when an effect reads a reactive value missing from its dependency array.", "use-effect", "exhaustive deps"],
 ["StrictMode double-run", "In development, StrictMode runs each effect, its cleanup, then the effect again on mount, to expose cleanups that do not fully undo the setup.", "use-effect", "double-run", "strict mode double run"],
 ["race condition in effects", "Two requests started by one effect finish out of order, so a stale response overwrites the newer one. Fix it with an ignore flag or an abort in cleanup.", "use-effect", "fetch race condition", "fetch race"],
 ["reactive value", "A prop, state variable or value computed from them during render. If an effect reads one, it belongs in the effect's dependencies.", "use-effect", "reactive values"],
 ["callback ref", "A function passed as the ref prop. React calls it with the DOM node when it is attached, and in React 19 it can return a cleanup function for when it is removed.", "use-ref", "callback refs"],
 ["ref object", "The plain { current } object returned by useRef. It is the same object on every render, and changing current does not cause a re-render.", "use-ref", "ref objects"],
 ["useImperativeHandle", "A React hook that lets a component choose which methods a parent's ref can call, instead of exposing the whole DOM node.", "use-ref", "imperative handle"],
 ["forwardRef", "The older React wrapper that let a function component receive a ref. React 19 passes ref as a normal prop, so new code no longer needs it.", "use-ref"],
 ["escape hatch", "A feature, like refs, for stepping outside React's declarative model to call imperative browser APIs such as focus or scroll.", "use-ref", "escape hatches"],
 ["structuredClone", "A built-in function that deep copies data, including Date, Map, Set and cycles. It throws on functions and turns class instances into plain objects.", "values-references"],
 ["DataCloneError", "The error structuredClone (and postMessage) throws when a value can't be copied, such as a function or a DOM node.", "values-references"],
 ["aliasing", "Two names or references pointing at the same object, so a change made through one is visible through the other.", "values-references", "alias", "aliased"],
 ["Object.freeze", "Stops an object's own properties from being added, removed or changed. It is shallow: nested objects stay changeable.", "values-references", "freeze"],
 ["primitive", "A simple, immutable JavaScript value: number, bigint, string, boolean, null, undefined or symbol. Primitives are compared and copied by value.", "values-references", "primitives", "primitive value", "primitive values"],
 ["Immer", "A library that lets you write code that looks like mutation on a draft, then produces a new immutable object with structural sharing.", "values-references"],
 ["Problem Details", "A standard JSON error body (RFC 9457) with type, title, status, detail and instance, sent as application/problem+json.", "web-api-design"],
 ["opaque cursor", "An opaque string that marks where the last page ended, so the server can return what comes after it.", "web-api-design", "page token", "page tokens", "opaque cursors"],
 ["JSON Merge Patch", "A PATCH format where you send just the fields to change, and null means remove the field.", "web-api-design"],
 ["breaking change", "A change that makes existing clients fail or misbehave, such as removing a field or changing its type.", "web-api-design", "breaking changes"],
 ["over-fetching", "Getting more data in a response than the screen needs.", "web-api-design"],
 ["gRPC", "A way for services to call each other's functions over HTTP/2, with typed messages defined in Protocol Buffers.", "web-api-design"],
 ["GraphQL", "An API style with one endpoint where the client's query says exactly which fields it wants back.", "web-api-design"],
 ["session cookie", "In login design, a cookie holding a random session id that the server looks up. (Also: any cookie with no expiry, dropped when the browser session ends.)", "web-auth", "session cookies"],
 ["session fixation", "An attack where the victim logs in using a session id the attacker already knows. Issuing a new id at login prevents it.", "web-auth"],
 ["HttpOnly", "A cookie attribute that stops JavaScript from reading the cookie.", "web-auth"],
 ["SameSite", "A cookie attribute that controls whether the cookie is sent on requests started by another site.", "web-auth"],
 ["PKCE", "A check in OAuth where the app proves, with a secret it made up at the start, that it is the one that began the login.", "web-auth"],
 ["authorization code flow", "The OAuth flow where the browser gets a short-lived code, which is then exchanged for tokens.", "web-auth", "authorisation code flow"],
 ["OpenID Connect", "A layer on OAuth 2.0 that tells the app who the user is, using an ID token.", "web-auth", "OIDC"],
 ["ID token", "A signed JWT from an OpenID Connect provider that describes who logged in. It is meant for the app, not the API.", "web-auth", "ID tokens"],
 ["backend for frontend", "A small server belonging to the frontend that keeps the tokens itself and gives the browser only a cookie.", "web-auth", "BFF"],
 ["revalidation", "Asking the server whether a stored copy is still current, instead of downloading it again.", "web-caching", "revalidate"],
 ["conditional request", "A request that says which version the client already has, so the server can answer 304 with no body if nothing changed.", "web-caching", "conditional requests"],
 ["cache busting", "Changing a file's URL when its content changes, for example with a hash in the name, so old cached copies are simply never asked for.", "web-caching"],
 ["cache key", "The parts of a request a cache uses to decide whether two requests are for the same stored response.", "web-caching", "cache keys"],
 ["origin server", "The server that owns the real content, which a CDN or other cache fetches from when it has no usable copy.", "web-caching"],
 ["shared cache", "A cache that serves many users, such as a CDN or proxy, as opposed to one browser's private cache.", "web-caching", "shared caches"],
 ["service worker", "A script the browser runs beside a page that can intercept its network requests and answer them from its own cache.", "web-caching", "service workers"],
 ["CORS", "Cross-Origin Resource Sharing: response headers a server sends so that browsers let pages from other origins read the response.", "web-cors", "Cross-Origin Resource Sharing"],
 ["XSS", "Cross-site scripting: an attacker's JavaScript running inside your site, usually because user data was treated as code.", "web-cors", "cross-site scripting"],
 ["CSRF", "Cross-site request forgery: another site makes your browser send a request to a site where you are logged in.", "web-cors", "cross-site request forgery"],
 ["Content Security Policy", "A response header that limits where a page may load scripts and other resources from.", "web-cors", "CSP"],
 ["HSTS", "The Strict-Transport-Security header, which tells the browser to use only HTTPS for a host.", "web-cors", "Strict-Transport-Security"],
 ["clickjacking", "Tricking a user into clicking something on your page by hiding it in a frame on another page.", "web-cors"],
 ["safe method", "An HTTP method such as GET or HEAD that asks for no change on the server, so anything may call it freely.", "web-http", "safe methods"],
 ["idempotent", "Doing it several times leaves the server in the same state as doing it once, so it can be retried.", "web-http", "idempotency", "idempotent method"],
 ["status code", "The three-digit number in an HTTP response that says how the request went: 2xx worked, 4xx client error, 5xx server error.", "web-http", "status codes"],
 ["REST", "A style of API design built around resources: URLs name things, HTTP methods act on them, status codes report the result.", "web-http", "RESTful"],
 ["ETag", "A tag a server attaches to one version of a response, so the client can later ask for it only if it has changed.", "web-http", "ETags"],
 ["DNS", "The Domain Name System, which turns a hostname like example.com into an IP address.", "web-http"],
 ["TLS handshake", "The opening exchange where the server proves who it is and both sides agree on encryption keys.", "web-http"],
 ["head-of-line blocking", "One delayed item holding up everything queued behind it, for example a lost TCP packet stalling all HTTP/2 streams.", "web-http"],
 ["multiplexing", "Carrying many requests and responses at the same time over one connection.", "web-http", "multiplexed"],
 ["QUIC", "A transport protocol over UDP with built-in encryption and independent streams. HTTP/3 runs on it.", "web-http"],
 ["short polling", "The client asks the server for news on a fixed timer, whether or not there is any.", "web-realtime"],
 ["long polling", "The client asks, and the server holds the request open until it has news or a timeout passes. Then the client asks again.", "web-realtime", "long poll"],
 ["upgrade handshake", "The HTTP request and 101 response that switch an ordinary connection over to the WebSocket protocol.", "web-realtime"],
 ["WebSocket frame", "One unit of data on a WebSocket: a small header with an opcode and length, followed by the payload.", "web-realtime", "WebSocket frames"],
 ["close code", "A number sent when a WebSocket closes that says why, such as 1000 for normal or 1008 for a policy violation.", "web-realtime", "close codes"],
];
const GK = new Map();
G.forEach((g) => { const [k, d, l, ...al] = g; [k, ...al].forEach((a) => GK.set(a.toLowerCase(), { k, d, l })); });
const GRE = new RegExp("(?<![\\w-])(" + [...GK.keys()].sort((a, b) => b.length - a.length).map((a) => a.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|") + ")(?![\\w-])", "gi");

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad2 = (n) => String(n).padStart(2, "0");
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const dayDiff = (at) => { const a = new Date(at); a.setHours(0, 0, 0, 0); const b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((b - a) / 864e5); };
const ago = (at) => { const n = dayDiff(at); return n <= 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`; };

/* ---------- saved state (browser first, account when available) ---------- */
const SKEY = "studyhub.state.v2";
const blank = () => ({ v: 2, updatedAt: 0, done: [], solved: [], last: null, days: [], skin: null, prob: {} });
function norm(o) {
  const s = blank();
  if (!o || typeof o !== "object") return s;
  for (const k of ["done", "solved", "days"]) s[k] = Array.isArray(o[k]) ? o[k].filter((x) => typeof x === "string").slice(-1500) : [];
  s.updatedAt = Number(o.updatedAt) || 0;
  s.last = o.last && typeof o.last.id === "string" ? { id: o.last.id, at: Number(o.last.at) || 0 } : null;
  s.skin = typeof o.skin === "string" ? o.skin : null;
  /* problem list: key -> { d: done, n: note, at: last change } */
  if (o.prob && typeof o.prob === "object") for (const [k, v] of Object.entries(o.prob)) {
    if (/^[a-z0-9]{1,12}$/.test(k) && v && typeof v === "object") s.prob[k] = { d: v.d ? 1 : 0, n: typeof v.n === "string" ? v.n.slice(0, 4000) : "", at: Number(v.at) || 0 };
  }
  return s;
}
let state = blank();
try {
  const raw = JSON.parse(localStorage.getItem(SKEY) || "null");
  if (raw) state = norm(raw);
  else {
    const old = JSON.parse(localStorage.getItem("studyhub.done.v1") || "[]");
    if (Array.isArray(old) && old.length) { state.done = old.filter((x) => typeof x === "string"); state.updatedAt = 1; }
  }
} catch (e) {}
const saveLocal = () => { try { localStorage.setItem(SKEY, JSON.stringify(state)); } catch (e) {} };
function commit() { state.updatedAt = Date.now(); if (!Sync.ready) Sync.dirty = true; saveLocal(); Sync.push(); }
const union = (a, b) => [...new Set([...a, ...b])];
function merge(remote, local) {
  const m = blank();
  m.done = union(remote.done, local.done);
  m.solved = union(remote.solved, local.solved);
  m.days = union(remote.days, local.days).sort();
  m.last = !remote.last ? local.last : !local.last ? remote.last : (local.last.at >= remote.last.at ? local.last : remote.last);
  m.skin = local.skin || remote.skin;
  for (const src of [remote.prob, local.prob]) for (const [k, v] of Object.entries(src)) if (!m.prob[k] || v.at >= m.prob[k].at) m.prob[k] = v;
  m.updatedAt = Date.now();
  return m;
}
function markStudy() { const d = dayKey(); if (!state.days.includes(d)) { state.days.push(d); return true; } return false; }

const writers = {};
function write(path, data) {
  if (!Sync.db) return;
  const w = writers[path] || (writers[path] = { busy: false, next: null });
  w.next = data;
  if (w.busy) return;
  w.busy = true;
  (async () => {
    while (w.next) {
      const d = w.next; w.next = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try { await Sync.db.doc(path).set(d); Sync.status(true, "Progress saved to your account"); break; }
        catch (e) {
          if (e && e.code === "unavailable" && attempt === 0) { await new Promise((r) => setTimeout(r, 600 + Math.random() * 900)); continue; }
          Sync.status(false, e && e.code === "quota_exceeded" ? "Account storage is full, saving in this browser" : "Couldn't reach your account, saving in this browser");
          break;
        }
      }
    }
    w.busy = false;
  })();
}
const Sync = {
  db: null, base: "", ready: false, dirty: false, pushT: 0,
  status(ok, text) { const el = $("#sync"); el.classList.toggle("ok", ok); $("span", el).textContent = text; },
  push(now) {
    if (!this.db || !this.ready) return;
    clearTimeout(this.pushT);
    this.pushT = setTimeout(() => write(this.base + "/progress", JSON.parse(JSON.stringify(state))), now ? 0 : 1200);
  },
  async start() {
    const c = window.claude;
    if (!c || typeof c.use !== "function") { this.status(false, "Saved in this browser only"); return; }
    const to = setTimeout(() => { if (!this.ready) this.status(false, "Can't reach your account yet, saving in this browser"); }, 10000);
    try {
      const [db, user] = await Promise.all([c.use("db"), c.use("user")]);
      const uid = user && typeof user.id === "function" ? await user.id() : null;
      if (!db || !uid) { clearTimeout(to); this.status(false, "Saved in this browser only"); return; }
      this.db = db; this.base = "data/users/" + uid;
      db.doc(this.base + "/progress").onSnapshot((snap) => {
        if (snap.metadata.hasPendingWrites) return;
        const remote = snap.exists ? norm(snap.data()) : null;
        const adopt = (s) => { state = s; saveLocal(); applyAll(); };
        if (!this.ready) {
          if (snap.metadata.fromCache) { if (remote && !this.dirty && remote.updatedAt > state.updatedAt) adopt(remote); return; }
          clearTimeout(to);
          this.ready = true;
          this.status(true, "Progress saved to your account");
          if (remote && this.dirty) { adopt(merge(remote, state)); this.push(true); }
          else if (remote && remote.updatedAt > state.updatedAt) adopt(remote);
          else if (state.updatedAt > 0 && (!remote || remote.updatedAt < state.updatedAt)) this.push(true);
          this.dirty = false;
          return;
        }
        if (remote && remote.updatedAt > state.updatedAt) adopt(remote);
      }, () => { clearTimeout(to); this.db = null; this.status(false, "Saved in this browser only"); });
    } catch (e) { clearTimeout(to); this.status(false, "Saved in this browser only"); }
  },
};

/* ---------- themes ---------- */
const SKINS = [
 { k: "plum", n: "Plum", c: "#ff8fa3", b: "#1a0f1f" },
 { k: "graphite", n: "Graphite", c: "#7cc4ff", b: "#15171b" },
 { k: "paper", n: "Paper", c: "#c2385a", b: "#ffffff" },
 { k: "sky", n: "Sky", c: "#1f6fd1", b: "#ffffff" },
];
$("#skins").innerHTML = SKINS.map((s) => `<button type="button" role="radio" data-skin="${s.k}" aria-label="${s.n} theme" title="${s.n}"><span style="background:linear-gradient(135deg,${s.b} 50%,${s.c} 50%)"></span></button>`).join("") + '<small id="skinName"></small>';
function applySkin(k) {
  const s = SKINS.find((x) => x.k === k) || SKINS.find((x) => x.k === document.documentElement.dataset.skin) || SKINS[0];
  document.documentElement.dataset.skin = s.k;
  $$("#skins button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.skin === s.k)));
  $("#skinName").textContent = s.n;
}
$("#skins").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-skin]");
  if (!b) return;
  state.skin = b.dataset.skin; applySkin(state.skin); commit();
});

/* ---------- navigation, connections, map and journey ---------- */
const exCount = SH_EXCOUNT;
const exTotal = Object.values(exCount).reduce((a, b) => a + b, 0);
const solvedIn = (id) => state.solved.filter((x) => x.startsWith(id + ":")).length;
const cls = (x) => (state.done.includes(x.id) ? "ready done" : x.r ? "ready" : "soon");
const byId = Object.fromEntries(T.map((x) => [x.id, x]));
const nextOf = (id) => T.filter((x) => (x.pre || []).includes(id));
function relOf(id) {
  const out = new Map();
  (byId[id].rel || []).forEach(([rid, why]) => { if (byId[rid]) out.set(rid, why); });
  T.forEach((x) => (x.rel || []).forEach(([rid]) => { if (rid === id && !out.has(x.id)) out.set(x.id, ""); }));
  return [...out].map(([rid, why]) => ({ x: byId[rid], why }));
}
function pathTo(id) {
  const seen = new Set(), order = [];
  const visit = (k) => { if (seen.has(k) || !byId[k]) return; seen.add(k); (byId[k].pre || []).forEach(visit); order.push(byId[k]); };
  visit(id);
  return order;
}
const chip = (x, sub, sel) => sel
  ? `<button type="button" data-sel="${x.id}" class="ck ${cls(x)}"><i></i><span><b>${esc(x.t)}</b><small>${esc(sub)}</small></span></button>`
  : `<a href="${U(x.id)}" class="ck ${cls(x)}"><i></i><span><b>${esc(x.t)}</b><small>${esc(sub)}</small></span></a>`;
function connCols(id, sel) {
  const t = byId[id];
  const col = (title, items, empty) => `<div class="ccol"><h3>${title}</h3>${items.length ? items.join("") : `<p class="cempty">${empty}</p>`}</div>`;
  return col("Builds on", (t.pre || []).map((k) => byId[k]).filter(Boolean).map((x) => chip(x, S[x.s], sel)), "Nothing. It's a good starting point.") +
    col("Leads to", nextOf(id).map((x) => chip(x, S[x.s], sel)), "Nothing builds on this directly.") +
    col("Same idea elsewhere", relOf(id).map(({ x, why }) => chip(x, why ? `${S[x.s]} · ${why}` : S[x.s], sel)), "No cross-links yet.");
}
const pathHTML = (id) => pathTo(id).map((x) => `<a href="${U(x.id)}" class="pstep ${cls(x)} ${x.id === id ? "cur" : ""}">${esc(x.t)}</a>`).join('<span class="arr">→</span>');
$$("article.topic").forEach((art) => {
  if (!byId[art.id]) return;
  const sec = document.createElement("section");
  sec.className = "connsec";
  sec.innerHTML = `<h2 data-short="Connections">How it connects</h2><div class="conn" data-conn="${art.id}"></div>
    <h3 class="mh">Learning path to this topic</h3><div class="mpath" data-path="${art.id}"></div>
    <p class="cap mapcap"><a href="/map#${art.id}" data-mapsel="${art.id}">See it on the connection map →</a></p>`;
  const res = $$(":scope > section", art).find((x) => { const h = $("h2", x); return h && h.dataset.short === "Resources"; });
  const pg = $(".pager", art);
  if (res) res.before(sec); else if (pg) pg.before(sec); else art.appendChild(sec);
});
function drawConns() {
  $$("[data-conn]").forEach((el) => { if (byId[el.dataset.conn]) el.innerHTML = connCols(el.dataset.conn); });
  $$("[data-path]").forEach((el) => { if (byId[el.dataset.path]) el.innerHTML = pathHTML(el.dataset.path); });
  $$(".links a").forEach((a) => { const t = byId[(a.getAttribute("href") || "").replace(/^[#/]/, "")]; if (t) a.classList.toggle("soon", !t.r); });
}
const openGroups = new Set(PAGE === "dsa-problems" ? ["dsa"] : ["js", "py"]);
const probDone = () => Object.values(state.prob).filter((x) => x.d).length;
function drawNav() {
  const cur = byId[PAGE];
  if (cur) openGroups.add(cur.s);
  $("#nav").innerHTML = `<a class="maplink" href="/map" data-id="map"><i></i>Connection map</a>` + Object.entries(S).map(([k, name]) => {
    const list = T.filter((x) => x.s === k);
    const n = list.filter((x) => state.done.includes(x.id)).length;
    return `<details class="grp-d" data-s="${k}" ${openGroups.has(k) ? "open" : ""}><summary class="grp">${name}<span>${n}/${list.length}</span></summary>` +
      (k === "dsa" ? `<a href="/dsa-problems" class="plink" data-id="dsa-problems"><i></i>Problem list<em>${probDone()}/${SH_PROBLEMS}</em></a>` : "") +
      list.map((x) => `<a href="${U(x.id)}" class="${cls(x)}" data-id="${x.id}"><i></i>${esc(x.t)}</a>`).join("") + "</details>";
  }).join("");
  if ($("#metro")) $("#metro").innerHTML = Object.entries(S).map(([k, name]) => {
    const list = T.filter((x) => x.s === k);
    const n = list.filter((x) => state.done.includes(x.id)).length;
    const ready = list.filter((x) => x.r).length;
    return `<div class="line"><h3>${name}<span>${n} done · ${ready} ready · ${list.length} total</span></h3>
      <div class="bar"><b style="width:${Math.round((n / list.length) * 100)}%"></b></div>
      ${k === "dsa" ? `<p class="plcard"><a href="/dsa-problems">Problem list</a><span>${probDone()}/${SH_PROBLEMS} solved</span></p>` : ""}
      <ul class="stops">${list.map((x) => {
        const s = solvedIn(x.id);
        const tag = state.done.includes(x.id) ? "done" : x.r ? (s ? `${s}/${exCount[x.id]} solved` : "start") : "";
        return `<li><a href="${U(x.id)}" class="${cls(x)}"><i></i>${esc(x.t)}${tag ? `<em>${tag}</em>` : ""}</a></li>`;
      }).join("")}</ul></div>`;
  }).join("");
  drawConns();
  markActive();
}
$("#nav").addEventListener("toggle", (e) => {
  const d = e.target;
  if (d && d.matches && d.matches("details.grp-d")) d.open ? openGroups.add(d.dataset.s) : openGroups.delete(d.dataset.s);
}, true);
let mapSel = null;
if ($("#mapList")) $("#mapList").innerHTML = T.map((x) => `<option value="${esc(x.t)}"></option>`).join("");
if (PAGE === "map" && byId[location.hash.slice(1)]) mapSel = location.hash.slice(1);
function drawMap() {
  if (!byId[mapSel]) mapSel = state.last && byId[state.last.id] ? state.last.id : "closures";
  const id = mapSel, t = byId[id];
  $("#mapCenter").innerHTML = `<small>${esc(S[t.s])} · ${t.r ? "ready to study" : "coming next"}</small><h2>${esc(t.t)}</h2><p>${esc(t.c || "")}</p><a class="go" href="${U(t.id)}">${t.r ? "Open topic →" : "See what it covers →"}</a>`;
  const col = (items, empty) => (items.length ? items.join("") : `<p class="cempty">${empty}</p>`);
  $("#mapPre").innerHTML = col((t.pre || []).map((k) => byId[k]).filter(Boolean).map((x) => chip(x, S[x.s], true)), "Nothing. It's a starting point.");
  $("#mapNext").innerHTML = col(nextOf(id).map((x) => chip(x, S[x.s], true)), "Nothing builds on this directly.");
  $("#mapRel").innerHTML = col(relOf(id).map(({ x, why }) => chip(x, why ? `${S[x.s]} · ${why}` : S[x.s], true)), "No cross-links yet.");
  $("#mapPath").innerHTML = pathTo(id).map((x) => `<button type="button" data-sel="${x.id}" class="pstep ${cls(x)} ${x.id === id ? "cur" : ""}">${esc(x.t)}</button>`).join('<span class="arr">→</span>');
  $("#mapIndex").innerHTML = Object.entries(S).map(([k, name]) => `<div class="mi"><h4>${name}</h4><div>${T.filter((x) => x.s === k).map((x) => `<button type="button" data-sel="${x.id}" class="mchip ${cls(x)} ${x.id === id ? "cur" : ""}">${esc(x.t)}</button>`).join("")}</div></div>`).join("");
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-mapsel]");
  if (a) { mapSel = a.dataset.mapsel; return; }
  const b = e.target.closest("[data-sel]");
  if (!b) return;
  if (!$("#mapTop")) return;
  mapSel = b.dataset.sel; drawMap();
  try { history.replaceState(null, "", "#" + mapSel); } catch (err) {}
  const top = $("#mapTop").getBoundingClientRect().top + scrollY - 90;
  if (scrollY > top) window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
if ($("#mapSearch")) $("#mapSearch").addEventListener("change", (e) => {
  const v = e.target.value.trim().toLowerCase();
  const t = T.find((x) => x.t.toLowerCase() === v) || T.find((x) => x.t.toLowerCase().includes(v));
  if (t) { mapSel = t.id; drawMap(); e.target.value = ""; try { history.replaceState(null, "", "#" + mapSel); } catch (err) {} }
});
function drawJourney() {
  if (!$("#contGo")) return;
  const last = state.last && byId[state.last.id];
  const next = T.find((x) => x.r && !state.done.includes(x.id)) || T[0];
  const go = last || next;
  $("#contLabel").textContent = last ? `Continue where you left off · opened ${ago(state.last.at)}` : "Start here";
  $("#contTitle").textContent = go.t;
  $("#contGo").href = U(go.id);
  $("#contGo").textContent = last ? "Continue →" : "Start studying →";
  $("#stTopics").innerHTML = `${state.done.length}<span>/${T.length}</span>`;
  $("#stSolved").innerHTML = `${state.solved.length}<span>/${exTotal}</span>`;
  $("#stDays").textContent = state.days.length;
  const today = new Date(); const cells = []; let hits = 0;
  for (let i = 27; i >= 0; i--) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    const k = dayKey(d); const on = state.days.includes(k); if (on) hits++;
    cells.push(`<i class="${on ? "on" : ""} ${i === 0 ? "today" : ""}" title="${k}${on ? ": studied" : ""}"></i>`);
  }
  $("#strip").innerHTML = cells.join("");
  $("#daysLabel").textContent = `Last 4 weeks: studied on ${hits} ${hits === 1 ? "day" : "days"}`;
  $("#homeReady").textContent = `${T.filter((x) => x.r).length} of ${T.length} topics are written so far, across ${Object.keys(S).length} areas.`;
}
function markActive() {
  const id = PAGE;
  $$("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.id === id));
}
function pagerFor(el, id) {
  const i = T.findIndex((x) => x.id === id);
  const p = T[i - 1], n = T[i + 1];
  $(".pager", el).innerHTML =
    (p ? `<a href="${U(p.id)}"><small>← Previous</small>${esc(p.t)}</a>` : "") +
    (n ? `<a class="next" href="${U(n.id)}"><small>Next →</small>${esc(n.t)}${n.r ? "" : " (coming)"}</a>` : "");
}
function show() {
  const id = PAGE;
  const topic = byId[id];
  const el = id === "map" ? $("#map") : document.getElementById(id) || $(".view");
  if (id === "map") drawMap();
  if (topic) {
    if ($(".pager", el)) pagerFor(el, id);
    state.last = { id, at: Date.now() };
    markStudy();
    commit();
    prep(el);
  } else if (id === "home") drawJourney();
  if (el) el.hidden = false;
  markActive();
  Editor.follow();
}

/* ---------- done and solved ---------- */
function syncDone() {
  $$(".donebtn").forEach((b) => {
    const on = state.done.includes(b.dataset.done);
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "✓ Done" : "Mark as done";
  });
}
function syncSolved() {
  $$(".solvebtn").forEach((b) => {
    const on = state.solved.includes(b.dataset.ex);
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "✓ Solved" : "Mark solved";
    b.closest(".ex").classList.toggle("solved", on);
  });
}
const toggleIn = (arr, v) => { const i = arr.indexOf(v); i >= 0 ? arr.splice(i, 1) : arr.push(v); };
document.addEventListener("click", (e) => {
  const d = e.target.closest(".donebtn");
  if (d) { toggleIn(state.done, d.dataset.done); markStudy(); commit(); syncDone(); drawNav(); return; }
  const s = e.target.closest(".solvebtn");
  if (s) { toggleIn(state.solved, s.dataset.ex); markStudy(); commit(); syncSolved(); drawNav(); }
});
/* ---------- DSA problem list ---------- */
const probRows = $$(".prow");
let probFilter = "all";
function syncProb() {
  if (!probRows.length) return;
  probRows.forEach((li) => {
    const v = state.prob[li.dataset.p] || { d: 0, n: "" };
    $("input", li).checked = !!v.d;
    li.classList.toggle("isdone", !!v.d);
    const ta = $("textarea", li);
    if (document.activeElement !== ta && ta.value !== v.n) ta.value = v.n;
    const has = !!v.n.trim();
    $(".pnote", li).classList.toggle("has", has);
    $(".pnote summary", li).textContent = has ? "Your note" : "Add a note";
    li.hidden = !(probFilter === "all" || (probFilter === "todo" && !v.d) || (probFilter === "done" && v.d) || (probFilter === "notes" && has));
  });
  $$(".pgroup").forEach((g) => {
    const rows = $$(".prow", g);
    $("[data-pc]", g).textContent = `${rows.filter((x) => x.classList.contains("isdone")).length}/${rows.length}`;
    g.hidden = rows.every((x) => x.hidden);
  });
  $$(".ppart").forEach((p) => { p.hidden = $$(".pgroup", p).every((g) => g.hidden); });
  const n = probRows.filter((x) => x.classList.contains("isdone")).length;
  $("#pCount").textContent = n;
  $("#pBar").style.width = `${(n / probRows.length) * 100}%`;
  $("#pEmpty").hidden = probRows.some((x) => !x.hidden);
  $$("#pFilter button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === probFilter)));
}
function setProb(k, patch) {
  const old = state.prob[k] || { d: 0, n: "", at: 0 };
  state.prob[k] = { ...old, ...patch, at: Date.now() };
  if (!state.prob[k].d && !state.prob[k].n) state.prob[k].n = "";
  markStudy(); commit();
}
if (probRows.length) {
  const timers = {};
  const saveNote = (li) => {
    const k = li.dataset.p, v = $("textarea", li).value.slice(0, 4000);
    clearTimeout(timers[k]); delete timers[k];
    if (v === ((state.prob[k] || {}).n || "")) return;
    setProb(k, { n: v });
    $(".pnote", li).classList.toggle("has", !!v.trim());
  };
  const list = $("#dsa-problems");
  list.addEventListener("change", (e) => {
    const li = e.target.closest(".prow");
    if (!li) return;
    if (e.target.matches("input[type=checkbox]")) {
      setProb(li.dataset.p, { d: e.target.checked ? 1 : 0 });
      const y = li.getBoundingClientRect().top;
      const keep = probFilter; if (keep === "todo" || keep === "done") probFilter = "all";   /* don't make the row vanish under the finger */
      syncProb(); probFilter = keep; $$("#pFilter button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === keep)));
      if (keep !== "all") scrollBy(0, li.getBoundingClientRect().top - y);
      drawNav();
    } else if (e.target.matches("textarea")) { saveNote(li); }
  });
  list.addEventListener("input", (e) => {
    const li = e.target.closest(".prow");
    if (li && e.target.matches("textarea")) { clearTimeout(timers[li.dataset.p]); timers[li.dataset.p] = setTimeout(() => saveNote(li), 500); }
  });
  list.addEventListener("focusout", (e) => { if (e.target.matches("textarea")) { saveNote(e.target.closest(".prow")); $(".pnote summary", e.target.closest(".prow")).textContent = e.target.value.trim() ? "Your note" : "Add a note"; } });
  addEventListener("pagehide", () => Object.keys(timers).forEach((k) => saveNote(document.getElementById(k))));
  $("#pFilter").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { probFilter = b.dataset.f; syncProb(); } });
}

$$("article.topic").forEach((art) => {
  $$(".ex", art).forEach((ex, i) => {
    const h = $("h4", ex);
    if (!h) return;
    const head = document.createElement("div");
    head.className = "exhead";
    h.replaceWith(head);
    head.appendChild(h);
    const b = document.createElement("button");
    b.type = "button"; b.className = "solvebtn"; b.dataset.ex = `${art.id}:${i + 1}`;
    head.appendChild(b);
  });
});

$$("table.stack").forEach((tb) => {
  const heads = $$("thead th", tb).map((th) => th.textContent);
  $$("tbody tr", tb).forEach((tr) => $$("td", tr).forEach((td, i) => { td.dataset.l = heads[i] || ""; }));
});

/* ---------- section nav ---------- */
$$("article.topic").forEach((art) => {
  if (!byId[art.id]) return;
  const secs = $$(":scope > section", art).filter((s) => $("h2", s));
  if (!secs.length) return;
  const nav = document.createElement("nav");
  nav.className = "secnav";
  nav.setAttribute("aria-label", "Sections");
  secs.forEach((s, i) => {
    const h = $("h2", s);
    s.id = `${art.id}-s${i}`;
    const btn = document.createElement("button");
    btn.textContent = h.dataset.short || h.textContent;
    btn.addEventListener("click", () => s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
    nav.appendChild(btn);
  });
  ($(".tldr", art) || $("h1", art)).after(nav);
});

/* ---------- glossary underlines and tooltip ---------- */
function glossarize(root) {
  const skip = "pre,code,a,button,h1,h2,h3,h4,h5,summary,.term,.res,.lp,.crumb,.meta,.pager,.secnav,.links,th,.exhead,.conn,.mpath,#tip,script,style";
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue.trim() && !n.parentElement.closest(skip) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const used = new Map();
  for (const node of nodes) {
    const scopeEl = node.parentElement.closest("section,.tldr,.hook") || root;
    if (!used.has(scopeEl)) used.set(scopeEl, new Set());
    const seen = used.get(scopeEl);
    const text = node.nodeValue;
    let m, last = 0, frag = null;
    GRE.lastIndex = 0;
    while ((m = GRE.exec(text))) {
      const g = GK.get(m[1].toLowerCase());
      if (!g || seen.has(g.k)) continue;
      seen.add(g.k);
      frag = frag || document.createDocumentFragment();
      frag.append(text.slice(last, m.index));
      const span = document.createElement("span");
      span.className = "term"; span.tabIndex = 0; span.dataset.k = g.k; span.textContent = m[1];
      frag.append(span);
      last = m.index + m[1].length;
    }
    if (frag) { frag.append(text.slice(last)); node.replaceWith(frag); }
  }
}
const tip = $("#tip");
let tipFor = null, tipT = 0, shownAt = 0;
function showTip(el) {
  clearTimeout(tipT);
  const g = GK.get(el.dataset.k.toLowerCase());
  if (!g) return;
  if (tipFor) tipFor.classList.remove("open");
  if (tipFor !== el || tip.hidden) shownAt = Date.now();
  tipFor = el; el.classList.add("open");
  $("b", tip).textContent = g.k;
  $("span", tip).textContent = g.d;
  const old = $("a", tip); if (old) old.remove();
  const here = el.closest("article") && el.closest("article").id;
  const t = g.l && T.find((x) => x.id === g.l);
  if (t && here !== g.l) { const a = document.createElement("a"); a.href = U(t.id); a.textContent = `${t.r ? "Read" : "Coming:"} ${t.t} →`; tip.appendChild(a); }
  tip.hidden = false;
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12));
  let y = r.bottom + 8;
  if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 8);
  tip.style.left = x + "px"; tip.style.top = y + "px";
  el.setAttribute("aria-describedby", "tip");
}
function hideTip() { clearTimeout(tipT); tip.hidden = true; if (tipFor) { tipFor.classList.remove("open"); tipFor.removeAttribute("aria-describedby"); } tipFor = null; }
const hideSoon = () => { clearTimeout(tipT); tipT = setTimeout(hideTip, 220); };
document.addEventListener("mouseover", (e) => {
  const t = e.target.closest(".term");
  if (t) { showTip(t); return; }
  if (e.target.closest("#tip")) { clearTimeout(tipT); return; }
  if (tipFor) hideSoon();
});
document.addEventListener("focusin", (e) => { const t = e.target.closest(".term"); if (t) showTip(t); });
document.addEventListener("focusout", (e) => { if (e.target.closest(".term")) hideSoon(); });
document.addEventListener("click", (e) => {
  const t = e.target.closest(".term");
  if (t) { tipFor === t && !tip.hidden && Date.now() - shownAt > 450 ? hideTip() : showTip(t); return; }
  if (!e.target.closest("#tip")) hideTip();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideTip();
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("term")) { e.preventDefault(); showTip(e.target); }
});
addEventListener("scroll", () => { if (!tip.hidden) hideTip(); }, { passive: true });

/* ---------- code blocks: copy and try it ---------- */
const RUN_LANGS = { js: "js", python: "py", ts: "ts", jsx: "jsx", tsx: "tsx", sql: "sql" };
function wrapCode(code) {
  const pre = code.parentElement;
  const wrap = document.createElement("div");
  wrap.className = "cb";
  pre.replaceWith(wrap);
  wrap.appendChild(pre);
  const btns = document.createElement("div");
  btns.className = "cbtns";
  const lm = /language-(\w+)/.exec(code.className);
  const lang = lm && RUN_LANGS[lm[1]];
  if (lang && !code.hasAttribute("data-norun")) {
    const tryb = document.createElement("button");
    tryb.type = "button"; tryb.className = "try"; tryb.textContent = "Try it";
    tryb.addEventListener("click", () => Editor.load(code.textContent, lang));
    btns.appendChild(tryb);
  }
  const copy = document.createElement("button");
  copy.type = "button"; copy.textContent = "Copy";
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(code.textContent); copy.textContent = "Copied"; }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents(code);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      copy.textContent = "Selected, press Ctrl+C";
    }
    setTimeout(() => (copy.textContent = "Copy"), 1800);
  });
  btns.appendChild(copy);
  wrap.appendChild(btns);
}
const prepped = new WeakSet();
function prep(el) {
  if (!el || prepped.has(el) || !el.matches("article.topic") || !byId[el.id]) return;
  prepped.add(el);
  glossarize(el);
  $$("pre > code[class*=language-]", el).forEach(wrapCode);
  try {
    if (window.Prism && Prism.highlightElement) $$("code[class*=language-]:not(.language-text):not(.language-csv)", el).forEach((c) => Prism.highlightElement(c));
  } catch (e) {}
}

/* ---------- mobile menu ---------- */
const side = $("#side"), scrim = $("#scrim");
function closeMenu() { side.classList.remove("open"); scrim.classList.remove("open"); }
$("#menuBtn").addEventListener("click", () => { side.classList.add("open"); scrim.classList.add("open"); });
scrim.addEventListener("click", closeMenu);

/* ---------- code runner (runs in a Web Worker so loops can't freeze the page) ---------- */
function makeFmt() {
  const seen = new Set();
  const isId = (k) => /^[A-Za-z_$][\w$]*$/.test(k);
  const wrap = (o, items, c) => {
    const one = o + " " + items.join(", ") + " " + c;
    return one.length <= 72 && !one.includes("\n") ? one : o + "\n  " + items.map((s) => s.replace(/\n/g, "\n  ")).join(",\n  ") + "\n" + c;
  };
  function fmt(v, d, top) {
    const t = typeof v;
    if (t === "string") return top ? v : "'" + v.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n") + "'";
    if (t === "number") return Object.is(v, -0) ? "-0" : String(v);
    if (t === "bigint") return v + "n";
    if (t === "boolean" || v === undefined || v === null) return String(v);
    if (t === "symbol") return v.toString();
    if (t === "function") {
      if (/^class[\s{]/.test(Function.prototype.toString.call(v))) return "[class " + (v.name || "(anonymous)") + "]";
      return v.name ? "[Function: " + v.name + "]" : "[Function (anonymous)]";
    }
    if (v instanceof Error) return top || d === 0 ? v.name + ": " + v.message : "[" + v.name + ": " + v.message + "]";
    if (seen.has(v)) return "[Circular]";
    if (d > 2) return Array.isArray(v) ? "[Array]" : "[Object]";
    seen.add(v);
    try {
      if (Array.isArray(v)) return v.length ? wrap("[", Array.from(v, (x) => fmt(x, d + 1)), "]") : "[]";
      if (v instanceof Map) { const it = [...v].map(([k, x]) => fmt(k, d + 1) + " => " + fmt(x, d + 1)); return "Map(" + v.size + ") " + (it.length ? wrap("{", it, "}") : "{}"); }
      if (v instanceof Set) { const it = [...v].map((x) => fmt(x, d + 1)); return "Set(" + v.size + ") " + (it.length ? wrap("{", it, "}") : "{}"); }
      if (v instanceof Promise) return "Promise { … }";
      if (v instanceof Date) return isNaN(v) ? "Invalid Date" : v.toISOString();
      if (v instanceof RegExp) return String(v);
      const proto = Object.getPrototypeOf(v);
      const name = proto === null ? "[Object: null prototype] " : proto.constructor && proto.constructor.name && proto.constructor.name !== "Object" ? proto.constructor.name + " " : "";
      const it = Object.keys(v).map((k) => (isId(k) ? k : "'" + k + "'") + ": " + fmt(v[k], d + 1));
      Object.getOwnPropertySymbols(v).forEach((s) => it.push("[" + s.toString() + "]: " + fmt(v[s], d + 1)));
      return name + (it.length ? wrap("{", it, "}") : "{}");
    } finally { seen.delete(v); }
  }
  return fmt;
}
function prelude() {
  const fmt = makeFmt();
  const errText = (e) => (e instanceof Error ? e.name + ": " + e.message : fmt(e, 0));
  const send = (type, args) => postMessage({ type, text: args.map((a) => fmt(a, 0, true)).join(" ") });
  console.log = (...a) => send("log", a);
  console.info = console.log; console.debug = console.log; console.table = console.log;
  console.dir = (v) => send("log", [v]);
  console.warn = (...a) => send("warn", a);
  console.error = (...a) => send("err", a);
  const pending = new Set();
  const st = self.setTimeout.bind(self), ct = self.clearTimeout.bind(self), si = self.setInterval.bind(self), ci = self.clearInterval.bind(self);
  const ch = new MessageChannel();
  let checking = false;
  // idle = no timers left; wait a little longer before calling it done, because promise work that isn't a timer
  // (reading a Response body, streams) settles in its own tasks
  let quiet = 0;
  ch.port1.onmessage = () => { checking = false; if (pending.size !== 0) return; const mine = ++quiet;
    st(() => { if (mine === quiet && pending.size === 0) postMessage({ type: "done" }); }, 60); };
  const check = () => { quiet++; if (!checking) { checking = true; ch.port2.postMessage(0); } };
  self.setTimeout = (fn, ms, ...args) => { const id = st(() => { pending.delete(id); try { fn(...args); } finally { check(); } }, ms); pending.add(id); return id; };
  self.clearTimeout = (id) => { pending.delete(id); ct(id); check(); };
  self.setInterval = (fn, ms, ...args) => { const id = si(() => { try { fn(...args); } finally { check(); } }, ms); pending.add(id); return id; };
  self.clearInterval = (id) => { pending.delete(id); ci(id); check(); };
  self.onerror = (msg, src, line, col, err) => { postMessage({ type: "err", text: "Uncaught " + (err !== undefined && err !== null ? errText(err) : msg), line }); check(); return true; };
  self.onunhandledrejection = (e) => { e.preventDefault(); postMessage({ type: "err", text: "Uncaught (in promise) " + errText(e.reason) }); check(); };
  self.__shCheck = check;
}
const PRE = "const makeFmt = " + makeFmt.toString() + ";\n(" + prelude.toString() + ")();\n";
const PRE_LINES = PRE.split("\n").length - 1;
const STRICT = /^(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*(["'])use strict\1/;
const Runner = {
  wk: null, kill: 0, url: null,
  stop() { if (this.wk) { this.wk.terminate(); this.wk = null; } clearTimeout(this.kill); if (this.url) { URL.revokeObjectURL(this.url); this.url = null; } },
  run(code, out) {
    this.stop();
    const strict = STRICT.test(code);
    const src = (strict ? '"use strict";\n' : "") + PRE + code + "\n;self.__shCheck();\n";
    const off = PRE_LINES + (strict ? 1 : 0);
    const t0 = performance.now();
    let ended = false;
    const finish = (msg) => { if (ended) return; ended = true; out("fin", msg || `Finished in ${Math.round(performance.now() - t0)} ms`); this.stop(); };
    const lineNote = (line) => (line && line > off ? ` (line ${line - off})` : "");
    try {
      this.url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
      this.wk = new Worker(this.url);
    } catch (e) { out("err", "This page can't start the code runner here: " + e.message); return; }
    this.wk.onmessage = (e) => {
      const m = e.data || {};
      if (m.type === "done") return finish();
      let text = String(m.text);
      if (m.type === "err") {
        text += lineNote(m.line);
        if (/\b(process|setImmediate|require|module) is not defined/.test(text)) text += "\nThat's a Node-only feature. This editor runs in your browser.";
      }
      out(m.type, text);
    };
    this.wk.onerror = (e) => { e.preventDefault(); out("err", (e.message || "Uncaught error") + lineNote(e.lineno)); finish("Didn't run. Fix the error above and run again."); };
    this.kill = setTimeout(() => finish("Stopped after 6 seconds. Is there an infinite loop, or a timer that never stops?"), 6000);
  },
};

/* ---------- Python runner (Pyodide in a Web Worker) ---------- */
const PY_BASE = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";
function pyWorker() {
  self.importScripts(BASE + "pyodide.js");
  const boot = loadPyodide({ indexURL: BASE, stdout: (t) => postMessage({ type: "log", text: t }), stderr: (t) => postMessage({ type: "err", text: t }) });
  boot.then(() => postMessage({ type: "ready" }), (e) => postMessage({ type: "fatal", text: String((e && e.message) || e) }));
  self.onmessage = async (e) => {
    let py;
    try { py = await boot; } catch (err) { return; }
    const g = py.globals.get("dict")();
    g.set("__name__", "__main__");
    try {
      await py.loadPackagesFromImports(e.data, { messageCallback: (m) => postMessage({ type: "info", text: m }), errorCallback: (m) => postMessage({ type: "err", text: m }) });
      await py.runPythonAsync("async def __sh_arun(c):\n    return await c\n", { globals: g });
      await py.runPythonAsync(e.data, { globals: g });
    } catch (err) {
      postMessage({ type: "pyerr", text: String((err && err.message) || err) });
    }
    try { g.destroy(); } catch (_) {}
    postMessage({ type: "done" });
  };
}
const PY_SRC = "const BASE = " + JSON.stringify(PY_BASE) + ";\n(" + pyWorker.toString() + ")();";
const PyRunner = {
  wk: null, url: null, ready: false, kill: 0, cur: null,
  reset() { if (this.wk) this.wk.terminate(); this.wk = null; this.ready = false; if (this.url) URL.revokeObjectURL(this.url); this.url = null; clearTimeout(this.kill); },
  finish(cur, msg, hard) {
    if (cur.ended) return;
    cur.ended = true; clearTimeout(this.kill);
    cur.out("fin", msg || `Finished in ${Math.round(performance.now() - cur.t0)} ms`);
    if (hard) this.reset();
  },
  start(cur) {
    cur.t0 = performance.now();
    clearTimeout(this.kill);
    this.kill = setTimeout(() => this.finish(cur, "Stopped after 10 seconds. Is there an infinite loop?", true), 10000);
  },
  run(code, out) {
    if (this.cur && !this.cur.ended) this.reset();
    const cur = (this.cur = { out, ended: false, t0: 0, waiting: false });
    if (!this.wk) {
      try {
        this.url = URL.createObjectURL(new Blob([PY_SRC], { type: "text/javascript" }));
        this.wk = new Worker(this.url);
      } catch (e) { out("err", "This page can't start the Python runner here: " + e.message); return; }
      this.wk.onmessage = (e) => this.onmsg(e.data || {});
      this.wk.onerror = (e) => { e.preventDefault(); if (this.cur) { this.cur.out("err", "Couldn't load Python: " + (e.message || "the runner failed to start")); this.finish(this.cur, "Didn't run", true); } };
    }
    if (this.ready) this.start(cur);
    else { cur.waiting = true; out("info", "Loading Python in your browser (about 10 MB, first run only)…"); }
    this.wk.postMessage(code.replace(/\basyncio\.run\(/g, "await __sh_arun("));
  },
  onmsg(m) {
    const cur = this.cur;
    if (m.type === "ready") { this.ready = true; if (cur && cur.waiting) { cur.waiting = false; this.start(cur); } return; }
    if (!cur || cur.ended) return;
    if (m.type === "fatal") { cur.out("err", "Couldn't load Python here: " + m.text); this.finish(cur, "Didn't run", true); return; }
    if (m.type === "done") { this.finish(cur); return; }
    if (m.type === "pyerr") {
      const lines = m.text.trim().split("\n");
      const at = [...m.text.matchAll(/File "<exec>", line (\d+)/g)].pop();
      cur.out("err", lines[lines.length - 1] + (at ? ` (line ${at[1]})` : ""));
      return;
    }
    cur.out(m.type === "err" ? "err" : "", m.text);
  },
};

/* ---------- TypeScript and React: sucrase compiles them in the browser (loaded on first use) ---------- */
let sucraseP = null;
function loadSucrase() {
  // sucrase.js is served from the site root and is loaded the first time TypeScript or React runs
  if (!sucraseP) sucraseP = new Promise((res, rej) => {
    if (window.SHSucrase) return res(window.SHSucrase);
    const tag = document.createElement("script");
    tag.src = "/sucrase.js";
    tag.onload = () => (window.SHSucrase ? res(window.SHSucrase) : rej(new Error("the compiler didn't start")));
    tag.onerror = () => rej(new Error("couldn't load sucrase.js"));
    document.head.appendChild(tag);
  }).catch((e) => { sucraseP = null; throw e; });
  return sucraseP;
}
const TsRunner = {
  async run(code, out) {
    let sx, js;
    try { sx = await loadSucrase(); } catch (e) { out("err", "Couldn't load the TypeScript compiler here: " + e.message); out("fin", "Didn't run"); return; }
    try { js = sx.transform(code, { transforms: ["typescript"], disableESTransforms: true }).code; }
    catch (e) { out("err", "SyntaxError: " + e.message); out("fin", "Didn't run. Fix the error above and run again."); return; }
    Runner.run(js, out);
  },
};

/* React: the same demo harness as the checker (render, click, type...), in a sandboxed live preview */
const NPM = "https://cdn.jsdelivr.net/npm/";
const REACT_FILES = [
  ["scheduler", "scheduler@0.28.0/cjs/scheduler.development.js"],
  ["react", "react@19.3.1/cjs/react.development.js"],
  ["react-dom", "react-dom@19.3.1/cjs/react-dom.development.js"],
  ["react-dom/client", "react-dom@19.3.1/cjs/react-dom-client.development.js"],
];
let reactSrcP = null;
function loadReactSrc() {
  if (!reactSrcP) reactSrcP = Promise.all(REACT_FILES.map(([n, f]) => fetch(NPM + f).then((r) => { if (!r.ok) throw new Error(f + ": HTTP " + r.status); return r.text(); }).then((t) => [n, t])))
    .catch((e) => { reactSrcP = null; throw e; });
  return reactSrcP;
}
const HARNESS_SRC = "/* Shared React demo harness. The same source runs in Node (jsdom, for tools/check.py)\n   and in the browser editor's preview frame, so outputs match.\n   makeHarness({ React, ReactDOMClient, document, host, onUncaught }) returns the helpers\n   available inside every jsx/tsx example: render, click, type, clear, select, wait, text, html, unmount, act. */\nfunction makeHarness(env) {\n  const { React, ReactDOMClient, document, host, onUncaught } = env;\n  const act = React.act;\n  let root = null, box = null;\n  const need = () => { if (!box) throw new Error(\"Call render(<App />) first\"); };\n  const own = (el) => el.textContent.replace(/\\s+/g, \" \").trim();\n  function render(el) {\n    if (root) { const r = root; act(() => r.unmount()); }\n    host.innerHTML = \"\";\n    box = document.createElement(\"div\");\n    host.appendChild(box);\n    root = ReactDOMClient.createRoot(box, {\n      onCaughtError() {},\n      onUncaughtError(e) { onUncaught(e); },\n      onRecoverableError() {},\n    });\n    act(() => root.render(el));\n    return box;\n  }\n  function find(target) {\n    need();\n    if (typeof target !== \"string\") return target;\n    const all = [...box.querySelectorAll(\"*\")];\n    const clickable = (el) => el.tagName === \"BUTTON\" || el.tagName === \"A\" || el.getAttribute(\"role\") === \"button\" || el.tagName === \"SUMMARY\";\n    let m = all.filter((el) => clickable(el) && own(el) === target);\n    if (!m.length) m = all.filter((el) => el.tagName === \"INPUT\" && /^(submit|button|reset)$/.test(el.type) && el.value === target);\n    if (!m.length) m = all.filter((el) => (el.tagName === \"INPUT\" && (el.type === \"checkbox\" || el.type === \"radio\")) && fieldLabel(el) === target);\n    if (!m.length) m = all.filter((el) => own(el) === target && ![...el.children].some((c) => own(c) === target));\n    if (m.length) return m[0];\n    let el = null;\n    try { el = box.querySelector(target); } catch (e) {}\n    if (el) return el;\n    throw new Error(`Nothing on screen matches \"${target}\"`);\n  }\n  function fieldLabel(el) {\n    if (el.id) { const l = box.querySelector(`label[for=\"${el.id}\"]`); if (l) return own(l); }\n    const l = el.closest(\"label\");\n    return l ? own(l) : \"\";\n  }\n  function field(target) {\n    need();\n    if (typeof target !== \"string\") return target;\n    const fields = [...box.querySelectorAll(\"input, textarea, select\")];\n    const hit = fields.find((el) => fieldLabel(el) === target) ||\n      fields.find((el) => fieldLabel(el).startsWith(target)) ||\n      fields.find((el) => el.getAttribute(\"placeholder\") === target || el.getAttribute(\"aria-label\") === target || el.getAttribute(\"name\") === target);\n    if (hit) return hit;\n    let el = null;\n    try { el = box.querySelector(target); } catch (e) {}\n    if (el) return el;\n    throw new Error(`No input matches \"${target}\"`);\n  }\n  function setValue(el, v) {\n    const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), \"value\");\n    d.set.call(el, v);\n  }\n  function click(target) {\n    const el = find(target);\n    act(() => { el.dispatchEvent(new el.ownerDocument.defaultView.MouseEvent(\"click\", { bubbles: true, cancelable: true })); });\n  }\n  function type(target, textToType) {\n    const el = field(target);\n    const W = el.ownerDocument.defaultView;\n    for (const ch of String(textToType)) {\n      act(() => { setValue(el, el.value + ch); el.dispatchEvent(new W.Event(\"input\", { bubbles: true })); });\n    }\n  }\n  function clear(target) {\n    const el = field(target);\n    const W = el.ownerDocument.defaultView;\n    act(() => { setValue(el, \"\"); el.dispatchEvent(new W.Event(\"input\", { bubbles: true })); });\n  }\n  function select(target, value) {\n    const el = field(target);\n    const W = el.ownerDocument.defaultView;\n    act(() => { setValue(el, value); el.dispatchEvent(new W.Event(\"change\", { bubbles: true })); });\n  }\n  async function wait(ms = 0) {\n    await act(async () => { await new Promise((r) => setTimeout(r, ms)); });\n  }\n  const pick = (sel) => { need(); if (!sel) return box; const el = box.querySelector(sel); if (!el) throw new Error(`Nothing on screen matches \"${sel}\"`); return el; };\n  const text = (sel) => own(pick(sel));\n  const html = (sel) => pick(sel).innerHTML;\n  function unmount() { if (root) { const r = root; act(() => r.unmount()); root = null; } }\n  return { render, click, type, clear, select, wait, text, html, unmount, act };\n}\nif (typeof module !== \"undefined\") module.exports = { makeHarness };\n";
const noClose = (t) => t.replace(/<\/script/gi, "<\\/script");
function frameBridge() {
  const fmt = makeFmt();
  const post = (type, text) => parent.postMessage({ sh: TOKEN, type, text }, "*");
  const send = (type, args) => post(type, args.map((a) => fmt(a, 0, true)).join(" "));
  console.log = (...a) => send("log", a);
  console.info = console.log; console.debug = console.log; console.table = console.log;
  console.dir = (v) => send("log", [v]);
  console.warn = (...a) => send("warn", a);
  console.error = (...a) => send("err", a);
  const errText = (e) => (e && typeof e === "object" && "message" in e ? (e.name || "Error") + ": " + e.message : String(e));
  window.onerror = (msg, src, line, col, err) => { post("err", "Uncaught " + (err ? errText(err) : msg)); return true; };
  window.onunhandledrejection = (e) => { e.preventDefault(); post("err", "Uncaught (in promise) " + errText(e.reason)); };
  {
    const mk = () => { const m = new Map(); return { getItem: (k) => (m.has(String(k)) ? m.get(String(k)) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(String(k)); }, clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
    try { Object.defineProperty(window, "localStorage", { value: mk(), configurable: true }); Object.defineProperty(window, "sessionStorage", { value: mk(), configurable: true }); } catch (_) {}
  }
  window.__shPost = post; window.__shErrText = errText;
}
function frameDoc(js, token, mods) {
  const cs = getComputedStyle(document.documentElement);
  const v = (n, d) => (cs.getPropertyValue(n) || "").trim() || d;
  const tag = (code) => "<scr" + "ipt>" + noClose(code) + "</scr" + "ipt>";
  const boot = "var process = { env: { NODE_ENV: 'development' } }; var IS_REACT_ACT_ENVIRONMENT = true;\n" +
    "var __shSrc = {}, __shMods = {};\nfunction __shDef(n, f) { __shSrc[n] = f; }\n" +
    "function require(n) { if (__shMods[n]) return __shMods[n].exports; var f = __shSrc[n]; if (!f) throw new Error('Cannot import \"' + n + '\" in this editor (only react and react-dom)'); var m = { exports: {} }; __shMods[n] = m; f(m, m.exports, require); return m.exports; }\n" +
    "var TOKEN = " + JSON.stringify(token) + ";\nvar makeFmt = " + makeFmt.toString() + ";\n(" + frameBridge.toString() + ")();";
  const H = "render, click, type, clear, select, wait, text, html, unmount, act";
  const user = "window.__shStarted = true;\n(async function (require, exports, module, React, " + H + ") {\n" + js +
    "\n})(require, {}, { exports: {} }, __shR, " + H.split(", ").map((k) => "__shH." + k).join(", ") +
    ").then(function () { __shPost('done'); }, function (e) { __shPost('err', __shErrText(e)); __shPost('done', 'fail'); });";
  return "<!doctype html><html><head><meta charset='utf-8'><style>body{margin:12px;font:15px/1.5 Inter,system-ui,sans-serif;color:" + v("--ink", "#222") +
    ";background:" + v("--p1", "#fff") + "}button,input,select,textarea{font:inherit}button{padding:4px 12px;margin:2px;cursor:pointer}input,select,textarea{padding:4px 8px;margin:2px}</style></head><body><div id='host'></div>" +
    tag(boot) + mods.map(([n, src]) => tag("__shDef(" + JSON.stringify(n) + ", function (module, exports, require) {\n" + src + "\n});")).join("") +
    tag(HARNESS_SRC + "\nvar __shR = require('react');\nvar __shH = makeHarness({ React: __shR, ReactDOMClient: require('react-dom/client'), document: document, host: document.getElementById('host'), onUncaught: function (e) { __shPost('err', 'Uncaught ' + __shErrText(e)); } });") +
    tag(user) + tag("if (!window.__shStarted) __shPost('done', 'fail');") + "</body></html>";
}
const ReactRunner = {
  frame: null, kill: 0, token: "", cur: null,
  stop() { clearTimeout(this.kill); if (this.frame) { this.frame.remove(); this.frame = null; } this.token = ""; const h = $("#edPrev"); if (h) h.textContent = ""; },
  async run(code, out, lang) {
    this.stop();
    const token = (this.token = Math.random().toString(36).slice(2));
    const cur = (this.cur = { out, ended: false, t0: performance.now() });
    const finish = (msg) => { if (cur.ended) return; cur.ended = true; clearTimeout(this.kill); out("fin", msg || `Finished in ${Math.round(performance.now() - cur.t0)} ms. The preview stays live, so you can click around in it.`); };
    cur.finish = finish;
    if (!reactSrcP) out("info", "Loading React in your browser (first run only)…");
    let sx, mods;
    try { [sx, mods] = await Promise.all([loadSucrase(), loadReactSrc()]); }
    catch (e) { out("err", "Couldn't load React here: " + e.message); return finish("Didn't run"); }
    if (this.token !== token) return;
    let js;
    try { js = sx.transform(code, { transforms: lang === "tsx" ? ["typescript", "jsx", "imports"] : ["jsx", "imports"], jsxRuntime: "classic", production: true, disableESTransforms: true }).code; }
    catch (e) { out("err", "SyntaxError: " + e.message); return finish("Didn't run. Fix the error above and run again."); }
    const f = document.createElement("iframe");
    f.title = "Preview of your component";
    f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals");
    f.srcdoc = frameDoc(js, token, mods);
    this.frame = f;
    $("#edPrev").appendChild(f);
    cur.t0 = performance.now();
    this.kill = setTimeout(() => { finish("Stopped after 8 seconds. Is something rendering or looping forever?"); this.stop(); }, 8000);
  },
};
addEventListener("message", (e) => {
  const R = ReactRunner, m = e.data;
  if (!m || !R.token || m.sh !== R.token || !R.frame || e.source !== R.frame.contentWindow || !R.cur) return;
  if (m.type === "done") { R.cur.finish(m.text === "fail" ? "Didn't finish: see the error above." : ""); return; }
  R.cur.out(m.type, String(m.text));
});

/* ---------- SQL runner: PGlite (real Postgres compiled to WebAssembly) in a module worker ---------- */
const PGLITE_URL = "https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.3/dist/index.js";
const SQL_LIB = "/* Shared SQL helpers for the checker (Node + PGlite) and the browser editor (worker + PGlite).\n   Statements run one at a time like `psql -X -q -f`, so a failing statement prints its error\n   and the next one still runs. Result sets print in psql's aligned format. */\nfunction shSqlSplit(src) {\n  const out = [];\n  let i = 0, start = 0, depth = 0;\n  const n = src.length;\n  while (i < n) {\n    const c = src[i], d = src[i + 1];\n    if (c === \"-\" && d === \"-\") { while (i < n && src[i] !== \"\\n\") i++; continue; }\n    if (c === \"/\" && d === \"*\") {\n      depth = 1; i += 2;\n      while (i < n && depth) { if (src[i] === \"/\" && src[i + 1] === \"*\") { depth++; i += 2; } else if (src[i] === \"*\" && src[i + 1] === \"/\") { depth--; i += 2; } else i++; }\n      continue;\n    }\n    if (c === \"'\" ) {\n      const esc = i > 0 && /[eE]/.test(src[i - 1]) && (i < 2 || !/\\w/.test(src[i - 2]));\n      i++;\n      while (i < n) {\n        if (esc && src[i] === \"\\\\\") { i += 2; continue; }\n        if (src[i] === \"'\") { if (src[i + 1] === \"'\") { i += 2; continue; } i++; break; }\n        i++;\n      }\n      continue;\n    }\n    if (c === '\"') { i++; while (i < n) { if (src[i] === '\"') { if (src[i + 1] === '\"') { i += 2; continue; } i++; break; } i++; } continue; }\n    if (c === \"$\") {\n      const m = /^\\$([A-Za-z_][A-Za-z_0-9]*)?\\$/.exec(src.slice(i));\n      if (m && !(i > 0 && /[\\w$]/.test(src[i - 1]))) {\n        const tag = m[0]; const end = src.indexOf(tag, i + tag.length);\n        i = end < 0 ? n : end + tag.length;\n        continue;\n      }\n    }\n    if (c === \";\") { out.push(src.slice(start, i + 1)); start = i + 1; }\n    i++;\n  }\n  out.push(src.slice(start));\n  const meaningful = (s) => s.replace(/--[^\\n]*/g, \"\").replace(/\\/\\*[\\s\\S]*?\\*\\//g, \"\").replace(/;/g, \"\").trim();\n  return out.filter((s) => meaningful(s)).map((s) => s.trim());\n}\n\nconst SH_NUMERIC_OIDS = new Set([20, 21, 23, 26, 28, 29, 700, 701, 790, 1700, 5069]);\nfunction shSqlTable(fields, rows) {\n  const names = fields.map((f) => f.name);\n  const right = fields.map((f) => SH_NUMERIC_OIDS.has(f.dataTypeID));\n  const cells = rows.map((r) => fields.map((f, j) => { const v = Array.isArray(r) ? r[j] : r[f.name]; return v === null || v === undefined ? \"\" : String(v); }));\n  const len = (s) => [...s].length;\n  const w = names.map((h, j) => Math.max(len(h), ...cells.map((r) => len(r[j]))));\n  const pad = (s, width, how) => {\n    const gap = width - len(s);\n    if (how === \"r\") return \" \".repeat(gap) + s;\n    if (how === \"c\") { const a = Math.floor(gap / 2); return \" \".repeat(a) + s + \" \".repeat(gap - a); }\n    return s + \" \".repeat(gap);\n  };\n  const line = (vals, how) => (\" \" + vals.map((v, j) => pad(v, w[j], how(j))).join(\" | \")).replace(/\\s+$/, \"\");\n  const lines = [line(names, () => \"c\"), w.map((x) => \"-\".repeat(x + 2)).join(\"+\")];\n  cells.forEach((r) => lines.push(line(r, (j) => (right[j] ? \"r\" : \"l\"))));\n  lines.push(rows.length === 1 ? \"(1 row)\" : `(${rows.length} rows)`);\n  return lines.join(\"\\n\") + \"\\n\";\n}\n\nasync function shSqlRun(db, src, parsers, emit) {\n  for (const stmt of shSqlSplit(src)) {\n    try {\n      const res = await db.exec(stmt, { parsers, rowMode: \"array\" });\n      for (const r of res) if (r.fields && r.fields.length) emit(\"log\", shSqlTable(r.fields, r.rows));\n    } catch (e) {\n      let msg = \"ERROR:  \" + (e && e.message ? e.message : String(e));\n      if (e && e.detail) msg += \"\\nDETAIL:  \" + e.detail;\n      if (e && e.hint) msg += \"\\nHINT:  \" + e.hint;\n      emit(\"err\", msg);\n    }\n  }\n}\n\nconst SH_SQL_RESET = `DO $sh$ DECLARE r record; BEGIN\n  FOR r IN SELECT nspname FROM pg_namespace WHERE nspname NOT IN ('pg_catalog', 'information_schema') AND nspname NOT LIKE 'pg\\\\_%' LOOP\n    EXECUTE format('DROP SCHEMA %I CASCADE', r.nspname);\n  END LOOP;\n  FOR r IN SELECT rolname FROM pg_roles WHERE rolname NOT LIKE 'pg\\\\_%' AND rolname <> current_user LOOP\n    EXECUTE format('DROP OWNED BY %I CASCADE', r.rolname);\n    EXECUTE format('DROP ROLE %I', r.rolname);\n  END LOOP;\n  CREATE SCHEMA public;\nEND $sh$;`;\nasync function shSqlReset(db) {\n  try { await db.exec(\"ROLLBACK;\"); } catch (e) {}\n  try { await db.exec(\"DISCARD ALL;\"); } catch (e) {}\n  await db.exec(SH_SQL_RESET);\n}\nasync function shSqlParsers(db) {\n  const t = await db.query(\"select oid from pg_type\");\n  const p = {};\n  for (const r of t.rows) p[r.oid] = (x) => x;\n  return p;\n}\n";
const SQL_SRC = "import { PGlite } from " + JSON.stringify(PGLITE_URL) + ";\n" + SQL_LIB + "\n" +
  "let db, parsers;\nconst boot = (async () => { db = new PGlite(); await db.waitReady; parsers = await shSqlParsers(db); })();\n" +
  "boot.then(() => postMessage({ type: 'ready' }), (e) => postMessage({ type: 'fatal', text: String((e && e.message) || e) }));\n" +
  "self.onmessage = async (e) => {\n  try { await boot; } catch (err) { return; }\n" +
  "  try { await shSqlReset(db); } catch (err) { postMessage({ type: 'err', text: 'Could not reset the database: ' + err.message }); }\n" +
  "  await shSqlRun(db, e.data, parsers, (type, text) => postMessage({ type: type === 'log' ? 'sql' : 'err', text: text.replace(/\\n$/, '') }));\n" +
  "  postMessage({ type: 'done' });\n};\n";
const SqlRunner = {
  wk: null, url: null, ready: false, kill: 0, cur: null,
  reset() { if (this.wk) this.wk.terminate(); this.wk = null; this.ready = false; if (this.url) URL.revokeObjectURL(this.url); this.url = null; clearTimeout(this.kill); },
  finish(cur, msg, hard) { if (cur.ended) return; cur.ended = true; clearTimeout(this.kill); cur.out("fin", msg || `Finished in ${Math.round(performance.now() - cur.t0)} ms`); if (hard) this.reset(); },
  start(cur) { cur.t0 = performance.now(); clearTimeout(this.kill); this.kill = setTimeout(() => this.finish(cur, "Stopped after 15 seconds. Is a query running forever?", true), 15000); },
  run(code, out) {
    if (this.cur && !this.cur.ended) this.reset();
    const cur = (this.cur = { out, ended: false, t0: 0, waiting: false });
    if (!this.wk) {
      try {
        this.url = URL.createObjectURL(new Blob([SQL_SRC], { type: "text/javascript" }));
        this.wk = new Worker(this.url, { type: "module" });
      } catch (e) { out("err", "This page can't start the SQL runner here: " + e.message); return; }
      this.wk.onmessage = (e) => this.onmsg(e.data || {});
      this.wk.onerror = (e) => { e.preventDefault(); if (this.cur) { this.cur.out("err", "Couldn't load Postgres: " + (e.message || "the runner failed to start")); this.finish(this.cur, "Didn't run", true); } };
    }
    if (this.ready) this.start(cur);
    else { cur.waiting = true; out("info", "Starting Postgres in your browser (a few MB, first run only)…"); }
    this.wk.postMessage(code);
  },
  onmsg(m) {
    const cur = this.cur;
    if (m.type === "ready") { this.ready = true; if (cur && cur.waiting) { cur.waiting = false; this.start(cur); } return; }
    if (!cur || cur.ended) return;
    if (m.type === "fatal") { cur.out("err", "Couldn't start Postgres here: " + m.text); this.finish(cur, "Didn't run", true); return; }
    if (m.type === "done") { this.finish(cur); return; }
    cur.out(m.type, m.text);
  },
};

/* ---------- editor drawer ---------- */
const Editor = (() => {
  const ed = $("#ed"), outEl = $("#edOut"), notes = $("#edNotes"), ta = $("#edText");
  let cm = null, key = null, at = 0, touched = false, suppress = false, lt = 0, rt = 0, built = false, lang = "js";
  const getCode = () => (cm ? cm.getValue() : ta.value);
  const setCode = (v, undoable) => {
    suppress = true;
    if (cm) { if (undoable) cm.replaceRange(v, { line: 0, ch: 0 }, { line: cm.lastLine() }); else { cm.setValue(v); cm.clearHistory(); } }
    else ta.value = v;
    suppress = false;
  };
  const nameOf = (k) => { const t = T.find((x) => x.id === k); return t ? t.t : "General"; };
  const LANG = {
    js: { mode: "javascript", c: "//", tab: 2 }, ts: { mode: "text/typescript", c: "//", tab: 2 },
    jsx: { mode: "text/jsx", c: "//", tab: 2 }, tsx: { mode: "text/typescript-jsx", c: "//", tab: 2 },
    py: { mode: "python", c: "#", tab: 4 }, sql: { mode: "text/x-pgsql", c: "--", tab: 2 },
  };
  const defLang = (k) => {
    const t = T.find((x) => x.id === k);
    if (!t) return "js";
    if (t.id === "ts-react") return "tsx";
    if (t.s === "react") return "jsx";
    if (t.s === "ts") return "ts";
    if (t.s === "db") return t.id === "redis-caching" ? "py" : "sql";
    return ["py", "fa", "dsa", "lld", "hld", "sec", "ai"].includes(t.s) ? "py" : "js";
  };
  const starter = (k, l) => { const c = (LANG[l] || LANG.js).c; return `${c} Scratchpad for ${nameOf(k)}.\n${c} Write code here and press Run (Ctrl + Enter). It saves automatically.\n\n`; };
  function setLang(l) {
    const was = lang; lang = LANG[l] ? l : "js";
    const L = LANG[lang];
    $("#edLang").value = lang;
    if (cm) { cm.setOption("mode", L.mode); cm.setOption("indentUnit", L.tab); cm.setOption("tabSize", L.tab); }
    const react = lang === "jsx" || lang === "tsx";
    $("#edPrev").hidden = !react;
    if (!react) ReactRunner.stop();
    if (key && was !== lang && getCode() === starter(key, was)) setCode(starter(key, lang));
  }
  const badge = (t) => { $("#edSave").textContent = t; };
  function out(type, text) {
    const d = document.createElement("div");
    d.className = type === "log" || !type ? "" : type;
    d.textContent = text;
    outEl.appendChild(d);
    outEl.scrollTop = outEl.scrollHeight;
  }
  const clearOut = () => { outEl.textContent = ""; };
  function build() {
    if (built) return; built = true;
    if (window.CodeMirror) {
      try {
        const run = () => runNow();
        cm = CodeMirror.fromTextArea(ta, {
          mode: "javascript", lineNumbers: true, tabSize: 2, indentUnit: 2, autoCloseBrackets: true, matchBrackets: true,
          extraKeys: { "Ctrl-Enter": run, "Cmd-Enter": run, Tab: (c) => c.execCommand(c.somethingSelected() ? "indentMore" : "insertSoftTab"), "Shift-Tab": "indentLess" },
        });
        cm.on("change", edited);
      } catch (e) { cm = null; }
    }
    if (!cm) {
      ta.addEventListener("input", edited);
      ta.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runNow(); }
        if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); edited(); }
      });
    }
    notes.addEventListener("input", edited);
  }
  function saveLocal() { try { localStorage.setItem("studyhub.code." + key, JSON.stringify({ code: getCode(), notes: notes.value, at, lang })); } catch (e) {} }
  function saveRemote() {
    if (!Sync.db || !Sync.ready || !touched) return;
    const body = { code: getCode(), notes: notes.value, at, lang };
    if (JSON.stringify(body).length > 200000) { badge("Too long to save to your account, saved in this browser"); return; }
    write(Sync.base + "/code-" + key, body);
  }
  function edited() {
    if (suppress) return;
    touched = true; at = Date.now();
    badge("Saving…");
    clearTimeout(lt); lt = setTimeout(() => { saveLocal(); badge(Sync.db && Sync.ready ? "Saved to your account" : "Saved in this browser"); }, 400);
    clearTimeout(rt); rt = setTimeout(saveRemote, 2000);
  }
  function flush() { if (!key || !touched) return; clearTimeout(lt); clearTimeout(rt); saveLocal(); saveRemote(); }
  function loadPad(k) {
    flush();
    key = k; touched = false;
    let d = null;
    try { d = JSON.parse(localStorage.getItem("studyhub.code." + k) || "null"); } catch (e) {}
    setLang(d && LANG[d.lang] ? d.lang : defLang(k));
    setCode(d && typeof d.code === "string" ? d.code : starter(k, lang));
    suppress = true; notes.value = d && typeof d.notes === "string" ? d.notes : ""; suppress = false;
    at = d ? Number(d.at) || 0 : 0;
    $("#edTopic").textContent = "Scratchpad: " + nameOf(k);
    badge("Saved automatically");
    if (Sync.db && Sync.ready) {
      Sync.db.doc(Sync.base + "/code-" + k).get().then((snap) => {
        if (key !== k || touched || !snap.exists) return;
        const r = snap.data() || {};
        if ((Number(r.at) || 0) > at) {
          if (LANG[r.lang]) setLang(r.lang);
          setCode(typeof r.code === "string" ? r.code : "");
          suppress = true; notes.value = typeof r.notes === "string" ? r.notes : ""; suppress = false;
          at = Number(r.at) || 0; saveLocal();
        }
      }).catch(() => {});
    }
  }
  const padKey = () => (byId[PAGE] ? PAGE : "general");
  function open(tab) {
    ed.hidden = false; document.body.classList.add("ed-open");
    build();
    if (padKey() !== key) loadPad(padKey());
    setTab(tab || "code");
    if (cm) { cm.refresh(); if ((tab || "code") === "code") cm.focus(); }
  }
  function close() { flush(); ed.hidden = true; document.body.classList.remove("ed-open"); $("#edOpen").focus(); }
  function setTab(t) {
    $("#tabCode").setAttribute("aria-selected", String(t === "code"));
    $("#tabNotes").setAttribute("aria-selected", String(t === "notes"));
    $("#paneCode").hidden = t !== "code"; $("#paneNotes").hidden = t !== "notes";
    if (t === "notes") notes.focus(); else if (cm) cm.refresh();
  }
  function runNow() {
    clearOut();
    const runner = { py: PyRunner, sql: SqlRunner, ts: TsRunner, jsx: ReactRunner, tsx: ReactRunner }[lang] || Runner;
    runner.run(getCode(), out, lang);
    if (markStudy()) { commit(); drawJourney(); }
  }
  $("#edOpen").addEventListener("click", () => open());
  $("#edClose").addEventListener("click", close);
  $("#tabCode").addEventListener("click", () => setTab("code"));
  $("#tabNotes").addEventListener("click", () => setTab("notes"));
  $("#edRun").addEventListener("click", runNow);
  $("#edClearOut").addEventListener("click", clearOut);
  $("#edLang").addEventListener("change", (e) => { setLang(e.target.value); edited(); if (cm) cm.focus(); });
  let wipeArm = 0;
  $("#edWipe").addEventListener("click", (e) => {
    const b = e.currentTarget;
    if (!wipeArm) { b.textContent = "Click again to clear"; wipeArm = setTimeout(() => { wipeArm = 0; b.textContent = "Clear code"; }, 3000); return; }
    clearTimeout(wipeArm); wipeArm = 0; b.textContent = "Clear code";
    setCode("", true); edited(); if (cm) cm.focus();
  });
  addEventListener("pagehide", () => { flush(); try { sessionStorage.setItem("studyhub.edOpen", ed.hidden ? "" : "1"); } catch (e) {} });
  document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
  return {
    open() { open(); },
    follow() { if (!ed.hidden && padKey() !== key) loadPad(padKey()); },
    load(code, l) {
      open("code");
      setLang(l || "js");
      setCode(code, true); edited();
      clearOut(); out("info", "Example loaded. Predict the output first, then press Run. Ctrl + Z brings back what you had before.");
    },
  };
})();

/* ---------- event loop stepper ---------- */
const P = [
 { name: "Promise vs setTimeout",
   code: ['console.log("script start");', 'setTimeout(() => console.log("timeout"), 0);', "Promise.resolve()", '  .then(() => console.log("promise 1"))', '  .then(() => console.log("promise 2"));', 'console.log("script end");'],
   f: [
    { l: 0, t: ["run script"], n: "The whole script is the first task. The event loop picks it up and starts running it on the call stack." },
    { l: 1, st: ["script", "console.log"], o: "script start", n: "Plain synchronous code runs immediately on the call stack." },
    { l: 2, st: ["script", "setTimeout"], w: ["timer 0 ms → timeout cb"], n: "setTimeout hands the callback to the browser's timer and returns at once. JavaScript doesn't wait for it." },
    { l: 4, st: ["script", ".then"], w: ["timer 0 ms → timeout cb"], m: ["promise 1 cb"], n: "The promise is already resolved, so the first .then callback goes straight to the microtask queue. The second .then hangs off a promise that isn't resolved yet, so nothing is queued for it." },
    { l: 6, st: ["script", "console.log"], w: ["timer 0 ms → timeout cb"], m: ["promise 1 cb"], o: "script end", n: "Still the same task. The script runs to the end before anything queued can start." },
    { l: 0, m: ["promise 1 cb"], t: ["timeout cb"], n: "The script task is done and the stack is empty. The timer has finished, so its callback waits in the task queue. But first, the loop empties the microtask queue." },
    { l: 4, st: ["promise 1 cb"], t: ["timeout cb"], o: "promise 1", n: "The first microtask runs." },
    { l: 5, m: ["promise 2 cb"], t: ["timeout cb"], n: "Returning from promise 1's callback resolves the next promise in the chain, which queues promise 2's callback. It's a microtask, so it still goes ahead of the timer." },
    { l: 5, st: ["promise 2 cb"], t: ["timeout cb"], o: "promise 2", n: "Microtasks queued while the queue is being drained run in the same drain." },
    { l: 0, t: ["timeout cb"], n: "The microtask queue is empty. The browser may paint now, then the loop takes the next task." },
    { l: 2, st: ["timeout cb"], o: "timeout", n: "Finally the timer's callback runs. That's why a 0 ms timeout doesn't mean right now." },
    { l: 0, n: "Done. Order: script start, script end, promise 1, promise 2, timeout. Sync code, then every microtask, then the next task." },
   ] },
 { name: "async / await",
   code: ["async function load() {", '  console.log("load start");', "  const user = await fetchUser();", '  console.log("got", user);', "}", "function fetchUser() {", '  return new Promise((res) => setTimeout(() => res("Asha"), 100));', "}", "load();", 'console.log("sync done");'],
   f: [
    { l: 0, t: ["run script"], n: "The script is the first task. The two function declarations are hoisted, so nothing visible happens until line 9." },
    { l: 9, st: ["script", "load"], n: "load() is called like any function. async doesn't make it start later: it runs right now, up to its first await." },
    { l: 2, st: ["script", "load", "console.log"], o: "load start", n: "Synchronous, inside load()." },
    { l: 7, st: ["script", "load", "fetchUser"], w: ["timer 100 ms → res('Asha')"], n: "fetchUser starts a 100 ms timer and returns a promise that isn't resolved yet." },
    { l: 3, st: ["script"], w: ["timer 100 ms → res('Asha')"], p: ["load() paused at await"], n: "await on a pending promise pauses load() and takes it off the stack. The rest of load() will come back later as a microtask, once that promise resolves." },
    { l: 10, st: ["script", "console.log"], w: ["timer 100 ms → res('Asha')"], p: ["load() paused at await"], o: "sync done", n: "The script carries on without waiting. That's why sync done prints before got Asha." },
    { l: 0, w: ["timer 100 ms → res('Asha')"], p: ["load() paused at await"], n: "The script task is over and there are no microtasks. The loop is idle, so clicks and paints can still happen while we wait." },
    { l: 0, t: ["timer cb"], p: ["load() paused at await"], n: "100 ms later the timer finishes and its callback joins the task queue." },
    { l: 7, st: ["timer cb"], m: ["resume load()"], p: ["load() paused at await"], n: "The callback calls res('Asha'). Resolving the promise queues the rest of load() as a microtask." },
    { l: 0, m: ["resume load()"], p: ["load() paused at await"], n: "That task is done. Microtasks are next." },
    { l: 4, st: ["load (resumed)"], o: "got Asha", n: "load() continues right after the await, with user set to 'Asha'." },
    { l: 0, n: "Done. Order: load start, sync done, got Asha. Code before the first await runs immediately; code after it runs later as a microtask." },
   ] },
 { name: "Microtask inside a task",
   code: ["setTimeout(() => {", '  console.log("task 1");', '  queueMicrotask(() => console.log("micro from task 1"));', "}, 0);", 'setTimeout(() => console.log("task 2"), 0);'],
   f: [
    { l: 0, t: ["run script"], n: "The script is the first task." },
    { l: 1, st: ["script", "setTimeout"], w: ["timer A 0 ms"], n: "The first timer is handed to the browser." },
    { l: 5, st: ["script", "setTimeout"], w: ["timer A 0 ms", "timer B 0 ms"], n: "The second timer is handed off too." },
    { l: 0, t: ["timer A cb", "timer B cb"], n: "The script is done. Both timers finish and their callbacks queue up in order. No microtasks yet." },
    { l: 2, st: ["timer A cb"], t: ["timer B cb"], o: "task 1", n: "The loop takes one task: timer A's callback." },
    { l: 3, st: ["timer A cb", "queueMicrotask"], t: ["timer B cb"], m: ["micro from task 1"], n: "It queues a microtask." },
    { l: 0, t: ["timer B cb"], m: ["micro from task 1"], n: "Timer A's task is over. Before taking timer B, the loop drains the microtask queue." },
    { l: 3, st: ["microtask"], t: ["timer B cb"], o: "micro from task 1", n: "The microtask runs ahead of timer B, even though timer B was queued first." },
    { l: 5, st: ["timer B cb"], o: "task 2", n: "Now the next task." },
    { l: 0, n: "Done. Order: task 1, micro from task 1, task 2. Microtasks run after every task, not after all the tasks." },
   ] },
];
const lv = $("#loopViz");
if (lv) {
  let pi = 0, fi = 0, prev = {};
  const hl = (line) => {
    try { if (window.Prism && Prism.languages && Prism.languages.javascript) return Prism.highlight(line, Prism.languages.javascript, "javascript"); } catch (e) {}
    return esc(line);
  };
  const chips = (arr, extra = "", was = []) => (arr && arr.length ? arr.map((x) => `<div class="chip ${extra} ${(was || []).includes(x) ? "" : "new"}">${esc(x)}</div>`).join("") : "");
  $("#lvPresets").innerHTML = P.map((p, i) => `<button type="button" data-p="${i}">${esc(p.name)}</button>`).join("");
  function render() {
    const p = P[pi], fr = p.f[fi];
    $$("#lvPresets button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.p === pi)));
    $("#lvCode").innerHTML = p.code.map((c, i) => `<li class="${fr.l === i + 1 ? "cur" : ""}">${hl(c) || " "}</li>`).join("");
    const st = chips(fr.st, "", prev.st) + chips(fr.p, "paused", prev.p);
    $("#lvStack").innerHTML = st || '<span class="empty">empty</span>';
    $("#lvWeb").innerHTML = chips(fr.w, "", prev.w) || '<span class="empty">nothing waiting</span>';
    $("#lvMicro").innerHTML = chips(fr.m, "", prev.m) || '<span class="empty">empty</span>';
    $("#lvTask").innerHTML = chips(fr.t, "", prev.t) || '<span class="empty">empty</span>';
    prev = fr;
    const logs = p.f.slice(0, fi + 1).filter((x) => x.o).map((x) => x.o);
    $("#lvLog").innerHTML = logs.length ? logs.map((x) => `<span>${esc(x)}</span>`).join("") : '<span class="empty">nothing printed yet</span>';
    $("#lvNote").textContent = fr.n;
    $("#lvPos").textContent = `Step ${fi + 1} of ${p.f.length}`;
    $("#lvBack").disabled = fi === 0;
    $("#lvNext").disabled = fi === p.f.length - 1;
  }
  const step = (d) => { fi = Math.max(0, Math.min(P[pi].f.length - 1, fi + d)); render(); };
  $("#lvPresets").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; pi = +b.dataset.p; fi = 0; prev = {}; render(); });
  $("#lvNext").addEventListener("click", () => step(1));
  $("#lvBack").addEventListener("click", () => step(-1));
  $("#lvReset").addEventListener("click", () => { fi = 0; prev = {}; render(); });
  lv.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  render();
}

/* ---------- start ---------- */
function applyAll() { applySkin(state.skin); drawNav(); syncDone(); syncSolved(); syncProb(); drawJourney(); }
/* another tab (or a page restored by the Back button) may hold older progress: take the newest */
function adoptNewer(raw) {
  try { const r = norm(JSON.parse(raw || "null")); if (r.updatedAt > state.updatedAt) { state = r; applyAll(); } } catch (e) {}
}
addEventListener("storage", (e) => { if (e.key === SKEY && e.newValue) adoptNewer(e.newValue); });
const rereadState = () => { try { adoptNewer(localStorage.getItem(SKEY)); } catch (e) {} };
addEventListener("pageshow", (e) => { if (e.persisted) rereadState(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) rereadState(); });
applyAll();
show();
try { if (sessionStorage.getItem("studyhub.edOpen")) Editor.open(); } catch (e) {}
Sync.start();
}
