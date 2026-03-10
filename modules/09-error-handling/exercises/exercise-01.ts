/**
 * =====================================================
 * EXERCISE 1: Error Handling Patterns
 * =====================================================
 *
 * GOAL: Practice different error handling strategies.
 *
 * INSTRUCTIONS:
 *   1. Implement each function using the specified error handling pattern
 *   2. The tests should pass when you're done
 *   3. Compare approaches: which do you prefer? Ask your AI to compare them.
 */

// === TYPES ===

type Result<T, E = string> =
    | { success: true; data: T }
    | { success: false; error: E };

interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

// === SIMULATED DATABASE ===
const users: User[] = [
    { id: 1, name: "Alice", email: "alice@test.com", age: 30 },
    { id: 2, name: "Bob", email: "bob@test.com", age: 25 },
];

// TODO 1: Implement using THROW pattern
// Throw a descriptive error if user not found
function getUserOrThrow(id: number): User {
    // Implement this
    throw new Error("Not implemented");
}

// TODO 2: Implement using RESULT pattern
// Return Result<User> instead of throwing
function getUserResult(id: number): Result<User> {
    // Implement this
    return { success: false, error: "Not implemented" };
}

// TODO 3: Implement validation with multiple possible errors
interface ValidationErrors {
    field: string;
    message: string;
}

function validateUser(input: unknown): Result<User, ValidationErrors[]> {
    // TODO: Validate that input:
    //   - is an object (not null)
    //   - has 'name' (string, min 2 chars)
    //   - has 'email' (string, contains @)
    //   - has 'age' (number, between 0 and 150)
    // Return ALL validation errors, not just the first one
    return { success: false, error: [{ field: "all", message: "Not implemented" }] };
}

// TODO 4: Implement an assertion function
// After calling this, TypeScript should know the value is not null/undefined
function assertExists<T>(value: T | null | undefined, label: string): asserts value is T {
    // Implement this
}

// === TESTS ===
console.log("--- Test 1: getUserOrThrow ---");
try {
    const user = getUserOrThrow(1);
    console.log("Found:", user.name);
} catch (e: unknown) {
    if (e instanceof Error) console.log("Error:", e.message);
}

try {
    getUserOrThrow(99);
} catch (e: unknown) {
    if (e instanceof Error) console.log("Expected error:", e.message);
}

console.log("\n--- Test 2: getUserResult ---");
const result1 = getUserResult(1);
if (result1.success) {
    console.log("Found:", result1.data.name);
} else {
    console.log("Error:", result1.error);
}

const result2 = getUserResult(99);
if (!result2.success) {
    console.log("Expected error:", result2.error);
}

console.log("\n--- Test 3: validateUser ---");
const validInput = { name: "Charlie", email: "charlie@test.com", age: 28, id: 3 };
const validResult = validateUser(validInput);
console.log("Valid:", validResult.success);

const invalidInput = { name: "", email: "not-an-email", age: -5 };
const invalidResult = validateUser(invalidInput);
if (!invalidResult.success) {
    console.log("Errors:", invalidResult.error.length, "validation errors");
    invalidResult.error.forEach((e) => console.log(`  - ${e.field}: ${e.message}`));
}

console.log("\n--- Test 4: assertExists ---");
const maybeUser: User | undefined = users.find((u) => u.id === 1);
assertExists(maybeUser, "user");
console.log("After assertion, user is:", maybeUser.name); // TypeScript knows it's defined

console.log("\n✅ Error handling exercise complete!");
