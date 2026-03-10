/**
 * =====================================================
 * EXERCISE 1: Design Patterns with Classes
 * =====================================================
 *
 * GOAL: Build common design patterns using TypeScript classes.
 *       These patterns appear frequently in AI-generated backend code.
 *
 * INSTRUCTIONS:
 *   Work with your AI assistant to implement each pattern.
 *   After each one, ask: "When would I use this pattern in a real project?"
 */

// === PATTERN 1: Builder Pattern ===
// Create a QueryBuilder class that chains method calls:
//
// const query = new QueryBuilder("users")
//   .select("name", "email")
//   .where("age", ">", 18)
//   .where("isActive", "=", true)
//   .orderBy("name", "asc")
//   .limit(10)
//   .build();
//
// Ask your AI: "Create a type-safe QueryBuilder class in TypeScript"
// Review: Does it use method chaining (return this)?

// === PATTERN 2: Observer Pattern ===
// Create an EventEmitter class:
//
// const emitter = new EventEmitter();
// emitter.on("userLoggedIn", (user: User) => { ... });
// emitter.on("error", (error: Error) => { ... });
// emitter.emit("userLoggedIn", { name: "Alice" });
//
// Ask your AI: "Create a generic type-safe EventEmitter in TypeScript"
// Review: Is it generic? Can it type-check event names and payloads?

// === PATTERN 3: Repository Pattern ===
// Create a generic Repository class for CRUD operations:
//
// interface Entity { id: string }
// class Repository<T extends Entity> {
//   create(item: Omit<T, "id">): T
//   findById(id: string): T | undefined
//   findAll(): T[]
//   update(id: string, changes: Partial<T>): T | undefined
//   delete(id: string): boolean
// }
//
// Ask your AI: "Implement a generic in-memory Repository class"
// Review: Does it use generics correctly? Does it handle not-found cases?

console.log("🏗️ Work with your AI to implement these design patterns!");
console.log("Instructions are in the comments above.");
