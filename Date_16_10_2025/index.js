// Arrays in javascript

// let arr = [1, 2, 3, 4];
// console.log(arr);
// let a = ["xyz", "abc"]
// console.log(a);
// function addBook() {
//     let b = prompt("Enter book name");
//     console.log(b);
//     a.push(b); // add at the end
//     console.log(a);
// }
// function removeBook() {
//     let b = prompt("Enter book name to remove");
//     a.pop(b); //remove from end
//     console.log(a);
// }
// function displayBooks() {
//     console.log(a);
// }
a = [1, 2, 3]
a.shift("a1");//remove from start
console.log(a);
a.unshift("a1");// add at the start
console.log(a);
// Develop a smaple usecase of case matching (Lowercase with single character)
// Splice method
let arr = [1, 2, 3, 4, 5];
console.log(arr);
arr.splice(2, 3, "a", "b", "c"); // (index, how many to remove, what to add)

// slice method
let arr2 = [1, 2, 3, 4, 5];
let newArr = arr2.slice(1, 4);
console.log(newArr);
// filter method

