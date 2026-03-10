/**
 * =====================================================
 * EXERCISE 1: Generic Functions Workshop
 * =====================================================
 *
 * GOAL: Build generic utility functions — the kind AI generates constantly.
 *
 * INSTRUCTIONS:
 *   1. Implement each function with proper generic types
 *   2. The test cases at the bottom should pass
 *   3. Ask your AI: "Is there a built-in TypeScript utility that does this?"
 */

// TODO 1: Create a generic 'wrapInArray' function
// It should take any value and return it inside an array
// wrapInArray("hello") → ["hello"]
// wrapInArray(42) → [42]
function wrapInArray<T>(value: T): T[] {
    // Implement this
    return []; // Replace
}

// TODO 2: Create a generic 'getProperty' function
// It should safely get a property from an object
// Hint: Use K extends keyof T
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    // Implement this
    return undefined as any; // Replace
}

// TODO 3: Create a generic 'mapArray' function
// Like Array.map() but as a standalone function
function mapArray<T, U>(arr: T[], fn: (item: T, index: number) => U): U[] {
    // Implement this WITHOUT using arr.map()
    return []; // Replace
}

// TODO 4: Create a generic 'filterByProperty' function
// Filters an array of objects where a specific property matches a value
function filterByProperty<T>(arr: T[], key: keyof T, value: T[keyof T]): T[] {
    // Implement this
    return []; // Replace
}

// TODO 5: Create a generic 'createPair' function
// Takes two values of potentially different types and returns a tuple
function createPair<A, B>(first: A, second: B): [A, B] {
    // Implement this
    return undefined as any; // Replace
}

// === TESTS ===
console.log(wrapInArray("hello"));           // ["hello"]
console.log(wrapInArray(42));                // [42]
console.log(wrapInArray({ id: 1 }));         // [{ id: 1 }]

const user = { name: "Alice", age: 30, email: "alice@test.com" };
console.log(getProperty(user, "name"));      // "Alice"
console.log(getProperty(user, "age"));       // 30

console.log(mapArray([1, 2, 3], (n) => n * 2));           // [2, 4, 6]
console.log(mapArray(["a", "b", "c"], (s) => s.toUpperCase())); // ["A", "B", "C"]

const people = [
    { name: "Alice", role: "admin" },
    { name: "Bob", role: "user" },
    { name: "Charlie", role: "admin" },
];
console.log(filterByProperty(people, "role", "admin"));
// [{ name: "Alice", role: "admin" }, { name: "Charlie", role: "admin" }]

console.log(createPair("hello", 42));        // ["hello", 42]
console.log(createPair(true, [1, 2, 3]));    // [true, [1, 2, 3]]

// === AGENTIC CHALLENGE ===
// Ask your AI assistant:
// "Create a generic 'memoize' function that caches results of any function"
// Review the result and ask yourself:
//   - What generic types does it use?
//   - How does it handle the cache key?
//   - What are the limitations?
