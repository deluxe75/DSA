1. this in Traditional Methods vs. Arrow Functions

    Traditional Methods: this is dynamically bound based on how the function is called at runtime. If passed as a callback or invoked standalone, this loses its original context and defaults to undefined (in strict mode) or the global object.

    Arrow Functions: Arrow functions do not have their own this binding. Instead, they capture this lexically from their surrounding outer scope at the time of creation. When used as callbacks, they retain the this value of the enclosing object or method.

2. Purpose of set Accessors

A set accessor (setter) provides data encapsulation and validation. Instead of allowing direct mutation of an object property, a setter allows executing custom validation logic (e.g., verifying positive numbers, enforcing type checks) or triggering side effects (e.g., logging changes or updating related properties) before mutating the underlying data.
3. Purpose of super() in Subclass Constructors

    Purpose: super() calls the constructor of the parent class (superclass) to initialize parent properties and establish the inherited prototype chain.

    Error on Omission: If omitted in a derived class constructor, JavaScript throws a ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor.

Part B: Objects and this (30%)
Task 1: Shopping Cart Object
JavaScript

const cart = {
  items: [],

  // Method to add item using object shorthand
  addItem(name, price, qty) {
    this.items.push({ name, price, qty });
  },

  // Method using reduce to calculate total
  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.qty), 0);
  },

  // Getter returning formatted total
  get getFormattedTotal() {
    const formatted = this.getTotal().toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `NGN ${formatted}`;
  }
};

// Test operations
cart.addItem("Laptop", 350000, 1);
cart.addItem("Mouse", 8500, 2);
cart.addItem("Keyboard", 15000, 1);

console.log("Items in Cart:", cart.items);
console.log("Numeric Total:", cart.getTotal());
console.log("Formatted Total:", cart.getFormattedTotal);

Part C: ES6 Classes (30%)
Task 2: Bank Account Class
JavaScript

class BankAccount {
  constructor(accountNumber, accountHolder, initialBalance = 0) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this._balance = initialBalance;
  }

  // Getter for current balance
  get balance() {
    return this._balance;
  }

  // Setter for deposit checking amount > 0
  set deposit(amount) {
    if (amount > 0) {
      this._balance += amount;
      console.log(`Successfully deposited NGN ${amount}. New balance: NGN ${this._balance}`);
    } else {
      console.log("Deposit failed: Amount must be greater than 0.");
    }
  }

  // Method for withdrawal
  withdraw(amount) {
    if (amount <= 0) {
      console.log("Withdrawal failed: Amount must be greater than 0.");
      return false;
    }
    if (amount > this._balance) {
      console.log(`Withdrawal failed: Insufficient funds. Current balance: NGN ${this._balance}`);
      return false;
    }
    this._balance -= amount;
    console.log(`Successfully withdrew NGN ${amount}. Remaining balance: NGN ${this._balance}`);
    return true;
  }
}

// Testing the BankAccount class
const account = new BankAccount("0123456789", "Chidi Okonkwo", 10000);

console.log("Initial Balance:", account.balance); // 10000

// Using setter for deposit
account.deposit = 5000;  // Balance becomes 15000
account.deposit = -200;  // Output error

// Testing withdrawals
account.withdraw(3000);  // Returns true, balance becomes 12000
account.withdraw(20000); // Output error, returns false
console.log("Final Balance:", account.balance); // 12000

Part D: Inheritance (20%)
Task 3: User Hierarchy
JavaScript

// Base Class
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  getRole() {
    return "User";
  }
}

// Subclass Student
class Student extends User {
  constructor(name, email, courses = []) {
    super(name, email);
    this.courses = courses;
  }

  enroll(courseName) {
    this.courses.push(courseName);
    console.log(`${this.name} enrolled in ${courseName}`);
  }

  getRole() {
    return "Student";
  }
}

// Subclass Instructor
class Instructor extends User {
  constructor(name, email, department) {
    super(name, email);
    this.department = department;
  }

  assignGrade(student, grade) {
    console.log(`${this.name} assigned grade '${grade}' to ${student.name}`);
  }

  getRole() {
    return "Instructor";
  }
}

// Testing the Class Hierarchy
const student1 = new Student("Amina", "amina@university.edu");
const instructor1 = new Instructor("Dr. Emeka", "emeka@university.edu", "Computer Science");

console.log(`${student1.name}'s Role:`, student1.getRole());       // Student
console.log(`${instructor1.name}'s Role:`, instructor1.getRole()); // Instructor

student1.enroll("CSE 102");
instructor1.assignGrade(student1, "A");