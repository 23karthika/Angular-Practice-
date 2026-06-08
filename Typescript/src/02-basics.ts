//Primitives

let username: string = "Alice";
let age: number = 30;
let isActive: boolean = true;

//Arrays
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: string[] = ["Apple", "Banana", "Cherry"];

//Tuples
let person: [string, number] = ["Bob", 25];

//Enums
enum Color {
    Red,
    Green,
    Blue
}
let favoriteColor: Color = Color.Green;


//Any(avoid when possible)
let value: any = "Hello, TypeScript!";
value = 42;

//Unknown(safer than any)
let unknownValue: unknown = "Hello, TypeScript!";
unknownValue = 42;

//Void (for functions that don't return a value)
function hello(message : string) : void {
    console.log(message);
}

//Null and Undefined
let nullValue : null = null;
let undefinedValue : undefined = undefined;

