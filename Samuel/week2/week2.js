//Task 1

const roster = ["Ada", "Buchi", "Carl", "David", "Eve"];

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

// task 2
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const q1 = months.slice(0, 3);
const q2 = months.slice(3, 6);
const lastHalf = months.slice(6);

console.log("Q1:", q1);
console.log("Q2:", q2);
console.log("Last Half:", lastHalf);
// task 3
const students = [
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
// task4
// Linear Search implementation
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
// task 5
