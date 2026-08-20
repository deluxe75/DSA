1. Spread Operator vs. Rest Parameters

    Spread Operator (...): Expands or "unpacks" an iterable (such as an array or object) into individual elements or properties. It is used when providing values (e.g., passing arguments into a function call, merging arrays, or copying objects).

    Rest Parameters (...): Collects or "packs" multiple separate values into a single array. It is used when receiving values (e.g., in a function parameter list or in a destructuring pattern).

    How to tell them apart:

        If ... is on the left side of an assignment or in a function signature/destructuring pattern, it is Rest (binding/receiving values).

        If ... is on the right side of an assignment, inside an array/object literal, or inside a function call, it is Spread (providing/unpacking values).

2. Destructuring Non-Existent Properties

    When destructuring a property that does not exist on an object, the variable evaluates to undefined.

    Handling non-existent properties: You can provide default values directly within the destructuring syntax using =. If the property evaluates to undefined, the variable takes the assigned default value instead.

JavaScript

const { name, role = "Guest" } = {}; // role becomes "Guest" instead of undefined

3. Array Copying: [...original] vs. Reference Assignment

    const copy = original copies the memory reference, not the values. Both variables point to the exact same array, so mutating copy will also modify original.

    const copy = [...original] creates a shallow copy (a brand-new array in memory populated with the elements of the original). Modifying the top-level elements of copy will leave original unchanged.

Part B: Array Destructuring (20%)
Task 1: Extract and Swap
JavaScript

const coordinates = [6.5244, 3.3792, 0];

// Extract into lat, lng, alt
let [lat, lng, alt] = coordinates;

console.log("Before Swap:");
console.log(`lat: ${lat}, lng: ${lng}, alt: ${alt}`);

// Swap lat and lng using destructuring
[lat, lng] = [lng, lat];

console.log("After Swap:");
console.log(`lat: ${lat}, lng: ${lng}, alt: ${alt}`);

Task 2: Rest in Destructuring
JavaScript

const scores = [95, 88, 76, 82, 91, 67, 73];

// Destructure highest, secondHighest, and collect remaining
const [highest, secondHighest, ...others] = scores;

console.log("Highest:", highest);
console.log("Second Highest:", secondHighest);
console.log("Others:", others);

Part C: Object Destructuring (20%)
Task 3: Student Profile
JavaScript

const profile = {
  firstName: "Aisha",
  lastName: "Mohammed",
  age: 21,
  department: "Computer Science",
  university: "Lincoln University",
  address: {
    city: "Abuja",
    state: "FCT"
  }
};

// Extract, rename, use nested destructuring, and assign default value
const {
  firstName: first,
  lastName: last,
  department,
  address: { city, state },
  gpa = 0.0
} = profile;

console.log("First Name:", first);
console.log("Last Name:", last);
console.log("Department:", department);
console.log("City:", city);
console.log("State:", state);
console.log("GPA:", gpa);

Part D: Spread and Rest (20%)
Task 4: Merge and Clone
JavaScript

const defaults = { theme: "light", language: "en", notifications: true };
const userSettings = { theme: "dark", fontSize: 16 };

// Merge defaults and userSettings using spread
const config = { ...defaults, ...userSettings };

// Create backup clone
const backup = { ...config };

// Modify backup theme
backup.theme = "blue";

// Verification
console.log("Config Theme:", config.theme); // Output: dark
console.log("Backup Theme:", backup.theme); // Output: blue

Task 5: Flexible Function
JavaScript

const summarize = (label, ...values) => {
  const count = values.length;
  const total = values.reduce((sum, val) => sum + val, 0);
  const average = count > 0 ? total / count : 0;

  return `${label}: count=${count}, total=${total}, average=${average}`;
};

// Test calls
console.log(summarize("Scores", 80, 90, 70, 85));
console.log(summarize("Prices", 500, 1200, 300));
console.log(summarize("Empty"));

Part E: Destructuring in Functions (20%)
Task 6: Refactor
JavaScript

// Refactored function using destructuring in parameters
const displayStudent = ({ name, score }) => {
  console.log(`Name: ${name}`);
  console.log(`Score: ${score}`);
  console.log(`Grade: ${score >= 70 ? "A" : score >= 50 ? "B" : "F"}`);
};

const students = [
  { name: "Emeka", score: 85 },
  { name: "Kemi", score: 42 },
  { name: "Tunde", score: 67 }
];

// Execute for each student
students.forEach(displayStudent);