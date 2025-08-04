
// const greet = () => "Hello!";

// const square = num => num * num;

// const add = (a, b) => a + b;


// const isEven = num => num % 2 === 0;


// const person = {
//   name: "Saideep",
//   greet: () => (`hello, ${this.name}`)
// }
// console.log(person.greet());

// const isPositive = num => {
//   if (num > 0) {
//     return true;
//   } else {
//     return false;
//   }
// };


// const greet = name => {
//   console.log("Hello, " + name);
// };

// const getUser = (name, age) => ({
//   name: name,
//   age: age
// });

// const welcome = (user = "Guest") => "Welcome, " + user;


const person = {
  name: "Saideep",
  greet() {
    console.log("Hello, " + this.name); // ✅ "Hello, Saideep"
  }
};
