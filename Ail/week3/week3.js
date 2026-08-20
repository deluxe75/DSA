// task 1
const coordinates = [6.5244, 3.3792, 0];

// Extract into lat, lng, alt
let [lat, lng, alt] = coordinates;

console.log("Before Swap:");
console.log(`lat: ${lat}, lng: ${lng}, alt: ${alt}`);

// Swap lat and lng using destructuring
[lat, lng] = [lng, lat];

console.log("After Swap:");
console.log(`lat: ${lat}, lng: ${lng}, alt: ${alt}`);
// task2
const scores = [95, 88, 76, 82, 91, 67, 73];

// Destructure highest, secondHighest, and collect remaining
const [highest, secondHighest, ...others] = scores;

console.log("Highest:", highest);
console.log("Second Highest:", secondHighest);
console.log("Others:", others);
// task 3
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
// task 4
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
// task 5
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
// task6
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

