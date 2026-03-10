# Module 5: Modules & Project Structure — Organizing Code

## What You'll Learn
Real projects have dozens or hundreds of files. TypeScript's module system controls how code is organized, shared, and isolated. Understanding imports/exports is essential for navigating AI-generated codebases.

## Why This Matters for Agentic Coding
When you ask AI to "create a user service," it needs to know where to put it, what to import, and what to export. Understanding module structure is how you direct the AI to build well-organized projects.

---

## Core Concepts

### 1. Named Exports — Share Multiple Things

```typescript
// file: utils/math.ts
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export const PI = 3.14159;

// file: main.ts
import { add, multiply, PI } from "./utils/math.js";
console.log(add(2, 3));  // 5
```

### 2. Default Exports — One Main Thing Per File

```typescript
// file: models/User.ts
export default interface User {
  id: number;
  name: string;
  email: string;
}

// file: main.ts
import User from "./models/User.js";
// You can name it anything when importing a default export
import UserType from "./models/User.js";  // Also valid
```

### 3. Re-exports — Barrel Files

```typescript
// file: utils/index.ts (barrel file)
export { add, multiply } from "./math.js";
export { formatDate, parseDate } from "./date.js";
export { validateEmail } from "./validation.js";

// file: main.ts — import everything from one place!
import { add, formatDate, validateEmail } from "./utils/index.js";
```

**🎯 Agentic Tip:** When asking AI to create a module, say "create a barrel file for clean imports."

### 4. Type-Only Imports — Import Types Without Code

```typescript
// Import ONLY the type, not any runtime code
import type { User } from "./models/User.js";

// This is useful when you only need the type for annotations
function processUser(user: User): void {
  console.log(user.name);
}
```

### 5. Common Project Structures

```
my-project/
├── src/
│   ├── index.ts           # Entry point
│   ├── types/             # Shared type definitions
│   │   ├── index.ts       # Barrel file
│   │   ├── user.ts
│   │   └── api.ts
│   ├── utils/             # Utility functions
│   │   ├── index.ts       # Barrel file
│   │   ├── validation.ts
│   │   └── formatting.ts
│   ├── services/          # Business logic
│   │   ├── userService.ts
│   │   └── authService.ts
│   └── config/            # Configuration
│       └── constants.ts
├── tsconfig.json
└── package.json
```

### 6. Namespaces and Module Resolution

```typescript
// tsconfig.json paths (alias imports)
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],           // @/utils/math → ./src/utils/math
      "@types/*": ["./src/types/*"] // @types/user → ./src/types/user
    }
  }
}

// Usage with path aliases
import { User } from "@types/user";
import { validate } from "@/utils/validation";
```

---

## Key Vocabulary for AI Prompts

| You Say | AI Understands |
|---------|---------------|
| "Export this function" | `export function foo()` |
| "Make it the default export" | `export default class/function` |
| "Create a barrel file" | `index.ts` with re-exports |
| "Import only the type" | `import type { Foo }` |
| "Organize by feature" | Group related files in folders |
| "Use path aliases" | Configure `paths` in tsconfig |

---

## 📝 Exercises

Go to the [exercises](./exercises/) folder!
