"use strict";
//Primitives
let username = "Alice";
let age = 30;
let isActive = true;
//Arrays
let numbers = [1, 2, 3, 4, 5];
let fruits = ["Apple", "Banana", "Cherry"];
//Tuples
let person = ["Bob", 25];
//Enums
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Green;
//Any(avoid when possible)
let value = "Hello, TypeScript!";
value = 42;
//Unknown(safer than any)
let unknownValue = "Hello, TypeScript!";
unknownValue = 42;
//Void (for functions that don't return a value)
function hello(message) {
    console.log(message);
}
//Null and Undefined
let nullValue = null;
let undefinedValue = undefined;
