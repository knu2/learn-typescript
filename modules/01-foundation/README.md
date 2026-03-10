# Module 1: Foundation — The Vocabulary of TypeScript

## What You'll Learn
TypeScript adds **types** to JavaScript. Think of types as labels that tell you (and the compiler) what kind of data you're working with. This module covers the building blocks.

## Why This Matters for Agentic Coding
When you ask an AI assistant to write code, you need to specify: "make this a `string`" or "this function returns a `number[]`". Types are the **vocabulary** you use to communicate precisely.

---

## Core Concepts

### 1. Basic Types — The Primitives

```typescript
// These are the fundamental types
let name: string = "Alice";        // Text
let age: number = 30;              // Numbers (integer or decimal)
let isActive: boolean = true;      // True or false
let nothing: null = null;          // Intentional absence
let notDefined: undefined = undefined; // Not yet assigned
```

**🧠 Mental Model:** Types are like column headers in a spreadsheet. `name` is a String column — you can't put a number in it.

### 2. Type Inference — TypeScript Is Smart

```typescript
// You don't always need to write the type!
// TypeScript infers it from the value
let city = "Manila";     // TypeScript knows this is a string
let count = 42;          // TypeScript knows this is a number

// But you CAN'T change the type later
city = 100;  // ❌ Error: Type 'number' is not assignable to type 'string'
```

**🎯 Agentic Tip:** When reviewing AI code, check if types are inferred or explicit. Both are valid — explicit is clearer for complex cases.

### 3. Arrays — Collections of Things

```typescript
// Two ways to write array types
let scores: number[] = [95, 87, 92];
let names: Array<string> = ["Alice", "Bob"];

// Mixed types? Use a tuple
let person: [string, number] = ["Alice", 30];
```

### 4. The `any` and `unknown` Types

```typescript
// 'any' — turns off type checking (avoid this!)
let risky: any = "hello";
risky = 42;        // No error, but dangerous
risky.foo.bar;     // No error, but will crash at runtime!

// 'unknown' — safe version of 'any'
let safe: unknown = "hello";
// safe.toUpperCase(); // ❌ Error! Must check type first
if (typeof safe === "string") {
  safe.toUpperCase(); // ✅ Now TypeScript knows it's a string
}
```

**⚠️ Red Flag:** If AI generates code with `any` everywhere, ask it to use proper types instead.

### 5. Functions — Typed Inputs and Outputs

```typescript
// Basic function with types
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Arrow function
const add = (a: number, b: number): number => a + b;

// Optional parameters (add ? after the name)
function log(message: string, level?: string): void {
  console.log(`[${level ?? "INFO"}] ${message}`);
}

// Default parameters
function createUser(name: string, role: string = "viewer"): string {
  return `${name} (${role})`;
}
```

### 6. Template Literals — String Building

```typescript
const firstName = "John";
const lastName = "Doe";

// Template literal (backticks, not quotes)
const fullName = `${firstName} ${lastName}`;
const greeting = `Hello, ${fullName}! You have ${3 + 2} messages.`;
```

---

## Concept Map

```
TypeScript Types
├── Primitives: string, number, boolean, null, undefined
├── Special: any (avoid), unknown (safe), void, never
├── Collections: Array<T>, T[], Tuple [T1, T2]
├── Functions: (params) => returnType
└── Inference: TypeScript guesses types when possible
```

---

## Key Vocabulary for AI Prompts

When talking to your AI assistant, use these terms:

| You Say | AI Understands |
|---------|---------------|
| "Make it a string" | `variable: string` |
| "Return a number" | `function(): number` |
| "Array of strings" | `string[]` |
| "Can be null" | `string \| null` |
| "Optional parameter" | `param?: type` |
| "No return value" | `(): void` |
| "Type it strictly" | Use explicit types, no `any` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder and work through them with your AI assistant!
