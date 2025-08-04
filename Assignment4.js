// const fruits = ["apple", "banana", "cherry"];

// for (const fruit of fruits) {
//   console.log(fruit.toUpperCase());
// }


// const students = ["Ravi", "Priya", "Amit"];

// for (const student of students) {
//   console.log(`Welcome, ${student}!`);
// }


// const scores = [80, 90, 100];
// for (const score of scores) {
//   console.log(score * 2);
// }


// const numbers = [11, 22, 33, 44, 55];

// numbers.forEach(function(number) {
//   if (number % 2 === 0) {
//     console.log(number);
//   }
// });



// const user = {
//   name: "Rahul",
//   age: 24,
//   city: "Delhi"
// };

// for (let key in user) {
//   console.log(key + " => " + user[key]);
// }


const firstNames = ["Asha", "Vikram"];
const lastNames = ["Singh", "Sharma"];

for (const [index, firstName] of firstNames.entries()) {
  console.log(firstName + " " + lastNames[index]);
}
