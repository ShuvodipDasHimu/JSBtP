// var has global scope
// let has block scope
// const is block scoped and cannot be reassigned

let nr2 = 12;
var nr4 = 8;
const PI = 3.14159

let singleString = 'Hi there!'
let doubleString = "How are you?"

let language = "JavaScript"
let message = `Let's learn ${language}`
// console.log(message);

// Escape characters

let str = "Hello, what's your name? Is it \"Mike\"?" // \ can be used to ignore
// console.log(str);
let str2 = 'Hello, what\'s your name? Is it "Mike"?'
// console.log(str2);

let str3 = "New \nline.";
let str4 = "I'm containing a backslash \\!";
console.log(str3);
console.log(str4);