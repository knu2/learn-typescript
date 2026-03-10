# Module 8: OOP & Classes — Patterns and Structure

## What You'll Learn
Classes in TypeScript combine data and behavior with full type safety. While modern TypeScript leans toward functions and composition, classes are still everywhere — React components, services, error types, and design patterns.

## Why This Matters for Agentic Coding
Many frameworks (NestJS, Angular, TypeORM) are class-based. When AI generates code using these, you need to understand inheritance, access modifiers, and design patterns.

---

## Core Concepts

### 1. Basic Classes

```typescript
class User {
  // Properties with types
  name: string;
  email: string;
  private password: string;    // Only accessible inside this class

  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

  // Method
  greet(): string {
    return `Hi, I'm ${this.name}`;
  }
}

const user = new User("Alice", "alice@test.com", "secret123");
console.log(user.name);      // ✅ "Alice"
// console.log(user.password); // ❌ Error: 'password' is private
```

### 2. Shorthand Constructor

```typescript
// Instead of declaring + assigning, do both at once:
class Product {
  constructor(
    public readonly id: string,
    public name: string,
    public price: number,
    private cost: number,
    protected category: string = "general",
  ) {}

  get margin(): number {
    return this.price - this.cost;
  }
}
```

### 3. Access Modifiers

```typescript
class BankAccount {
  public owner: string;         // Accessible everywhere (default)
  protected balance: number;    // Accessible in this class + subclasses
  private pin: string;          // Accessible ONLY in this class
  readonly accountNumber: string; // Can't be changed after creation

  constructor(owner: string, pin: string) {
    this.owner = owner;
    this.balance = 0;
    this.pin = pin;
    this.accountNumber = `ACC-${Date.now()}`;
  }
}
```

### 4. Inheritance and Polymorphism

```typescript
abstract class Shape {
  abstract area(): number;       // Must be implemented by subclasses
  abstract perimeter(): number;

  describe(): string {
    return `Area: ${this.area().toFixed(2)}, Perimeter: ${this.perimeter().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super();
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}
```

### 5. Implementing Interfaces

```typescript
interface Serializable {
  toJSON(): string;
  fromJSON(json: string): void;
}

interface Printable {
  print(): void;
}

// A class can implement multiple interfaces
class Document implements Serializable, Printable {
  constructor(public title: string, public content: string) {}

  toJSON(): string {
    return JSON.stringify({ title: this.title, content: this.content });
  }

  fromJSON(json: string): void {
    const data = JSON.parse(json);
    this.title = data.title;
    this.content = data.content;
  }

  print(): void {
    console.log(`=== ${this.title} ===\n${this.content}`);
  }
}
```

### 6. Static Members

```typescript
class MathUtils {
  static readonly PI = 3.14159;

  static circleArea(radius: number): number {
    return MathUtils.PI * radius ** 2;
  }

  static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}

// No need to create an instance
console.log(MathUtils.circleArea(5));
console.log(MathUtils.clamp(150, 0, 100)); // 100
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Create a class with constructor" | `class Foo { constructor() {} }` |
| "Make it private" | `private` access modifier |
| "Create an abstract base class" | `abstract class` with `abstract` methods |
| "Implement this interface" | `class Foo implements Bar` |
| "Use parameter properties" | Shorthand constructor |
| "Make a singleton" | `private constructor` + static instance |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
