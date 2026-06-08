// 🔷 First, Why Do We Need Promises?
// JavaScript is single-threaded — it runs one thing at a time. But some tasks take time:

// Fetching data from an API 🌐
// Reading a file 📁
// Waiting for a timer ⏱️
// If JS waited for each task, the whole page would freeze! So JS handles these asynchronously — it moves on and comes back when the task is done.

// 🔷 What is a Promise?
// A Promise is an object that represents a future value — something that will be available later.
// A Promise has 3 states:
// ⏳ Pending   →  still waiting
// ✅ Resolved  →  success! value is ready
// ❌ Rejected  →  something went wrong
// Creating a Promise:
const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("✅ Data loaded!");   // success
  } else {
    reject("❌ Something went wrong!"); // failure
  }
});

// Using a Promise — .then() & .catch():
myPromise
  .then((result) => {
    console.log(result); // "✅ Data loaded!"
  })
  .catch((error) => {
    console.error(error); // "❌ Something went wrong!"
  })
  .finally(() => {
    console.log("Always runs — success or failure");
  });

// Real Example — Fetching API Data:
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => response.json())   // convert to JSON
  .then((data) => {
    console.log(data.name);              // use the data
  })
  .catch((error) => {
    console.error("API failed!", error);
  });

//   Promise Chaining:
getUserData(1)
  .then((user) => getOrders(user))       // return next promise
  .then((orders) => getProducts(orders)) // chain continues
  .then((products) => {
    console.log(products);
  })
  .catch((error) => {
    console.error(error); // one catch handles ALL errors above
  });

// Much cleaner than callback hell! But .then() chaining can still get long — so Async/Await was introduced.


// 🔷 Async / Await — The Cleanest Way
// async/await is just syntactic sugar over Promises — under the hood it's still Promises, but it reads like normal synchronous code.
// Rules:

// async keyword makes a function return a Promise
// await pauses execution inside an async function until the Promise resolves
// Always wrap in try/catch for error handling

// Same fetch example — but with async/await
const getUser = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    console.log(data.name); // "Leanne Graham"
  } catch (error) {
    console.error("API failed!", error);
  }
};
getUser();
// See how it reads top to bottom like normal code? No .then() chains!


