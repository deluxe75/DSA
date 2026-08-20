// Task 1
const createGreeting = (name, greeting = "Hello", punctuation = "!") => {
  return `${greeting}, ${name}${punctuation}`;
};

// Test calls
console.log(createGreeting("Amina"));             // "Hello, Amina!"
console.log(createGreeting("Tunde", "Welcome"));    // "Welcome, Tunde!"
console.log(createGreeting("Kemi", "Hi", "..."));   // "Hi, Kemi..."
// Task 2
const calculatePrice = (basePrice, taxRate = 0.075, currency = "NGN") => {
  const total = basePrice * (1 + taxRate);
  const formattedAmount = total.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return `${currency} ${formattedAmount}`;
};

// Test combinations
console.log(calculatePrice(1000));                      // Default tax (7.5%) & currency (NGN) -> "NGN 1,075.00"
console.log(calculatePrice(5000, 0.10));                 // Custom tax (10%), default currency -> "NGN 5,500.00"
console.log(calculatePrice(250, 0.05, "USD"));           // Custom tax (5%) & currency (USD) -> "USD 262.50"
// task3
const processStudent = (student, onPass, onFail) => {
  if (student.score >= 50) {
    onPass(student);
  } else {
    onFail(student);
  }
};

const students = [
  { name: "Bola", score: 78 },
  { name: "Chidi", score: 42 },
  { name: "Dayo", score: 91 },
  { name: "Eze", score: 35 }
];

// Test using inline arrow function callbacks
students.forEach(student => {
  processStudent(
    student,
    s => console.log(`${s.name} passed with ${s.score}`),
    s => console.log(`${s.name} failed with ${s.score} -- needs improvement`)
  );
});
// task 4
const products = [
  { name: "Rice (50kg)", price: 45000, category: "food" },
  { name: "Laptop", price: 350000, category: "electronics" },
  { name: "Beans (50kg)", price: 38000, category: "food" },
  { name: "Phone", price: 150000, category: "electronics" },
  { name: "Palm Oil (25L)", price: 28000, category: "food" },
  { name: "Headphones", price: 15000, category: "electronics" }
];

// 1. Array of names of all food items
const foodNames = products
  .filter(product => product.category === "food")
  .map(product => product.name);

console.log("Food Names:", foodNames);

// 2. Total price of all electronics
const totalElectronicsPrice = products
  .filter(product => product.category === "electronics")
  .reduce((sum, product) => sum + product.price, 0);

console.log("Total Electronics Price:", totalElectronicsPrice);

// 3. New array where each product has an added priceWithTax property (7.5% tax)
const productsWithTax = products.map(product => ({
  ...product,
  priceWithTax: product.price * 1.075
}));

console.log("Products with Tax:", productsWithTax);

// 4. Find the most expensive product (using reduce)
const mostExpensiveProduct = products.reduce((max, product) => 
  product.price > max.price ? product : max
);

console.log("Most Expensive Product:", mostExpensiveProduct);
// task 5
const generateReport = (students) => {
  const total = students.length;
  const passed = students.filter(student => student.score >= 50).length;
  const failed = students.filter(student => student.score < 50).length;

  const totalScore = students.reduce((sum, student) => sum + student.score, 0);
  const average = Number((totalScore / total).toFixed(2));

  const topStudentObj = students.reduce((max, student) => 
    student.score > max.score ? student : max
  );
  const topStudent = topStudentObj.name;

  const summary = students.map(student => 
    `${student.name}: ${student.score} (${student.score >= 50 ? "Pass" : "Fail"})`
  );

  return { total, passed, failed, average, topStudent, summary };
};

// Test with 5 students
const testStudents = [
  { name: "Amina", score: 85 },
  { name: "Chidi", score: 42 },
  { name: "Fatima", score: 92 },
  { name: "Emeka", score: 48 },
  { name: "Tunde", score: 71 }
];

console.log(generateReport(testStudents));
