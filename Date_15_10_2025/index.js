// syntax:
/*
function functionName(parameters){
    // code to be executed
}
*/
// function add(){

// }

// TYpes of functions
// 1.Named function
// 2.Anonymous function
// 3.Self-invoking function
// 4.Arrow function
// 5.recursive function

// let pin = parseInt(prompt("Enter your pin"));
// if (pin == 1234) {
//     alert("Welcome to your account");
// } else {
//     alert("Invalid pin");
// }

// 2. Anonymous function
let variable = function () {
    console.log("Hello from anonymous function");
}
variable();

// 3. IIFE - Immediately Invoked Function Expression
(function () {
    console.log("Hello from IIFE");
})();
console.log("IIFE");

// 4. Arrow function
let arrowFunction = () => {
    console.log("Hello from arrow function");
}
arrowFunction();
