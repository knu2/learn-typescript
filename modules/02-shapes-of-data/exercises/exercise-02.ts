/**
 * =====================================================
 * EXERCISE 2: Extending and Composing Types
 * =====================================================
 *
 * GOAL: Learn to build complex types from simpler ones.
 *       This is how real-world applications are structured.
 *
 * INSTRUCTIONS:
 *   1. Complete each TODO
 *   2. When stuck, ask your AI: "How do I extend this interface?"
 *   3. After completing, ask: "Is there a better way to structure these types?"
 */

// === BASE TYPES (already defined for you) ===

interface Timestamped {
    createdAt: Date;
    updatedAt: Date;
}

interface Identifiable {
    id: string;
}

// TODO 1: Create a 'BaseEntity' that has BOTH Timestamped and Identifiable properties
// Hint: Use 'extends' with multiple interfaces
// interface BaseEntity extends ???, ??? { }

// TODO 2: Create a 'Product' that extends BaseEntity and adds:
//   - name (string)
//   - price (number)
//   - category (string)
//   - inStock (boolean)

// TODO 3: Create a 'DigitalProduct' that extends Product and adds:
//   - downloadUrl (string)
//   - fileSize (number)
//   - format (string)

// TODO 4: Create a 'PhysicalProduct' that extends Product and adds:
//   - weight (number)
//   - dimensions: { width: number; height: number; depth: number }
//   - shippingClass: "standard" | "express" | "overnight"

// TODO 5: Use a type intersection (&) to create an admin product type
// This should combine Product with admin-specific fields:
//   - lastEditedBy (string)
//   - internalNotes (string, optional)
// type AdminProduct = Product & { ??? };

// TODO 6: Create sample objects for each type
// Verify TypeScript is satisfied with your objects

// === AGENTIC CHALLENGE ===
// Ask your AI assistant:
// "Given these types, create a ShoppingCart interface that holds
//  an array of products with quantities, a user reference,
//  and calculates the total. Use the existing types."
//
// Review what it generates:
//   - Does it reuse existing types?
//   - Are the type relationships correct?
//   - Would you change anything?

console.log("✅ Exercise 2: Build your type hierarchy!");
