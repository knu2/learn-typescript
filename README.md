# Learn TypeScript for Agentic AI Coding

A hands-on TypeScript learning curriculum designed for engineers who work **with** AI coding assistants. Instead of memorizing syntax, you'll learn to **read, understand, and direct** TypeScript code — the skills that matter most when you're the architect and AI is the typist.

## Philosophy

> "You don't need to write TypeScript from memory. You need to **think** in TypeScript."

This curriculum teaches you to:
- 🧠 **Read** TypeScript code fluently
- 🎯 **Specify** what you want precisely so AI builds it correctly  
- 🔍 **Debug** type errors and understand compiler messages
- 🏗️ **Architect** type-safe systems using TypeScript's type system
- ✅ **Review** AI-generated code for correctness and quality

## Modules

| # | Module | Focus | Time |
|---|--------|-------|------|
| 1 | [Foundation](./modules/01-foundation/) | Types, variables, functions — the vocabulary | 1-2 hrs |
| 2 | [Shapes of Data](./modules/02-shapes-of-data/) | Interfaces, types, objects — modeling your domain | 1-2 hrs |
| 3 | [Control Flow & Logic](./modules/03-control-flow/) | Conditionals, loops, narrowing — directing behavior | 1-2 hrs |
| 4 | [Functions Deep Dive](./modules/04-functions-deep/) | Callbacks, generics, overloads — composing behavior | 1-2 hrs |
| 5 | [Modules & Project Structure](./modules/05-modules/) | Imports, exports, project layout — organizing code | 1-2 hrs |
| 6 | [Async & Promises](./modules/06-async/) | async/await, Promises, error handling — real-world IO | 1-2 hrs |
| 7 | [Advanced Types](./modules/07-advanced-types/) | Unions, intersections, utility types — power tools | 1-2 hrs |
| 8 | [OOP & Classes](./modules/08-oop/) | Classes, inheritance, access modifiers — patterns | 1 hr |
| 9 | [Error Handling & Debugging](./modules/09-error-handling/) | Try/catch, type errors, debugging — production skills | 1 hr |
| 10 | [Real-World Patterns](./modules/10-real-world/) | API clients, React props, config files — applied TS | 2-3 hrs |

## How to Use This Curriculum

Each module folder contains:
- **`README.md`** — Concept explainer with examples
- **`exercises/`** — Hands-on exercises to do **with your AI assistant**
- **`solutions/`** — Reference solutions with explanations

### The Learning Loop

```
1. READ the module README to understand the concept
2. OPEN an exercise file
3. ASK your AI assistant to help you complete it
4. REVIEW what the AI generated — understand every line
5. EXPERIMENT by asking the AI to modify or extend the solution
6. MOVE ON when you can explain the code to someone else
```

## Getting Started

```bash
# Initialize the project
npm init -y
npm install -D typescript @types/node tsx

# Verify TypeScript works
npx tsc --version

# Run any .ts file
npx tsx modules/01-foundation/exercises/exercise-01.ts
```
