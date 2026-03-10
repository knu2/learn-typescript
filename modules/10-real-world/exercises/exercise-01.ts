/**
 * =====================================================
 * EXERCISE 1: Build a CLI Task Manager
 * =====================================================
 *
 * This is a CAPSTONE exercise. You'll build a complete mini-project
 * by directing your AI assistant. This simulates real agentic coding.
 *
 * YOUR ROLE: Architect and Code Reviewer
 * AI'S ROLE: Code Writer
 *
 * === THE PROJECT ===
 *
 * Build a CLI task manager with the following features:
 *
 * 1. TYPES (ask AI to create these first):
 *    - Task { id, title, description?, status, priority, createdAt, dueDate? }
 *    - TaskStatus = "todo" | "in-progress" | "done"
 *    - TaskPriority = "low" | "medium" | "high" | "urgent"
 *    - TaskFilter { status?, priority?, search? }
 *
 * 2. TASK STORE (in-memory, ask AI to implement):
 *    - addTask(input: CreateTaskInput): Task
 *    - getTask(id: string): Task | undefined
 *    - updateTask(id: string, changes: Partial<Task>): Task | undefined
 *    - deleteTask(id: string): boolean
 *    - listTasks(filter?: TaskFilter): Task[]
 *    - getStats(): { total, byStatus: Record<TaskStatus, number>, byPriority: Record<TaskPriority, number> }
 *
 * 3. CLI COMMANDS (ask AI to implement):
 *    - "add <title>" — adds a new task
 *    - "list [--status=X] [--priority=Y]" — lists tasks with optional filters
 *    - "done <id>" — marks a task as done
 *    - "delete <id>" — deletes a task
 *    - "stats" — shows task statistics
 *
 * === HOW TO DO THIS EXERCISE ===
 *
 * Step 1: Ask AI to create the type definitions
 *         Review: Are the types correct? Are unions used properly?
 *
 * Step 2: Ask AI to implement the TaskStore class
 *         Review: Does it use generics? Are return types correct?
 *         Are edge cases handled (not found, duplicate IDs)?
 *
 * Step 3: Ask AI to implement the CLI parser
 *         Review: Is input validated? Are error messages helpful?
 *
 * Step 4: Ask AI to add features:
 *         - Sort by priority or due date
 *         - Search by title text
 *         - JSON import/export
 *
 * Step 5: Ask AI to write tests
 *         Review: Are edge cases tested? Are types used in test assertions?
 *
 * === REVIEW CHECKLIST ===
 *
 * After AI generates each piece, check:
 *   □ No 'any' types used
 *   □ All functions have explicit return types
 *   □ Optional properties use '?'
 *   □ Error cases are handled (not just the happy path)
 *   □ Types are reused, not duplicated
 *   □ The code compiles without errors (npx tsc --noEmit)
 */

console.log("🚀 Capstone Exercise: Build a CLI Task Manager with your AI assistant!");
console.log("Follow the instructions in the comments above.");
console.log("Focus on REVIEWING the AI's code, not writing it yourself.");
