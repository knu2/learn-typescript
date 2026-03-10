# Module 10: Real-World Patterns — Applied TypeScript

## What You'll Learn
This module ties everything together with patterns you'll encounter in actual projects. These are the scenarios where you'll collaborate with AI most heavily.

## Why This Matters for Agentic Coding
This IS agentic coding. Each exercise simulates a real task you'd give to an AI assistant, with a focus on reviewing and understanding the output.

---

## Core Patterns

### 1. API Client Pattern

```typescript
// A typed API client — the backbone of any frontend
interface ApiConfig {
  baseUrl: string;
  headers?: Record<string, string>;
  timeout?: number;
}

interface ApiResponse<T> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

class ApiClient {
  constructor(private config: ApiConfig) {}

  async get<T>(path: string): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.config.baseUrl}${path}`, {
      headers: this.config.headers,
    });
    const data = await response.json() as T;
    return { data, status: response.status, headers: {} };
  }

  async post<T, B>(path: string, body: B): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.config.baseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...this.config.headers },
      body: JSON.stringify(body),
    });
    const data = await response.json() as T;
    return { data, status: response.status, headers: {} };
  }
}
```

### 2. Config Pattern with Environment Variables

```typescript
// Type-safe configuration
interface AppConfig {
  server: {
    port: number;
    host: string;
  };
  database: {
    url: string;
    poolSize: number;
  };
  features: {
    enableCache: boolean;
    debugMode: boolean;
  };
}

function loadConfig(): AppConfig {
  return {
    server: {
      port: Number(process.env.PORT) || 3000,
      host: process.env.HOST || "localhost",
    },
    database: {
      url: process.env.DATABASE_URL || "sqlite://local.db",
      poolSize: Number(process.env.DB_POOL_SIZE) || 5,
    },
    features: {
      enableCache: process.env.ENABLE_CACHE === "true",
      debugMode: process.env.NODE_ENV !== "production",
    },
  };
}
```

### 3. State Machine Pattern

```typescript
// Model application state transitions
type OrderState = "draft" | "submitted" | "processing" | "shipped" | "delivered" | "cancelled";

interface OrderTransitions {
  draft: "submitted" | "cancelled";
  submitted: "processing" | "cancelled";
  processing: "shipped" | "cancelled";
  shipped: "delivered";
  delivered: never;
  cancelled: never;
}

class Order {
  private state: OrderState = "draft";

  transition(to: OrderTransitions[typeof this.state]) {
    console.log(`Order: ${this.state} → ${to}`);
    this.state = to as OrderState;
  }
}
```

### 4. Middleware/Plugin Pattern

```typescript
// Composable middleware pipeline
type Middleware<T> = (context: T, next: () => Promise<void>) => Promise<void>;

class Pipeline<T> {
  private middlewares: Middleware<T>[] = [];

  use(middleware: Middleware<T>): this {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context: T): Promise<void> {
    let index = 0;
    const next = async (): Promise<void> => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        await middleware(context, next);
      }
    };
    await next();
  }
}
```

### 5. React Component Props (Preview)

```typescript
// Even if you don't write React manually, AI generates it constantly

// Simple props
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
}

// Props with children
interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onClose?: () => void;
}

// Props with generics (e.g., a data table)
interface TableProps<T> {
  data: T[];
  columns: Array<{
    key: keyof T;
    header: string;
    render?: (value: T[keyof T], row: T) => React.ReactNode;
  }>;
  onRowClick?: (row: T) => void;
  loading?: boolean;
}
```

### 6. Zod Schema Validation (Common Library)

```typescript
import { z } from "zod";

// Define validation schema — generates TypeScript types too!
const UserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  age: z.number().int().min(0).max(150),
  role: z.enum(["admin", "user", "guest"]),
});

// Extract the TypeScript type from the schema
type User = z.infer<typeof UserSchema>;
// { name: string; email: string; age: number; role: "admin" | "user" | "guest" }

// Validate unknown input
function processInput(raw: unknown): User {
  return UserSchema.parse(raw);  // Throws if invalid
}
```

---

## 📝 Exercises

The exercises in this module are **project-based**. Each simulates a real task you'd give to an AI assistant. Focus on **reviewing** what AI generates.
