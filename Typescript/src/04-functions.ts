//Basic function with types
function add(a: number, b: number): number{
    return a + b;
}

//Optional parameters
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

//Default parameters
function multiply(a: number, b: number = 1): number {
    return a * b;
}

//Rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}

//Arrow functions
const divide = (a: number, b: number): number => {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
};

//Function types
let calculate: (x: number, y: number) => number;
calculate = add; // Valid
// calculate = greet; // Error: Type '(name: string, greeting?: string) => string' is not assignable to type '(x: number, y: number) => number'

//Find maximum
[5, 10, 3].reduce((max, num) => num > max ? num : max, 0); // 10

//Flatten arrays
[[1,2],[3,4]].reduce((flat, arr) => flat.concat(arr), []); // [1,2,3,4]

//Union types (OR)
type Status = "pending" | "approved" | "rejected";
function updateStatus(status: Status): void {
    console.log(`Status updated to: ${status}`);
}
updateStatus("approved");

//Intersection types (AND)

interface Colorful{
    color: string;
}

interface Circle{
    radius: number;
}

type ColorfulCircle = Colorful & Circle;

let myCircle: ColorfulCircle = {
    color: "red",
    radius: 5
};

//String literal types
let direction: "up" | "down" | "left" | "right" ;
direction = "right";
// direction = "north"; // Error: Type '"north"' is not assignable to type '"up" | "down" | "left" | "right"'

//Numeric literal types
let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;
diceRoll = 3;
// diceRoll = 7; // Error: Type '7' is not assignable to type '1 | 2 | 3 | 4 | 5 | 6'

//Combining with other types
type SuccessResponse = {
    status: "success";
    data: any;
}

type ErrorResponse = {
    status: "error";
    message: string;
}

type ApiResponse = SuccessResponse | ErrorResponse;
