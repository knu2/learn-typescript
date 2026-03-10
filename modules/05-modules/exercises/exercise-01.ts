/**
 * =====================================================
 * EXERCISE 1: Module Architecture Challenge
 * =====================================================
 *
 * GOAL: Practice organizing code into modules.
 *
 * SCENARIO:
 *   You're building a task management system. You need to create
 *   a proper module structure with types, utilities, and services.
 *
 * INSTRUCTIONS:
 *   1. Ask your AI assistant to help you create the following file structure:
 *
 *   modules/05-modules/exercises/task-app/
 *   ├── types/
 *   │   ├── index.ts          # Barrel file
 *   │   ├── task.ts           # Task, TaskStatus, TaskPriority types
 *   │   └── user.ts           # User, UserRole types
 *   ├── utils/
 *   │   ├── index.ts          # Barrel file
 *   │   ├── validators.ts     # Input validation functions
 *   │   └── formatters.ts     # Date/string formatting functions
 *   ├── services/
 *   │   ├── taskService.ts    # CRUD operations for tasks
 *   │   └── userService.ts    # User management operations
 *   └── main.ts               # Entry point that uses everything
 *
 *   2. Define the types using interfaces and union types
 *   3. Create utility functions that work with your types
 *   4. Create service functions that combine types and utilities
 *   5. Wire everything together in main.ts
 *
 * AI COLLABORATION GUIDE:
 *   Step 1: "Create the types/task.ts file with Task, TaskStatus, and TaskPriority"
 *   Step 2: "Create the types/user.ts file with User and UserRole"
 *   Step 3: "Create barrel files for types/ and utils/"
 *   Step 4: "Create taskService.ts with createTask, completeTask, and getTasksByStatus"
 *   Step 5: "Create main.ts that imports and demonstrates everything"
 *
 * REVIEW CHECKLIST (after AI generates code):
 *   □ Are all imports using the barrel files?
 *   □ Are types exported with 'export' or 'export type'?
 *   □ Is there circular dependency? (A imports B, B imports A)
 *   □ Are functions properly typed with parameter and return types?
 *   □ Is the code organized logically?
 */

console.log("📁 This exercise creates a multi-file project.");
console.log("Follow the instructions in the comments above.");
console.log("Work with your AI assistant to build the structure!");
