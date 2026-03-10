/**
 * =====================================================
 * EXERCISE 1: The Type Narrowing Gauntlet
 * =====================================================
 *
 * GOAL: Practice type narrowing — the skill of making TypeScript
 *       understand what type a value is at each point in your code.
 *
 * INSTRUCTIONS:
 *   1. Implement each function using type narrowing
 *   2. Do NOT use 'any' or type assertions (as Type)
 *   3. Ask your AI: "What types does TypeScript know about inside each branch?"
 */

// CHALLENGE 1: typeof narrowing
// Process the input differently based on its type
function processInput(input: string | number | boolean): string {
    // TODO: Return:
    //   - string → uppercase version
    //   - number → "Number: " + the number doubled
    //   - boolean → "Yes" or "No"
    return ""; // Replace this
}

// CHALLENGE 2: Discriminated union
// Calculate the monthly payment based on payment type
type Payment =
    | { type: "one-time"; amount: number }
    | { type: "subscription"; monthlyAmount: number; months: number }
    | { type: "installment"; totalAmount: number; installments: number };

function describePayment(payment: Payment): string {
    // TODO: Return a description string for each payment type
    //   one-time: "One-time payment of $X"
    //   subscription: "Monthly subscription of $X/month for Y months"
    //   installment: "Z installments of $X each"
    return ""; // Replace this
}

// CHALLENGE 3: Truthiness + optional chaining
interface Order {
    id: number;
    customer: {
        name: string;
        email?: string;
        phone?: string;
    };
    items: Array<{
        name: string;
        quantity: number;
        price: number;
    }>;
    notes?: string;
    discount?: {
        code: string;
        percentage: number;
    };
}

function getOrderSummary(order: Order): string {
    // TODO: Return a summary string that includes:
    //   - Customer name
    //   - Contact info (email OR phone, prefer email, or "No contact")
    //   - Number of items
    //   - Discount code if present, or "No discount"
    //   - Notes if present, or "No notes"
    return ""; // Replace this
}

// CHALLENGE 4: Exhaustive check
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

function getMethodColor(method: HttpMethod): string {
    // TODO: Return a color for each method
    //   GET → "green", POST → "blue", PUT → "orange",
    //   DELETE → "red", PATCH → "purple"
    // Include an exhaustive check so adding new methods causes a compile error
    return ""; // Replace this
}

// === TESTS ===
console.log(processInput("hello"));        // HELLO
console.log(processInput(21));             // Number: 42
console.log(processInput(true));           // Yes

console.log(describePayment({ type: "one-time", amount: 99.99 }));
console.log(describePayment({ type: "subscription", monthlyAmount: 9.99, months: 12 }));
console.log(describePayment({ type: "installment", totalAmount: 1200, installments: 6 }));

const sampleOrder: Order = {
    id: 1,
    customer: { name: "Alice", email: "alice@test.com" },
    items: [{ name: "Widget", quantity: 2, price: 29.99 }],
    discount: { code: "SAVE20", percentage: 20 },
};
console.log(getOrderSummary(sampleOrder));

console.log(getMethodColor("GET"));        // green
console.log(getMethodColor("DELETE"));     // red

// === AGENTIC CHALLENGE ===
// Ask your AI:
// "Add a new HttpMethod 'OPTIONS' — what happens to getMethodColor?"
// Observe how the exhaustive check catches the missing case!
