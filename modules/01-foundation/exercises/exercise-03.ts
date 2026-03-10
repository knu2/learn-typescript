/**
 * =====================================================
 * EXERCISE 3: Type Error Doctor
 * =====================================================
 *
 * GOAL: Learn to READ and FIX TypeScript error messages.
 *       This is the #1 skill for agentic coding!
 *
 * INSTRUCTIONS:
 *   1. Each code block below has a type error
 *   2. Read the error message (hover in your editor or run `npx tsc`)
 *   3. Try to understand what's wrong BEFORE asking AI
 *   4. Fix the error
 *   5. Ask your AI: "Explain this TypeScript error to me like I'm a beginner"
 *
 * WHY THIS MATTERS:
 *   When AI generates code and it has type errors, YOU need to
 *   understand the error to tell the AI how to fix it.
 */

// ERROR 1: Type mismatch
// Expected error: Type 'string' is not assignable to type 'number'
let score: number = "ninety-five";

// ERROR 2: Missing property
// Fix the object to match the type
type User = {
    name: string;
    email: string;
    age: number;
};

const user: User = {
    name: "Alice",
};

// ERROR 3: Excess property
// The object has a property that doesn't exist in the type
type Config = {
    host: string;
    port: number;
};

const config: Config = {
    host: "localhost",
    port: 3000,
    debug: true,
};

// ERROR 4: Nullable value
// This function might return undefined — handle it!
function findUser(id: number): string | undefined {
    const users = ["Alice", "Bob", "Charlie"];
    return users[id];
}

const userName: string = findUser(0);  // What if it returns undefined?

// ERROR 5: Array type mismatch
// The array has mixed types but is typed as number[]
const values: number[] = [1, 2, "three", 4, "five"];

// === AFTER FIXING ALL ERRORS ===
// Run: npx tsx modules/01-foundation/exercises/exercise-03.ts
// If it runs without errors, you're done! 🎉

console.log("✅ All type errors fixed! You're a Type Error Doctor now.");
