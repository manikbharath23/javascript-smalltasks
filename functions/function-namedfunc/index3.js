// 1️⃣ Function with return type and function calling
function greet() {
    let a = 230;
    return a;
}
console.log("Returned value:", greet());

// 2️⃣ Function with parameters and arguments
function add(a, b) {
    let c = a + b;
    console.log("Sum:", c);
}
add(30, 40);

// 3️⃣ Function with fewer parameters and more arguments
function sum(a, b) {
    let c = a + b;
    console.log("Sum with extra arguments:", c);
}
sum(60, 40, 60, 70); // extra arguments are ignored


// 4️⃣ Function with more parameters and fewer arguments
function showDetails(a, b, d) {
    console.log("Values:", a, b, d);
}
showDetails(10, 30); // d is undefined

// 5️⃣ Function using 'this' keyword
var a = 30;
function showThis() {
    var a = 40;
    console.log("Local a:", a);
    console.log("Global a using this:", this.a);
    console.log("Global a using window:", window.a);
}
showThis();

// 6️⃣ Hoisting example
sayHello(); // Calling before declaration (works because of hoisting)

function sayHello() {
    console.log("Hello Developers!");
}