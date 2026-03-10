# Module 3: Control Flow & Logic — Directing Behavior

## What You'll Learn
Programs make decisions and repeat things. TypeScript makes control flow **type-safe**, meaning the compiler helps you handle all possible cases. This module covers conditionals, loops, and TypeScript's killer feature: **type narrowing**.

## Why This Matters for Agentic Coding
When you ask AI to handle different cases ("if the user is admin, show the panel"), you need to understand how TypeScript tracks types through `if` blocks and `switch` statements. This is how bugs hide.

---

## Core Concepts

### 1. If/Else with Type Implications

```typescript
function processValue(value: string | number) {
  if (typeof value === "string") {
    // TypeScript KNOWS value is a string here
    console.log(value.toUpperCase());  // ✅ String methods work
  } else {
    // TypeScript KNOWS value is a number here
    console.log(value.toFixed(2));     // ✅ Number methods work
  }
}
```

### 2. Type Narrowing — TypeScript Gets Smarter

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // TypeScript knows shape has 'radius' here
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      // TypeScript knows shape has 'width' and 'height' here
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
  }
}
```

**🧠 This pattern is called "discriminated unions" — one of TypeScript's most powerful features!**

### 3. Truthiness Narrowing

```typescript
function greetUser(name: string | null | undefined) {
  if (name) {
    // TypeScript knows name is a string here (not null/undefined)
    console.log(`Hello, ${name}!`);
  } else {
    console.log("Hello, stranger!");
  }
}

// Also works with optional chaining
interface UserProfile {
  name: string;
  address?: {
    city: string;
    country: string;
  };
}

function getCity(user: UserProfile): string {
  return user.address?.city ?? "Unknown";
  // ?. = optional chaining (don't crash if address is undefined)
  // ?? = nullish coalescing (use "Unknown" if result is null/undefined)
}
```

### 4. Loops — Iterating with Type Safety

```typescript
// for...of — iterate over values
const fruits: string[] = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit.toUpperCase());  // TypeScript knows fruit is string
}

// forEach with typed callback
const numbers: number[] = [1, 2, 3, 4, 5];
numbers.forEach((n) => {
  console.log(n * 2);  // TypeScript knows n is number
});

// map, filter, reduce — most used in real code
const doubled = numbers.map((n) => n * 2);           // number[]
const evens = numbers.filter((n) => n % 2 === 0);    // number[]
const sum = numbers.reduce((acc, n) => acc + n, 0);   // number
```

### 5. Exhaustive Checking — Never Miss a Case

```typescript
type Status = "pending" | "approved" | "rejected";

function handleStatus(status: Status): string {
  switch (status) {
    case "pending":
      return "Waiting for review";
    case "approved":
      return "Approved!";
    case "rejected":
      return "Sorry, rejected.";
    default:
      // This line ensures you handle ALL cases
      // If you add a new Status value, TypeScript will error here
      const _exhaustive: never = status;
      return _exhaustive;
  }
}
```

### 6. Type Guards — Custom Type Checking

```typescript
interface Cat {
  meow(): void;
  purr(): void;
}

interface Dog {
  bark(): void;
  fetch(): void;
}

// Custom type guard — the return type 'pet is Cat' is the magic
function isCat(pet: Cat | Dog): pet is Cat {
  return "meow" in pet;
}

function interact(pet: Cat | Dog) {
  if (isCat(pet)) {
    pet.purr();   // ✅ TypeScript knows it's a Cat
  } else {
    pet.fetch();  // ✅ TypeScript knows it's a Dog
  }
}
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Use a discriminated union" | Tagged union with `kind` or `type` field |
| "Narrow the type" | Use `typeof`, `in`, or custom guard |
| "Handle all cases" | Exhaustive switch with `never` check |
| "Use optional chaining" | `obj?.property` |
| "Use nullish coalescing" | `value ?? fallback` |
| "Add a type guard" | `function isX(val): val is Type` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder and work through them with your AI assistant!
