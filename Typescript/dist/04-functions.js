"use strict";
//Basic function with types
function add(a, b) {
    return a + b;
}
//Optional parameters
function greet(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}
//Default parameters
function multiply(a, b = 1) {
    return a * b;
}
//Rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
//Arrow functions
const divide = (a, b) => {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
};
//Function types
let calculate;
calculate = add; // Valid
// calculate = greet; // Error: Type '(name: string, greeting?: string) => string' is not assignable to type '(x: number, y: number) => number'
//Find maximum
[5, 10, 3].reduce((max, num) => num > max ? num : max, 0); // 10
//Flatten arrays
[[1, 2], [3, 4]].reduce((flat, arr) => flat.concat(arr), []); // [1,2,3,4]
function updateStatus(status) {
    console.log(`Status updated to: ${status}`);
}
updateStatus("approved");
let myCircle = {
    color: "red",
    radius: 5
};
//String literal types
let direction;
direction = "right";
// direction = "north"; // Error: Type '"north"' is not assignable to type '"up" | "down" | "left" | "right"'
//Numeric literal types
let diceRoll;
diceRoll = 3;
