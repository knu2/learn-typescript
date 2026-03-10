# Module 9: Error Handling & Debugging — Production Skills

## What You'll Learn
Every production app encounters errors — network failures, invalid data, permission issues. This module teaches you to handle errors gracefully in TypeScript and debug type errors that AI generates.

## Why This Matters for Agentic Coding
The #1 thing you'll do when reviewing AI-generated code is **fix type errors**. Understanding TypeScript's error messages and error handling patterns is essential.

---

## Core Concepts

### 1. Try/Catch with Type Safety

```typescript
// In TypeScript, caught errors are type 'unknown'
try {
  const data = JSON.parse("invalid json");
} catch (error: unknown) {
  // Must narrow the type before using it
  if (error instanceof SyntaxError) {
    console.log("JSON parse error:", error.message);
  } else if (error instanceof Error) {
    console.log("General error:", error.message);
  } else {
    console.log("Unknown error:", String(error));
  }
}
```

### 2. Custom Error Classes

```typescript
class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public isOperational: boolean = true,
  ) {
    super(message);
    this.name = "AppError";
  }
}

class NotFoundError extends AppError {
  constructor(resource: string, id: string) {
    super(`${resource} with id '${id}' not found`, "NOT_FOUND", 404);
  }
}

class ValidationError extends AppError {
  constructor(
    public field: string,
    public constraint: string,
  ) {
    super(`Validation failed: ${field} ${constraint}`, "VALIDATION", 400);
  }
}

// Usage
function getUser(id: string): User {
  const user = database.find(id);
  if (!user) throw new NotFoundError("User", id);
  return user;
}
```

### 3. Result Pattern — Errors as Values (No Throwing)

```typescript
// Instead of throwing, return errors as data
type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

function parseAge(input: string): Result<number, string> {
  const age = parseInt(input, 10);
  if (isNaN(age)) return { success: false, error: "Not a valid number" };
  if (age < 0) return { success: false, error: "Age cannot be negative" };
  if (age > 150) return { success: false, error: "Age seems unrealistic" };
  return { success: true, data: age };
}

// Usage — TypeScript forces you to check for errors!
const result = parseAge("25");
if (result.success) {
  console.log(`Age: ${result.data}`);   // TypeScript knows data exists
} else {
  console.log(`Error: ${result.error}`); // TypeScript knows error exists
}
```

### 4. Reading TypeScript Error Messages

```
Error: Type 'string' is not assignable to type 'number'.
       ~~~~~~~~                              ~~~~~~
       What you gave                         What was expected
```

**Common error patterns and what they mean:**

| Error | Translation |
|-------|------------|
| `Type 'X' is not assignable to type 'Y'` | You gave X but it expected Y |
| `Property 'foo' does not exist on type 'X'` | X doesn't have a field called 'foo' |
| `Argument of type 'X' is not assignable to parameter of type 'Y'` | Function expects Y but you passed X |
| `Object is possibly 'undefined'` | You need to check for null/undefined first |
| `Property 'foo' is missing in type 'X'` | Your object is missing required fields |
| `Type 'X' is not assignable to type 'never'` | Exhaustive check caught a missing case |

### 5. Assertion Functions

```typescript
function assertDefined<T>(
  value: T | null | undefined,
  name: string,
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${name} to be defined, got ${value}`);
  }
}

function processOrder(orderId: string | undefined) {
  assertDefined(orderId, "orderId");
  // After this line, TypeScript knows orderId is string (not undefined)
  console.log(orderId.toUpperCase());  // ✅ Safe!
}
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Use custom error classes" | Extend `Error` with extra fields |
| "Use the Result pattern" | Return `{ success, data } \| { success, error }` |
| "Add proper error handling" | `try/catch` with typed errors |
| "Make it throw a NotFoundError" | Custom error class for 404 |
| "Add an assertion function" | `asserts value is T` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
