// task 1
// Named exports for math operations
export const add = (a, b) => a + b;

export const subtract = (a, b) => a - b;

export const multiply = (a, b) => a * b;

export const divide = (a, b) => {
  if (b === 0) {
    throw new Error("Division by zero is undefined.");
  }
  return a / b;
};
// task2
// Default export formatting function
const formatResult = (label, value) => `[CALC] ${label}: ${value}`;

export default formatResult;
// task 3

import { add, subtract, multiply, divide } from './operations.js';
import formatResult from './formatter.js';

const num1 = 20;
const num2 = 5;

console.log(formatResult("Addition", add(num1, num2)));
console.log(formatResult("Subtraction", subtract(num1, num2)));
console.log(formatResult("Multiplication", multiply(num1, num2)));

try {
  console.log(formatResult("Division", divide(num1, num2)));
  console.log(formatResult("Division by Zero", divide(num1, 0)));
} catch (error) {
  console.log(`[CALC] Error: ${error.message}`);
}
// task 4
class StudentStore {
  constructor() {
    this.students = [];
  }

  addStudent(name, score) {
    this.students.push({ name, score });
  }

  getTopStudent() {
    if (this.students.length === 0) return null;
    return this.students.reduce(
      (top, s) => (s.score > top.score ? s : top),
      this.students[0]
    );
  }
}

// Exporting as default
export default StudentStore;
// task 5
