"use strict";
class Person {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    greet() {
        return `Hello, I am ${this.name} and I am ${this.age}`;
    }
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
}
class Employee {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    getDetails() {
        return `${this.name} works in ${this.department}`;
    }
}
let karthika = new Employee(1, "Karthika", "Engineering");
console.log(karthika.getDetails());
