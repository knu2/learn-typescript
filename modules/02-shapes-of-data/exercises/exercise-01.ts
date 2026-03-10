/**
 * =====================================================
 * EXERCISE 1: Design Your Data
 * =====================================================
 *
 * GOAL: Practice creating interfaces and types that model real-world data.
 *
 * SCENARIO:
 *   You're building a movie review app. You need to define the data
 *   shapes for movies, reviews, and users.
 *
 * INSTRUCTIONS:
 *   1. Create the interfaces/types described below
 *   2. Create sample objects that match each type
 *   3. Try creating objects with WRONG shapes to see the errors
 *
 * AGENTIC EXERCISE:
 *   After completing manually, ask your AI assistant:
 *   "Add a 'WatchList' interface that references Movie and User"
 *   Review what it generates — does it make sense?
 */

// TODO 1: Create a 'Movie' interface with:
//   - id (number)
//   - title (string)
//   - year (number)
//   - genre (string)
//   - rating (number, optional)
//   - director (string)
//   - tags (array of strings, optional)

// TODO 2: Create a 'Review' interface with:
//   - id (number)
//   - movieId (number)
//   - userId (number)
//   - score (number from 1-10 — hint: can you restrict this?)
//   - comment (string)
//   - createdAt (Date)
//   - isVerified (boolean, optional)

// TODO 3: Create a 'UserProfile' interface with:
//   - id (number)
//   - username (string)
//   - email (string)
//   - avatar (string, optional)
//   - bio (string, optional)
//   - joinedAt (Date)
//   - favoriteGenres (array of strings)

// TODO 4: Create a Status type that only allows: "draft" | "published" | "archived"
// type ReviewStatus = ???

// TODO 5: Create sample data
// const movie1: Movie = { ... };
// const review1: Review = { ... };
// const user1: UserProfile = { ... };

// === VERIFICATION ===
// Uncomment these to test after you create your interfaces:
// console.log("Movie:", movie1);
// console.log("Review:", review1);
// console.log("User:", user1);
console.log("✅ Exercise 1: Define your types, create objects, and see if TypeScript approves!");
