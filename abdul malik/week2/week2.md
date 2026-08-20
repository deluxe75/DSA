1. slice vs. spliceslice(start, end): Returns a new array containing a shallow copy of a portion of the original array. It does not mutate the original array.splice(start, deleteCount, ...items): Modifies an array in place by removing, replacing, or adding elements. splice mutates the original array.2. How reduce Worksreduce iterates over an array and executes a user-provided callback function on each element, passing the return value from the calculation on the previous element. This accumulates all elements down to a single output value.The two main arguments passed into its callback function are:accumulator: Collects and holds the running result returned from the previous iteration.currentValue: The current element being processed in the array.3. Binary Search vs. Linear SearchEfficiency: Binary search operates in $O(\log n)$ logarithmic time because it eliminates half of the remaining elements in each step. Linear search operates in $O(n)$ linear time because it checks elements sequentially one by one.Prerequisite: Binary search requires the array to be sorted.Part B: Array Manipulation (30%)Task 1: Student RosterJavaScriptconst roster = ["Ada", "Buchi", "Carl", "David", "Eve"];

// 1. Add "Zainab" to the end
roster.push("Zainab");
console.log(roster);

// 2. Add "Abiodun" to the beginning
roster.unshift("Abiodun");
console.log(roster);

// 3. Remove the last student
roster.pop();
console.log(roster);

// 4. Remove the first student
roster.shift();
console.log(roster);

// 5. Replace student at index 2 with "Kola"
roster.splice(2, 1, "Kola");
console.log(roster);
Task 2: Slice PracticeJavaScriptconst months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const q1 = months.slice(0, 3);
const q2 = months.slice(3, 6);
const lastHalf = months.slice(6);

console.log("Q1:", q1);
console.log("Q2:", q2);
console.log("Last Half:", lastHalf);
Part C: Transformation Methods (30%)Task 3: Student GradesJavaScriptconst students = [
  { name: "Tunde", score: 82 },
  { name: "Fatima", score: 45 },
  { name: "Emeka", score: 91 },
  { name: "Kemi", score: 38 },
  { name: "Bola", score: 67 },
  { name: "Chidi", score: 55 }
];

// 1. Array of names using map
const studentNames = students.map(student => student.name);
console.log("Student Names:", studentNames);

// 2. Array of passing students (score >= 50) using filter
const passingStudents = students.filter(student => student.score >= 50);
console.log("Passed Students:", passingStudents);

// 3. Calculate class average using reduce
const classAverage = students.reduce((acc, student) => acc + student.score, 0) / students.length;
console.log("Class Average:", classAverage);

// 4. Chained filter and map to get names of students who failed
const failedStudentNames = students
  .filter(student => student.score < 50)
  .map(student => student.name);
console.log("Failed Student Names:", failedStudentNames);
Part D: Search Algorithms (20%)Task 4: Implement Both SearchesJavaScript// Linear Search implementation
const linearSearch = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
};

// Binary Search implementation
const binarySearch = (arr, target) => {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};

// Test data
const data = [3, 7, 11, 15, 22, 34, 41, 58, 63, 79, 88, 95];

// Testing Linear Search
console.log("Linear Search:");
console.log(linearSearch(data, 34)); // Expected: 5
console.log(linearSearch(data, 50)); // Expected: -1
console.log(linearSearch(data, 3));  // Expected: 0

// Testing Binary Search
console.log("Binary Search:");
console.log(binarySearch(data, 34)); // Expected: 5
console.log(binarySearch(data, 50)); // Expected: -1
console.log(binarySearch(data, 3));  // Expected: 0