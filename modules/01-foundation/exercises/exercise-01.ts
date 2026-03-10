/**
 * =====================================================
 * EXERCISE 1: Type Detective
 * =====================================================
 *
 * GOAL: Learn to read and predict TypeScript types.
 *
 * INSTRUCTIONS:
 *   1. Look at each variable below
 *   2. WITHOUT running the code, predict what type TypeScript will infer
 *   3. Add the explicit type annotation to each variable
 *   4. Ask your AI assistant: "What type does TypeScript infer for each variable?"
 *   5. Compare your predictions with the AI's answer
 *
 * EXAMPLE:
 *   Before: let example = "hello";
 *   After:  let example: string = "hello";
 */

// === YOUR TURN: Add type annotations ===

let movieTitle = "Inception";

let releaseYear = 2010;

let isBlockbuster = true;

let rating = 8.8;

let director = null;

let genres = ["Sci-Fi", "Action", "Thriller"];

let boxOffice = [836_800_000, 292_600_000];

let movieInfo = ["Inception", 2010, true];

// === BONUS CHALLENGE ===
// Ask your AI assistant:
// "What's the difference between 'let' and 'const' for type inference?"
// Then predict what type TypeScript gives these:

const title = "The Matrix";  // Hint: it's NOT just "string"!

const year = 1999;

// Run this file with: npx tsx modules/01-foundation/exercises/exercise-01.ts
console.log("✅ Exercise 1 complete! Check if TypeScript is happy (no red squiggles).");
