// const a = 10
// console.log(a);

// TypeError: Assignment to constant variable.
//     at index.js:4:3
// (anonymous) @ index.js:4

// a = "password"
// console.log(a)

// console.log(2 + 10)
// // operators
// + - * / % ** ++ --

// relational operators:
// > < <= >= != == ===
// a = 10
// console.log(a)
// b = '10'
// console.log(b)
// console.log(a == b)
// it will check only value
// console.log(a === b)
// it will check both datatype and the value

// Reading Input From End Users : 
// let price = prompt("Enter the price")
// let quantity = prompt("Enter the quantity")
// let total = price * quantity
// alert("The total cost is " + total)

// Simulation Of Simple Calculator 
let n1 = parseInt(prompt("Enter First Number"));
let n2 = parseInt(prompt("Enter First Number"));
let ch = prompt("Enter a operator + - * / %");
switch (ch) {
    case '+': alert(n1 + n2);
        break;
    case '-': alert(n1 - n2);
        break;
    case '*': alert(n1 * n2);
        break;
    case '/': alert(n1 / n2);
        break;
    case '%': alert(n1 % n2);
        break;

}


