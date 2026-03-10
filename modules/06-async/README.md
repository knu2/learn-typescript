# Module 6: Async & Promises — Real-World IO

## What You'll Learn
Almost all real applications talk to APIs, databases, or file systems — all of which are **asynchronous**. Understanding `async/await` and `Promise<T>` is essential because this is the most common source of bugs in AI-generated code.

## Why This Matters for Agentic Coding
AI-generated code involving APIs and data fetching uses async patterns extensively. If you can't read `async/await` and understand `Promise<T>`, you can't review the most critical parts of your application.

---

## Core Concepts

### 1. Promises — A Value That Arrives Later

```typescript
// A Promise represents a value that will exist in the future
const promise: Promise<string> = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Hello from the future!");
  }, 1000);
});

// Using .then() — the old way
promise.then((value) => {
  console.log(value);  // "Hello from the future!" after 1 second
});
```

### 2. Async/Await — The Modern Way

```typescript
// async function ALWAYS returns a Promise
async function fetchUserName(id: number): Promise<string> {
  // 'await' pauses until the Promise resolves
  const response = await fetch(`https://api.example.com/users/${id}`);
  const data = await response.json();
  return data.name;  // Unwrapped from Promise automatically
}

// Calling an async function
async function main() {
  const name = await fetchUserName(1);
  console.log(name);
}
```

### 3. Typing API Responses

```typescript
// Always define what your API returns!
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface User {
  id: number;
  name: string;
  email: string;
}

async function getUser(id: number): Promise<ApiResponse<User>> {
  const response = await fetch(`/api/users/${id}`);
  const result: ApiResponse<User> = await response.json();
  return result;
}

// Usage — TypeScript knows the exact shape of the response
async function displayUser() {
  const response = await getUser(1);
  console.log(response.data.name);   // ✅ TypeScript knows this exists
  console.log(response.data.age);    // ❌ Error: 'age' doesn't exist on User
}
```

### 4. Error Handling — Try/Catch with Types

```typescript
class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public endpoint: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchData<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new ApiError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        url
      );
    }

    return await response.json() as T;
  } catch (error) {
    if (error instanceof ApiError) {
      console.error(`API Error at ${error.endpoint}: ${error.message}`);
    } else if (error instanceof Error) {
      console.error(`Network error: ${error.message}`);
    }
    throw error;  // Re-throw for the caller to handle
  }
}
```

### 5. Promise.all — Parallel Execution

```typescript
// Run multiple async operations in PARALLEL
async function loadDashboard(userId: number) {
  const [user, orders, notifications] = await Promise.all([
    fetchUser(userId),
    fetchOrders(userId),
    fetchNotifications(userId),
  ]);

  return { user, orders, notifications };
}
// All three requests run simultaneously — much faster!
```

### 6. Promise.allSettled — Handle Mixed Results

```typescript
// When some operations might fail and that's OK
async function loadOptionalData() {
  const results = await Promise.allSettled([
    fetchCriticalData(),    // Must succeed
    fetchAnalytics(),       // Nice to have
    fetchRecommendations(), // Nice to have
  ]);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Operation ${index}: Success`, result.value);
    } else {
      console.log(`Operation ${index}: Failed`, result.reason);
    }
  });
}
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Make it async" | `async function(): Promise<T>` |
| "Fetch data from API" | `await fetch()` with typed response |
| "Run in parallel" | `Promise.all([...])` |
| "Handle errors properly" | `try/catch` with typed errors |
| "Type the API response" | `interface ApiResponse<T>` |
| "Add loading states" | Track `isLoading`, `error`, `data` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
