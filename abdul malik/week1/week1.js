//task 1
const PI = 3.14159;
const radius = 10;
const area = PI * radius * radius;
const circumference = 2 * PI * radius;

console.log("Area: " + area);
console.log("Circumference: " + circumference);

// task 2
const firstName = "Chidi";
const lastName = "Okonkwo";
const age = 22;
const university = "Lincoln University";

console.log(`Student: ${firstName} ${lastName}`);
console.log(`Age: ${age} years old`);
console.log(`${firstName} attends ${university} and is ${age} years old.`);
//task 3
const double = n => n * 2;

const greet = name => `Hello, ${name}!`;

const createUser = (name, age) => ({
  name,
  age,
  bio: `My name is ${name} and I am ${age} years old.`
});

console.log(double(5));
console.log(greet("Amina"));
console.log(createUser("Bola", 20));

// task 4
const students = ["Tunde", "Fatima", "Emeka"];

const welcomeStudent = name => `Welcome to CSE 102, ${name}!`;

for (let i = 0; i < students.length; i++) {
  console.log(welcomeStudent(students[i]));
}