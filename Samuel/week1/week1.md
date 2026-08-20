1. let vs. const

    const: Declares a variable with a read-only reference. The variable cannot be reassigned after initialization.

    let: Declares a reassignable variable.

    When to use: Use const by default for all variables, arrays, and objects to prevent accidental reassignment. Use let only when you explicitly know the value will change over time (e.g., loop counters, state flags, or mathematical accumulators).

2. Block Scope vs. Function Scope

    Block Scope (let/const): Limits variable accessibility strictly to the code block {} in which it is defined (e.g., inside an if statement or for loop). The variable does not exist outside those curly braces.

    Function Scope (var): Limits variable accessibility to the enclosing function, regardless of block structures inside that function.

3. Temporal Dead Zone (TDZ)

The Temporal Dead Zone (TDZ) is the region of code execution where a let or const variable is declared but cannot be accessed prior to its actual initialization line. Although let and const are hoisted, accessing them during the TDZ throws a ReferenceError.
JavaScript

console.log(a); // Output: undefined (hoisted var)
console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)

var a = 5;
let b = 10;

4. Why Template Literals are Preferred

    Readability: Eliminates messy quote string concatenation (+) and reduces syntax errors around spaces.

    Expression Interpolation: Allows inline JavaScript expressions directly via ${expression} syntax.

    Multi-line Support: Supports string breaking across multiple lines naturally without needing newline escape characters (\n).

Part B: Code Conversion (70%)
Task 1: Variable Declarations
JavaScript

const PI = 3.14159;
const radius = 10;
const area = PI * radius * radius;
const circumference = 2 * PI * radius;

console.log("Area: " + area);
console.log("Circumference: " + circumference);

Task 2: Template Literals
JavaScript

const firstName = "Chidi";
const lastName = "Okonkwo";
const age = 22;
const university = "Lincoln University";

console.log(`Student: ${firstName} ${lastName}`);
console.log(`Age: ${age} years old`);
console.log(`${firstName} attends ${university} and is ${age} years old.`);

Task 3: Arrow Functions
JavaScript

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

Task 4: Combined
JavaScript

const students = ["Tunde", "Fatima", "Emeka"];

const welcomeStudent = name => `Welcome to CSE 102, ${name}!`;

for (let i = 0; i < students.length; i++) {
  console.log(welcomeStudent(students[i]));
}