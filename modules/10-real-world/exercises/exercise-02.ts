/**
 * =====================================================
 * EXERCISE 2: Review AI-Generated Code
 * =====================================================
 *
 * This exercise trains your CODE REVIEW skills.
 * Below is "AI-generated" code that has issues.
 * Find and fix all the problems.
 *
 * INSTRUCTIONS:
 *   1. Read each code block carefully
 *   2. Identify the issue(s)
 *   3. Write the fix
 *   4. Explain WHY it's wrong (this is the real learning)
 *   5. Check your answers by asking AI: "What's wrong with this code?"
 */

// === REVIEW 1: API Response Handler ===
// What's wrong with this code?

async function fetchUserData(userId: string) {
    const response = await fetch(`/api/users/${userId}`);
    const data = await response.json();
    return data.user.name;  // What could go wrong here?
}

// Issues to look for:
// - Is the response type specified?
// - What if fetch fails?
// - What if response is not OK (404, 500)?
// - What if data.user is undefined?
// - What's the return type?

// === REVIEW 2: Type Safety Violations ===
// This code compiles but has runtime risks

function processItems(items: any[]) {
    return items.map((item) => {
        return {
            id: item.id,
            name: item.name.toUpperCase(),
            total: item.price * item.quantity,
        };
    });
}

// Issues to look for:
// - What type should 'items' actually be?
// - What if an item doesn't have 'name' or 'price'?
// - What should the return type be?

// === REVIEW 3: State Management Bug ===
// This code has a subtle mutation bug

interface AppState {
    users: User[];
    selectedUserId: string | null;
}

interface User {
    id: string;
    name: string;
    email: string;
    preferences: {
        theme: "light" | "dark";
        notifications: boolean;
    };
}

function updateUserPreferences(
    state: AppState,
    userId: string,
    prefs: Partial<User["preferences"]>
): AppState {
    const user = state.users.find((u) => u.id === userId);
    if (user) {
        Object.assign(user.preferences, prefs);  // Is this OK?
    }
    return state;
}

// Issues to look for:
// - Does this create a new state or mutate the existing one?
// - Is the original state preserved?
// - How should immutable updates be done?

// === REVIEW 4: Generic Constraints ===
// This code is over-permissive

function merge(target: object, source: object): object {
    return { ...target, ...source };
}

const result = merge({ name: "Alice" }, { age: 30 });
// result.name → Error! TypeScript doesn't know about 'name'

// Fix: How would you make this generic so TypeScript knows
// the merged object has properties from both inputs?

// === REVIEW 5: Error Handling ===
// This error handler swallows important information

async function saveUser(user: User): Promise<boolean> {
    try {
        await fetch("/api/users", {
            method: "POST",
            body: JSON.stringify(user),
        });
        return true;
    } catch {
        return false;
    }
}

// Issues to look for:
// - What information is lost?
// - How would the caller know WHAT went wrong?
// - Is the return type sufficient?

console.log("🔍 Review each code block, find the issues, and fix them!");
console.log("Ask your AI assistant to explain each fix.");
