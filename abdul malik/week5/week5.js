// task 1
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
// task 2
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
// task3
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
// task4
