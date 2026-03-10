# Module 4: Functions Deep Dive — Composing Behavior

## What You'll Learn
Functions are the building blocks of any program. TypeScript's function types let you express complex patterns like callbacks, generics, and overloads — all things you'll see constantly in AI-generated code.

## Why This Matters for Agentic Coding
AI assistants use advanced function patterns frequently. Understanding generics (`<T>`) and callbacks lets you review AI code confidently and ask for modifications.

---

## Core Concepts

### 1. Function Types — Functions as Values

```typescript
// A variable that holds a function
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const multiply: MathOperation = (a, b) => a * b;

// Functions that accept functions (higher-order functions)
function applyOperation(x: number, y: number, op: MathOperation): number {
  return op(x, y);
}

console.log(applyOperation(5, 3, add));       // 8
console.log(applyOperation(5, 3, multiply));  // 15
```

### 2. Generics — Reusable Type Templates

```typescript
// Without generics — you'd need a function for each type
function firstString(arr: string[]): string | undefined {
  return arr[0];
}
function firstNumber(arr: number[]): number | undefined {
  return arr[0];
}

// With generics — ONE function works for any type
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

first(["hello", "world"]);  // Returns string | undefined
first([1, 2, 3]);           // Returns number | undefined
first([true, false]);       // Returns boolean | undefined
```

**🧠 Mental Model:** `<T>` is like a placeholder. Read `first<T>` as "first of T" — T gets replaced with the actual type when you call it.

### 3. Generic Constraints — Limiting What T Can Be

```typescript
// T must have a 'length' property
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length > b.length ? a : b;
}

longest("hello", "hi");         // ✅ Strings have length
longest([1, 2, 3], [1]);        // ✅ Arrays have length
// longest(10, 20);              // ❌ Numbers don't have length
```

### 4. Multiple Generic Parameters

```typescript
// A function that transforms a value
function transform<TInput, TOutput>(
  input: TInput,
  transformer: (value: TInput) => TOutput
): TOutput {
  return transformer(input);
}

// TypeScript infers both types!
const result1 = transform("hello", (s) => s.length);     // number
const result2 = transform(42, (n) => n.toString());       // string
const result3 = transform([1, 2, 3], (arr) => arr.length); // number
```

### 5. Callbacks and Event Handlers

```typescript
// Common pattern: functions that accept callbacks
type EventHandler<T> = (event: T) => void;

interface ClickEvent {
  x: number;
  y: number;
  button: "left" | "right" | "middle";
}

function onClick(handler: EventHandler<ClickEvent>): void {
  // Simulate a click
  handler({ x: 100, y: 200, button: "left" });
}

onClick((event) => {
  console.log(`Clicked at (${event.x}, ${event.y}) with ${event.button} button`);
});
```

### 6. Overloads — One Name, Multiple Signatures

```typescript
// Function that behaves differently based on input type
function format(value: string): string;
function format(value: number): string;
function format(value: Date): string;
function format(value: string | number | Date): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return value.toFixed(2);
  return value.toISOString();
}

format("  hello  ");           // "hello"
format(3.14159);               // "3.14"
format(new Date());            // "2024-01-15T..."
```

### 7. Rest Parameters and Spread

```typescript
// Accept any number of arguments
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

sum(1, 2, 3);        // 6
sum(1, 2, 3, 4, 5);  // 15

// Spread into function calls
const scores = [85, 92, 78, 95];
console.log(Math.max(...scores));  // 95
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Make it generic" | `function fn<T>(param: T): T` |
| "Accept a callback" | `(callback: (data: T) => void)` |
| "Constrain the generic" | `<T extends SomeType>` |
| "Use function overloads" | Multiple signatures |
| "Use rest parameters" | `...args: Type[]` |
| "Return a Promise" | `async function(): Promise<T>` |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
