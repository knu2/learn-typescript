# Module 7: Advanced Types — Power Tools

## What You'll Learn
TypeScript has powerful type-level features that let you express complex constraints. These show up constantly in libraries, frameworks, and AI-generated code. This module covers the types that make TypeScript truly powerful.

## Why This Matters for Agentic Coding
When AI generates code using `Partial<User>`, `Pick<Config, "host" | "port">`, or mapped types, you need to know what they mean. These are the **power tools** of TypeScript.

---

## Core Concepts

### 1. Union Types — This OR That

```typescript
// A value can be one of several types
type Result = "success" | "error" | "loading";
type ID = string | number;

function printId(id: ID) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());  // String methods available
  } else {
    console.log(id.toFixed(0));     // Number methods available
  }
}
```

### 2. Intersection Types — This AND That

```typescript
// Combine multiple types into one
type WithTimestamp = { createdAt: Date; updatedAt: Date };
type WithId = { id: string };

type Entity = WithId & WithTimestamp;
// Entity has: id, createdAt, updatedAt

type AdminUser = User & { permissions: string[] };
// AdminUser has all User fields PLUS permissions
```

### 3. Built-in Utility Types — The Most Important Ones

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
}

// Partial<T> — make ALL properties optional
type UpdateUserDto = Partial<User>;
// { id?: number; name?: string; email?: string; ... }

// Required<T> — make ALL properties required
type CompleteUser = Required<User>;

// Pick<T, K> — select specific properties
type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string }

// Omit<T, K> — remove specific properties
type PublicUser = Omit<User, "password">;
// { id: number; name: string; email: string; isAdmin: boolean }

// Readonly<T> — make all properties read-only
type FrozenUser = Readonly<User>;

// Record<K, V> — create an object type with specific keys
type UserRoles = Record<string, "admin" | "user" | "guest">;
```

**🎯 These 6 utility types cover 90% of real-world usage.**

### 4. Conditional Types — Type-Level If/Else

```typescript
// IsString<T> returns "yes" if T is string, "no" otherwise
type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;   // "yes"
type B = IsString<number>;   // "no"

// Extract and Exclude — filter union types
type AllTypes = string | number | boolean | null;
type OnlyStrNum = Extract<AllTypes, string | number>;  // string | number
type NoNull = Exclude<AllTypes, null>;                  // string | number | boolean
```

### 5. Mapped Types — Transform Types Programmatically

```typescript
// Make all properties of T optional with a different value type
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface Config {
  host: string;
  port: number;
  debug: boolean;
}

type NullableConfig = Nullable<Config>;
// { host: string | null; port: number | null; debug: boolean | null }

// Make all properties into getter functions
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type UserGetters = Getters<User>;
// { getName: () => string; getEmail: () => string; ... }
```

### 6. Template Literal Types — String Manipulation at Type Level

```typescript
type EventName = "click" | "focus" | "blur";
type Handler = `on${Capitalize<EventName>}`;
// "onClick" | "onFocus" | "onBlur"

type HTTPMethod = "get" | "post" | "put" | "delete";
type Endpoint = `/api/${string}`;
type APIRoute = `${Uppercase<HTTPMethod>} ${Endpoint}`;
// "GET /api/..." | "POST /api/..." | etc.
```

### 7. Type Assertions and Non-Null Assertion

```typescript
// Type assertion — "trust me, I know what this is"
const input = document.getElementById("name") as HTMLInputElement;
input.value = "hello";

// Non-null assertion (!) — "trust me, this isn't null"
const element = document.getElementById("app")!;
// element is HTMLElement (not HTMLElement | null)

// ⚠️ Use sparingly! These BYPASS type safety.
// Better pattern: check for null explicitly
const safeElement = document.getElementById("app");
if (safeElement) {
  // TypeScript knows it's not null here
  safeElement.textContent = "Loaded!";
}
```

---

## Concept Map

```
Advanced Types
├── Union (|) — this OR that
├── Intersection (&) — this AND that
├── Utility Types
│   ├── Partial<T> — all optional
│   ├── Required<T> — all required
│   ├── Pick<T, K> — select keys
│   ├── Omit<T, K> — exclude keys
│   ├── Readonly<T> — all readonly
│   └── Record<K, V> — key-value map
├── Conditional — T extends U ? A : B
├── Mapped — [K in keyof T]: transform
└── Template Literal — `prefix${Type}suffix`
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Make all fields optional" | `Partial<Type>` |
| "Only include name and email" | `Pick<Type, "name" \| "email">` |
| "Remove the password field" | `Omit<Type, "password">` |
| "Combine these two types" | `TypeA & TypeB` |
| "It can be string or number" | `string \| number` |
| "Make it read-only" | `Readonly<Type>` |
| "Create a DTO from this interface" | `Partial<Omit<Type, "id">>` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
