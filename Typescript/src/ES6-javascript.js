let name = "John"; // can be reassigned
const version=17; // cannot be reassigned

// normal function
function greet(name) {
    return "Hello" + name;
}

// Arrow function
// An arrow function in JavaScript is a shorter syntax for writing functions, introduced in ES6 (ECMAScript 2015).
// It uses the => (fat arrow) syntax and has some important differences from regular functions.
const greet = (name) => "Hello" + name;

//Callbacks
// A callback is simply a function passed into another function as an argument, to be called later.
const greet = (name,callback) => {
    console.log("Hello" + name);
    callback(); //calling the fuction passed in
};
const sayBye = () => {
    console.log("GoodBye!!!");
};
greet("Ram", sayBye);
// Real-world analogy:

// You order food at Zomato 🍕 and give them your phone number (callback). 
// When food is ready, they call you back. You don't wait at the counter — you go do other things.

//Common usage:
setTimeout(() => {
    console.log("This runs after 2 seconds");
},2000);

//Event listener - callback runs when button is clicked
button.addEventListener("click", () => {
    console.log("Button clicked!");
});

//The Problem with Callbacks — "Callback Hell" 😵
// When callbacks are nested inside each other it gets messy
getUser(userId, (user) => {
  getOrders(user, (orders) => {
    getProducts(orders, (products) => {
      // deeply nested... hard to read!
    });
  });
});
//This is why Promises and Async/Await were invented — to solve callback hell!

// 🔷 Array Methods
// Array methods are built-in functions on arrays that help you process data cleanly without writing manual loops.
//forEach — just loop, no return
const fruits = ["apple", "mango", "banana"];
fruits.forEach((fruit) => {
    console.log(fruit);
});
// apple
// mango
// banana

// map — transform every item, returns new array
const prices = [100, 200, 300];

const discounted = prices.map(price => price * 0.9);
console.log(discounted); // [90, 180, 270]

// filter — keep only matching items
const ages = [12, 25, 17, 30, 15];

const adults = ages.filter(age => age >= 18);
console.log(adults); // [25, 30]

// find — get first matching item
const users = [
  { name: "Ram", age: 25 },
  { name: "Raj", age: 17 },
  { name: "Priya", age: 30 }
];

const found = users.find(user => user.age > 20);
console.log(found); // { name: "Ram", age: 25 }

// reduce — combine all items into one value
const cart = [200, 150, 300, 100];

const total = cart.reduce((sum, item) => sum + item, 0);
console.log(total); // 750

// some & every
const scores = [45, 80, 90, 55];

console.log(scores.some(s => s > 85));   // true  — at least one > 85
console.log(scores.every(s => s > 40));  // true  — all > 40

// Why it matters in Angular:
// Rendering a filtered list in Angular
this.products = allProducts.filter(p => p.inStock === true);

// Transforming API data
this.users1 = apiData.map(user => ({
  id: user.id,
  fullName: user.first_name + " " + user.last_name
}));

// 3. 🔷 Observables
// An Observable is like a stream of data over time that you can listen to (subscribe to).

import { Observable } from 'rxjs';

// Creating an observable
const myObservable = new Observable((observer) => {
  observer.next("First value");
  observer.next("Second value");
  observer.next("Third value");
  observer.complete();
});

// Subscribing to it (listening)
myObservable.subscribe({
  next: (value) => console.log(value),
  error: (err) => console.error(err),
  complete: () => console.log("Done!")
});

// Output:
// First value
// Second value
// Third value
// Done!

//How Angular uses Observables:
// HTTP call returns an Observable
this.http.get('https://api.example.com/users')
  .subscribe(data => {
    this.users = data;
  });

// Router events are Observables
this.router.events.subscribe(event => {
  console.log(event);
});

// 🔷 Destructuring
// Destructuring in JavaScript is a syntax that allows you to unpack values from arrays or properties from objects into separate variables in a concise way.
// It’s often used to make code cleaner and avoid repetitive property or index access.
// Object destructuring
const user = { name: "Ram", age: 25, city: "Chennai" };
const { name1, age } = user;
console.log(name1); // "Ram"

// Array destructuring
const colors = ["red", "green", "blue"];
const [first, second] = colors;
console.log(first); // "red"

// 🔷 Spread & Rest Operator
// Spread — expand an array/object
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const user2 = { name: "Ram" };
const updatedUser = { ...user, age: 25 }; // { name: "Ram", age: 25 }

// Rest — collect remaining args
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3, 4)); // 10







