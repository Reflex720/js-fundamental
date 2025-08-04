// function sayHello(callback) {
//   setTimeout(() => {
//     console.log("Hello");
//     callback();
//   }, 1000);
// }

// function askHowAreYou(callback) {
//   setTimeout(() => {
//     console.log("How are you?");
//     callback();
//   }, 1000);
// }

// function sayGoodbye(callback) {
//   setTimeout(() => {
//     console.log("Goodbye");
//     callback();
//   }, 1000);
// }
// sayHello(() => {
//   askHowAreYou(() => {
//     sayGoodbye(() => {
//       console.log("Conversation ended.");
//     });
//   });
// });

const p1= new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve("Task 1 completed")
    },1000)
})

const p2= new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve("Task 2 completed")
    },3000)
})

const p3= new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve("Task 3 completed")
    },5000)
})

Promise.all([p1,p2,p3])
    .then((results)=>{
        console.log("all promise resolved")
        console.log(results)
    })
    .catch((error)=>{
        console.log("one of the promise rejected",error)
    })