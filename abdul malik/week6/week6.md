1. Named Exports vs. Default Exports

    Named Exports: Export multiple entities (functions, variables, classes) per file using explicit names.

    Default Export: Exports a single primary entity per file.

3 Syntax Differences When Importing:

    Curly Braces: Named imports require curly braces (import { add } from './operations.js'), whereas default imports do not (import formatResult from './formatter.js').

    Identifier Naming: Named imports must match the exact exported variable name (unless explicitly aliased with as), whereas default imports can be assigned any identifier upon import.

    Combining Imports: A default import is written directly before named imports when combined in a single import statement (import formatResult, { add, subtract } from './calculator.js').

2. Global Scope Pollution & Module Scoping

    Global Scope Pollution: Occurs when variables or functions are attached to the top-level global namespace (window or global), leading to accidental variable overwrites, naming collisions, and unpredictable state bugs.

    Prevention via ES6 Modules: ES6 modules enforce module scope. Variables declared inside a module file remain private to that file unless explicitly exported, isolating code and keeping the global namespace clean.

3. Transpiler vs. Module Bundler

    Transpiler (e.g., Babel): Translates modern JavaScript syntax (ES6+) into backward-compatible ES5 code so legacy browser engines can run it.

    Module Bundler (e.g., Vite, Webpack): Analyzes module dependency graphs and bundles multiple files, assets, and dependencies into single or chunked output files optimized for browser loading.

Part B: Building a Modular Calculator (40%)
Task 1: operations.js
JavaScript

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

Task 2: formatter.js
JavaScript

// Default export formatting function
const formatResult = (label, value) => `[CALC] ${label}: ${value}`;

export default formatResult;

Task 3: index.js
JavaScript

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

Part C: Refactoring Legacy Code (40%)
Task 4: Modular Student Manager
StudentStore.js
JavaScript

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

main.js
JavaScript

import StudentStore from './StudentStore.js';

const store = new StudentStore();

// Adding 3 students
store.addStudent("Amina", 85);
store.addStudent("Chidi", 92);
store.addStudent("Fatima", 98);

// Displaying top student
console.log("Top Student:", store.getTopStudent());