// let fruits = ["Apple", "Banana"];

// console.log("Original Array:", fruits);

// fruits.push("Mango");
// console.log("After push:", fruits); 

// let lastFruit = fruits.pop();
// console.log("Popped item:", lastFruit); 
// console.log("After pop:", fruits); 


// let colors = ["red", "green", "blue"];

// console.log(colors.includes("green")); 
// console.log(colors.includes("yellow"));



// let colors = ["red", "green", "blue", "green"];

// console.log(colors.indexOf("green")); 
// console.log(colors.indexOf("yellow")); 


// let arr1 = [1, 2];
// let arr2 = [3, 4];
// let arr3 = [5, 6];

// let combined = arr1.concat(arr2, arr3);

// console.log("Original arr1:", arr1);
// console.log("Combined array:", combined); 


// let greeting = ["Hello"];
// let name = ["Ayush"];

// let message = greeting.concat(name);
// console.log(message); 

// console.log(Array.isArray([1, 2])); 
// console.log(Array.isArray("hello")); 


// let n1 = 10;
// let n2 = 23;
// let n3 = '12';
// console.log(Array.of(n1, n2, n3)); 


// let a = [1, 2, 3, 4];
// let b = a.slice(1, 3);
// console.log(b); 


// let a = [1, 2, 3, 4];
// a.splice(1, 2);
// console.log(a); 

// let str = "HeLLo";
// console.log(str.toLowerCase());

// let str = "hello";
// console.log(str.toUpperCase());


// let str = "hello";
// console.log(str.charAt(1));

// let str = "hello";
// console.log(str.indexOf("l")); 

// let obj = { name: "Krishna", age: 30 };
// console.log(Object.keys(obj)); 

// let obj = { name: "Krishna", age: 30 };
// console.log(Object.values(obj)); 


// let obj = { name: "Ram", age: 25 };

// obj.age = 30;  
// console.log(obj); 


// let obj = { name: "Ram", age: 25 };

// obj.age = 30;
// console.log(obj); 


// let person = { name: "Shyam" };
// person.age = 25;

// console.log(person); 

// let obj = { name: "Shiva", age: 1000 };

// let entries = Object.entries(obj);

// console.log(entries);


let obj = { name: "Krishna", age: 25 };

console.log(obj.hasOwnProperty("name")); // true
console.log(obj.hasOwnProperty("city")); // false


let obj1 = { name: "Shiva" };
let obj2 = { age: 1000 };

let merged = Object.assign({}, obj1, obj2);

console.log(merged); 




