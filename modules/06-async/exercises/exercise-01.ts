/**
 * =====================================================
 * EXERCISE 1: Async Patterns Practice
 * =====================================================
 *
 * GOAL: Practice async/await patterns that you'll see
 *       constantly in AI-generated code.
 *
 * INSTRUCTIONS:
 *   1. Implement each async function
 *   2. Use proper TypeScript types for all Promises
 *   3. The simulated functions at the top fake API calls
 *   4. Run with: npx tsx modules/06-async/exercises/exercise-01.ts
 */

// === SIMULATED API (don't change these) ===

interface User {
    id: number;
    name: string;
    email: string;
}

interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

// Simulates an API call with a delay
function simulateApi<T>(data: T, delayMs: number = 100): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(data), delayMs));
}

function simulateError(message: string): Promise<never> {
    return new Promise((_, reject) =>
        setTimeout(() => reject(new Error(message)), 100)
    );
}

const fakeUsers: User[] = [
    { id: 1, name: "Alice", email: "alice@test.com" },
    { id: 2, name: "Bob", email: "bob@test.com" },
    { id: 3, name: "Charlie", email: "charlie@test.com" },
];

const fakePosts: Post[] = [
    { id: 1, userId: 1, title: "Hello World", body: "My first post" },
    { id: 2, userId: 1, title: "TypeScript Tips", body: "Learn generics" },
    { id: 3, userId: 2, title: "Async Patterns", body: "Promise.all is great" },
];

// === YOUR EXERCISES ===

// TODO 1: Fetch a user by ID
// Return null if not found
async function fetchUser(id: number): Promise<User | null> {
    // Hint: use simulateApi() and fakeUsers.find()
    return null; // Replace
}

// TODO 2: Fetch all posts by a user
async function fetchUserPosts(userId: number): Promise<Post[]> {
    // Hint: use simulateApi() and fakePosts.filter()
    return []; // Replace
}

// TODO 3: Fetch a user AND their posts in parallel
// Return both in a single object
interface UserWithPosts {
    user: User;
    posts: Post[];
}

async function fetchUserWithPosts(userId: number): Promise<UserWithPosts | null> {
    // Hint: Use Promise.all to run both fetches simultaneously
    return null; // Replace
}

// TODO 4: Fetch multiple users in parallel
async function fetchMultipleUsers(ids: number[]): Promise<(User | null)[]> {
    // Hint: Use Promise.all with map
    return []; // Replace
}

// TODO 5: Implement retry logic
// If the operation fails, retry up to maxRetries times
async function withRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3
): Promise<T> {
    // Hint: Use a for loop with try/catch
    // On the last retry, let the error propagate
    return undefined as any; // Replace
}

// TODO 6: Implement a timeout wrapper
// If the operation doesn't complete within timeoutMs, throw an error
async function withTimeout<T>(
    operation: Promise<T>,
    timeoutMs: number
): Promise<T> {
    // Hint: Use Promise.race with a timeout promise
    return undefined as any; // Replace
}

// === TESTS ===
async function runTests() {
    console.log("--- Test 1: fetchUser ---");
    const user = await fetchUser(1);
    console.log("User 1:", user);
    const missing = await fetchUser(99);
    console.log("User 99:", missing);  // null

    console.log("\n--- Test 2: fetchUserPosts ---");
    const posts = await fetchUserPosts(1);
    console.log("Alice's posts:", posts.length, "posts");

    console.log("\n--- Test 3: fetchUserWithPosts ---");
    const userWithPosts = await fetchUserWithPosts(1);
    console.log("User with posts:", userWithPosts?.user.name, "-", userWithPosts?.posts.length, "posts");

    console.log("\n--- Test 4: fetchMultipleUsers ---");
    const users = await fetchMultipleUsers([1, 2, 99]);
    console.log("Multiple users:", users.map((u) => u?.name ?? "not found"));

    console.log("\n--- Test 5: withRetry ---");
    let attempts = 0;
    try {
        const result = await withRetry(async () => {
            attempts++;
            if (attempts < 3) throw new Error("Flaky operation");
            return "Success on attempt " + attempts;
        });
        console.log("Retry result:", result);
    } catch (e: any) {
        console.log("Retry failed:", e.message);
    }

    console.log("\n--- Test 6: withTimeout ---");
    try {
        const fast = await withTimeout(simulateApi("fast!", 50), 200);
        console.log("Fast result:", fast);
    } catch (e: any) {
        console.log("Timeout:", e.message);
    }

    try {
        const slow = await withTimeout(simulateApi("slow...", 500), 100);
        console.log("Slow result:", slow);
    } catch (e: any) {
        console.log("Timeout:", e.message);  // Should timeout
    }

    console.log("\n✅ All async tests complete!");
}

runTests();
