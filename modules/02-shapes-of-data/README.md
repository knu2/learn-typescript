# Module 2: Shapes of Data — Modeling Your Domain

## What You'll Learn
Every app works with structured data — users, products, orders, settings. TypeScript lets you define the **exact shape** of your data using `interface` and `type`. This is the single most important skill for working with AI.

## Why This Matters for Agentic Coding
When you tell AI "create a user management system," the AI needs to know what a **User** looks like. The better you define your data shapes, the better the AI's code will be.

---

## Core Concepts

### 1. Interfaces — Describing Object Shapes

```typescript
// An interface is a blueprint for an object
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// Now you can create objects that match this shape
const alice: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  isActive: true,
};

// Missing or extra properties → ERROR
const bob: User = {
  id: 2,
  name: "Bob",
  // ❌ Error: Property 'email' is missing
  // ❌ Error: Property 'isActive' is missing
};
```

### 2. Optional Properties — Some Things Aren't Required

```typescript
interface BlogPost {
  title: string;
  content: string;
  author: string;
  publishedAt?: Date;     // Optional — might not be published yet
  tags?: string[];         // Optional — might not have tags
  coverImage?: string;     // Optional — might not have an image
}

// Valid! Optional fields can be omitted
const draft: BlogPost = {
  title: "Learning TypeScript",
  content: "TypeScript is amazing...",
  author: "You",
};
```

### 3. Type Aliases — Custom Type Names

```typescript
// 'type' creates a named type (similar to interface for objects)
type Point = {
  x: number;
  y: number;
};

// Also great for non-object types!
type UserId = number;
type Email = string;
type Status = "active" | "inactive" | "suspended";  // Union of literals!

// Using them
let userId: UserId = 42;
let status: Status = "active";
// status = "deleted";  // ❌ Error: not one of the allowed values
```

### 4. Interface vs Type — When to Use Which

```typescript
// INTERFACE — best for object shapes you might extend
interface Animal {
  name: string;
  sound: string;
}

interface Dog extends Animal {
  breed: string;
}

// TYPE — best for unions, intersections, and mapped types
type Result = "success" | "error" | "pending";
type Coordinates = [number, number];
type Callback = (data: string) => void;
```

**🎯 Rule of Thumb:** Use `interface` for objects, `type` for everything else.

### 5. Nested Types — Objects Inside Objects

```typescript
interface Address {
  street: string;
  city: string;
  country: string;
  zipCode: string;
}

interface Company {
  name: string;
  address: Address;       // Nested object
  employees: Employee[];  // Array of objects
}

interface Employee {
  id: number;
  name: string;
  role: string;
  address?: Address;      // Optional nested object
}
```

### 6. Readonly and Immutability

```typescript
interface Config {
  readonly apiKey: string;      // Cannot be changed after creation
  readonly baseUrl: string;
  timeout: number;              // This CAN be changed
}

const config: Config = {
  apiKey: "sk-abc123",
  baseUrl: "https://api.example.com",
  timeout: 5000,
};

config.timeout = 10000;  // ✅ OK
// config.apiKey = "new-key";  // ❌ Error: Cannot assign to 'apiKey'
```

### 7. Record Type — Dynamic Keys

```typescript
// When you don't know the exact keys ahead of time
type UserRoles = Record<string, string>;

const roles: UserRoles = {
  alice: "admin",
  bob: "editor",
  charlie: "viewer",
};

// More specific: only certain keys allowed
type Permissions = Record<"read" | "write" | "delete", boolean>;

const perms: Permissions = {
  read: true,
  write: true,
  delete: false,
};
```

---

## Concept Map

```
Shapes of Data
├── interface — Object blueprints (extendable)
├── type — Named type aliases (flexible)
├── Optional (?) — Properties that aren't required
├── readonly — Properties that can't change
├── Nested Types — Objects containing objects
├── Record<K, V> — Dynamic key-value mappings
└── Literal Types — Exact string/number values
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Create an interface for a User" | `interface User { ... }` |
| "Make email optional" | `email?: string` |
| "It should be read-only" | `readonly property: type` |
| "Only allow these values" | `type Status = "a" \| "b" \| "c"` |
| "Extend the base interface" | `interface Child extends Parent` |
| "Use a Record for the mapping" | `Record<string, ValueType>` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder and work through them with your AI assistant!
