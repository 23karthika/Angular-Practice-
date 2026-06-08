"use strict";
//Type assertions
let someValue = "Hi there!";
let strLength = someValue.length;
//or
let strLength2 = someValue.length;
// Type guards
function processValue(value) {
    if (typeof value === "string") {
        console.log(`String value: ${value.toUpperCase()}`);
    }
    else {
        console.log(`Number value: ${value.toFixed(2)}`);
    }
}
class Dog {
    bark() {
        console.log("bark");
    }
}
class Cat {
    meow() {
        console.log("meow");
    }
}
function makeSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
