/**
 * =====================================================
 * EXERCISE 2: Function Signatures
 * =====================================================
 *
 * GOAL: Practice writing and reading function type signatures.
 *
 * INSTRUCTIONS:
 *   1. Each function below is missing its type annotations
 *   2. Add parameter types and return types
 *   3. Ask your AI assistant to help when you're stuck:
 *      "What should the parameter and return types be for this function?"
 *   4. After adding types, try calling the function with WRONG types
 *      and observe the errors
 *
 * LEARNING STRATEGY:
 *   - First, TRY to add types yourself
 *   - Then, ask AI to verify or correct your types
 *   - Finally, read the AI's explanation of WHY those types are correct
 */

// 1. Add types: takes a name, returns a greeting
function greet(name) {
    return `Hello, ${name}! Welcome to TypeScript.`;
}

// 2. Add types: takes two numbers, returns their average
function average(a, b) {
    return (a + b) / 2;
}

// 3. Add types: takes a price and tax rate, returns total
//    tax rate should be OPTIONAL (default to 0.12 for 12% VAT)
function calculateTotal(price, taxRate) {
    const tax = price * (taxRate ?? 0.12);
    return price + tax;
}

// 4. Add types: takes an array of numbers, returns the biggest one
function findMax(numbers) {
    return Math.max(...numbers);
}

// 5. Add types: takes a string, returns nothing (void)
function logMessage(message) {
    console.log(`[LOG] ${message}`);
}

// 6. CHALLENGE: Convert this to an arrow function WITH types
function isEven(n) {
    return n % 2 === 0;
}
// const isEven = ???

// === TEST YOUR WORK ===
console.log(greet("TypeScript Learner"));
console.log("Average:", average(85, 92));
console.log("Total:", calculateTotal(100));
console.log("Total with tax:", calculateTotal(100, 0.15));
console.log("Max:", findMax([3, 7, 2, 9, 4]));
logMessage("Exercise 2 complete!");

// === EXPERIMENT ===
// Uncomment these lines and observe the TypeScript errors:
// greet(42);
// average("hello", "world");
// calculateTotal("not a number");
// findMax("not an array");
