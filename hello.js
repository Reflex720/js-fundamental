// // // // // let num=9999999999999999999999999n;
// // // // // console.log(num);

// // // // // // console.log(typeof num);

// // // // // console.log(Number.MAX_SAFE_INTEGER);


// // // // // let num = BigInt("9999999999999999999999999");
// // // // // console.log(num);
// // // // // console.log(typeof num);

// // // // // const user = {
// // // // //     name: "John",
// // // // //     age: 30,
// // // // //     isLoggedIn: true
// // // // // }
// // // // // console.log(user);

// // // // // let id="123";
// // // // // let newid = Number(id);

// // // // // console.log(newid);
// // // // // console.log(typeof newid);

// // // // // let user="ganesh";
// // // // // let age = 34;
// // // // // let email = "Ayush@gmail.com";
// // // // // console.log(`user is ${user} and age is ${age} and email is ${email}`);
// // // // // console.log("1"+2+2);
// // // // // // console.log(1+2+"2");

// // // // // let x  = 3;
// // // // // let y = ++x;
// // // // // console.log(x);
// // // // // console.log(y);

// // // // console.log(3 == "3");
// // // // console.log(3 === "3");

// // // let x = 10;
// // // console.log(x++ + ++x); 

// // // console.log( 0 == false);
// // // console.log(0 === false);
// // // console.log(null == undefined);
// // // console.log(null === undefined);

// // // a =  200
// // // b = 33
// // // if b > a :
// // //    print("b is greater than a")
// // // else:
// // // print("a is greater than b")
 
// // // let m1 = 70 
// // // let m2 = 60
// // // let m3 = 80

// // // m= m1+m2+m3/3

// // // if (m >= 90) {
// // //     console.log("Grade A");
// // // }
// // //   if (m >= 75){
// // //     console.log("Grade B");
// // //   }
// // // else {
// // //     console.log("Grade C");
// //     // }

// // // let age = 56;

// // // let result = (age >=18) ? "Adult" : "Minor";
// // // console.log(result);

// //     let day = 8

// //     switch (day) {
        
// //         case 1:
// //             console.log("Monday");
// //             break;
// //         case 2:
// //             console.log("Tuesday");
// //             break;
// //         case 3:
// //             console.log("Wednesday");
// //             break;
// //         case 4:
// //             console.log("Thursday");
// //             break;
// //         case 5:
// //             console.log("Friday");
// //             break;
// //         case 6:
// //             console.log("Saturday");
// //             break;
// //         case 7:
// //             console.log("Sunday");
// //             break;
// //         default:
// //             console.log("Invalid day");
// //     }

// // for (let i = 2; i <= 10; i += 2) {
// //     console.log(i);
// // }

// // console.log("Hello how are you sai ");
// // console.log("Hello how are you deep");
// // console.log("Hello how are you ram");
// // console.log("Hello how are you deepak");

// // function printgreeting(name){

// //     return`Hello how are you ${name}`;
// // }
// // console.log(printgreeting("sai"));
// // (printgreeting("deep"));
// // (printgreeting("ram"));
// // (printgreeting("deepak"));

// // function addNumbers(num1, num2) {
// //     let n1=Number(num1);
// //     let n2= Number(num2);
// //     return n1 + n2;
// // }
// // console.log(addNumbers(10, "20abc"));




// // let num=12;
// // console.log(isNaN(num));

// // let num1 = "123abc";
// // console.log(isNaN(num1));


// // function addNumbers(num1, num2) {
// //     let n1 = Number(num1);
// //     let n2 = Number(num2);

// //     if (isNaN(n1) || isNaN(n2)) {
// //         return ("Enter proper numbers");
// //     }
// //     return n1 + n2;
// // }
// // console.log(addNumbers(10, "20abc"));

// let user = "  Ganesh   ";
// // console.log(user.length);
// console.log(user.toUpperCase());
// console.log(user.toLowerCase());
// // console.log(user.charAt(a));
// console.log(user.indexOf('nesh'));



// let user= "saideep";
// console.log(user.includes('pa'));


// let username = "sai%depp%";
// console.log("ram%shyam%karan");


// username.split('$');

// let user= "Saideep"
// console.log(user.substring(2,5));
// console.log(user.slice(2,5));

// const arr = [10,30,40,20,30];
// console.log("original array: ", arr);

// const newArr = arr.splice(1,2,60)
// console.log("newArr",newArr);

// console.log("after slice: ", arr);


// const person = {
//     username: "dont stop daddyyyyy",
//     age: 23,
//     greet: function() {
//         return `aah ahh , ${this.username}`;
//     }
// };
// console.log(person.greet());

// function addNum(num1, num2) {
//     let result = num1 + num2;
//     return result;
// }

// console.log(addNum(5, 10));



// param => {
//     statement
// }

// (param1,paramN)=>{
//     statement
// } syntaxx

// function showArgs(){
//     console.log(arguments);
// }

// showArgs(10,20,30);


// const showArgs = (...args) => (args)
// console.log(showArgs(10,20,30));


// const arr =[1,2,3,4,10,20,5,50];
// const newArr =[];

// for (const element of arr) {
//     if (element > 4){
//         newArr.push(element);
//     }

// }
// console.log(newArr);

// const strArr = ["sai", "lion", "tiger", "dog", "wolf", "ram"];
// const result = strArr.filter(str => str.length > 3);
// console.log(result); 

// const arr = [1, 2, 3, 4, 5, 6];
// const newArr = arr.map(num => num * 10);
// console.log(newArr);

// const studentInfo ={
//     userName : "Sai",
//     age : 23,
//     isLoggedIn : true
// }
// console.log(typeof studentInfo);
// console.log(typeof {});

// const studentInfo = {
//     userName : "Sai",
//     age : 23,
//     isLoggedin:true
// }

console.log( Object.entreid(student));
