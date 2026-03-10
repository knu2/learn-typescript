/**
 * =====================================================
 * EXERCISE 1: Utility Type Lab
 * =====================================================
 *
 * GOAL: Master TypeScript's built-in utility types.
 *       These appear in virtually every TypeScript codebase.
 *
 * INSTRUCTIONS:
 *   1. Use utility types to create the requested types
 *   2. Create sample objects that satisfy each type
 *   3. If stuck, ask your AI: "What utility type should I use to [goal]?"
 */

// === BASE TYPES ===

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    inStock: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// TODO 1: Create a type for creating a new product (no id, no timestamps)
// type CreateProductDto = ???;

// TODO 2: Create a type for updating a product (all fields optional, no id)
// type UpdateProductDto = ???;

// TODO 3: Create a type for displaying a product card (only id, name, price, inStock)
// type ProductCard = ???;

// TODO 4: Create a type for product search results
// (product without description, plus a new 'relevanceScore' field)
// type ProductSearchResult = ???;

// TODO 5: Create a read-only version for product display
// type DisplayProduct = ???;

// TODO 6: Create a type where all product fields can be null
// (useful for form initialization)
// type NullableProduct = { [K in keyof Product]: Product[K] | null };
// Or find a cleaner way to write this!

// TODO 7: Create a category map type
// Record that maps category names to arrays of products
// type ProductCatalog = ???;

// TODO 8: Create discriminated union for product status events
// type ProductEvent =
//   | { type: "created"; product: Product }
//   | { type: "updated"; productId: string; changes: UpdateProductDto }
//   | { type: "deleted"; productId: string; reason: string };

// === CREATE SAMPLE DATA ===
// Create one object for each type you defined above
// This verifies your types are correct

// === TESTS ===
// const createDto: CreateProductDto = { ... };
// const updateDto: UpdateProductDto = { ... };
// const card: ProductCard = { ... };
// etc.

console.log("✅ Define your types and create sample objects that satisfy them!");

// === AGENTIC CHALLENGE ===
// Ask your AI:
// "Create a generic ApiResponse<T> type that wraps any data type with
//  status, message, pagination info, and error handling.
//  Then create specific types for ProductApiResponse, ProductListResponse, etc."
//
// Review the result:
//   - Does it use generics properly?
//   - Is the pagination type reusable?
//   - Would you add anything?
