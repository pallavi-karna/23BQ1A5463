# Campus Notification Microservice Design

## Stage 1 - Requirements

### Functional Requirements

1. Fetch notifications from the Notification API.
2. Store notifications temporarily in memory.
3. Filter notifications by type.
4. Sort notifications by priority and recency.
5. Return top N notifications.
6. Support notification types:

   * Placement
   * Result
   * Event
   * External

### Non Functional Requirements

1. High availability.
2. Low latency.
3. Scalability.
4. Fault tolerance.
5. Maintainability.

---

## Stage 2 - High Level Design

Components:

1. Notification API Client
2. Notification Service
3. Priority Engine
4. Sorting Engine
5. REST Controller
6. Logging Middleware

Flow:

Notification API → Notification Service → Priority Engine → Sorting Engine → Response

---

## Stage 3 - Database Design

Notification

| Field     | Type     |
| --------- | -------- |
| ID        | UUID     |
| Type      | String   |
| Message   | String   |
| Timestamp | DateTime |

Indexes:

* ID
* Timestamp
* Type

---

## Stage 4 - API Design

### GET /notifications

Response:

```json
[
  {
    "ID":"123",
    "Type":"Placement",
    "Message":"Company hiring",
    "Timestamp":"2026-04-22 17:51:18"
  }
]
```

### GET /notifications/top?n=5

Returns top N notifications sorted by priority and recency.

---

## Stage 5 - Priority Logic

Priority Order:

1. Placement
2. Result
3. Event
4. External

Sorting Rules:

1. Higher priority first.
2. If same priority:

   * Latest timestamp first.

Example:

Placement > Result > Event > External

---

## Stage 6 - Implementation Strategy

1. Fetch notifications from API.
2. Assign priority score.
3. Sort by:

   * Priority
   * Timestamp
4. Return top N notifications.
5. Log every operation using Logging Middleware.

Logging Examples:

* API request received.
* Notification fetched.
* Sorting completed.
* Response generated.
* Error handling.
