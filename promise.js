// let MyWishes = new Promise((resolve,reject) => {
//     let MyWork = false;



// const { json } = require("express");

//     if(MyWork) {
//         resolve("My whishes are completed!");
//     }

//     else{
//         reject("My whishes are not completed!")
//     }
// })

// MyWishes.then((message) => {
//     console.log(message);
// }).catch((error) => {
//     console.log(error)
// })

// function TeaMaker() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("Tea is making to you!")
//         },3000)
//     });
// };


// async function ReadyToSip() {
//     console.log("Tea is ready to sip!");
//     let message = await TeaMaker();
//     console.log(message);
// }
// ReadyToSip()

// let color = ["red","orange","Yellow","green"];
// let [first,...other] = color;
// console.log(first);
// console.log(other);

// function person (name) {
//     this.name = name;
// }

// person.prototype.sayHello = function() {
//     console.log( `hello,my name is${this.name}`);
// }

// let person1 = new person("yasin");
// person.sayHello()

// function Outerfuntion() {
//     let OuterValue = "What up?";
    
//     function innerfuntion() {
//         console.log(OuterValue);
//     }
    
//     return innerfuntion;
// }

// const myClouser = Outerfuntion();
// myClouser()


// function Counter() {
//     let count = 0;

//     return function () {
//         count++;
//         console.log(count)
//     }
// }

// const myCounter = Counter();
// myCounter()
// myCounter()
// myCounter()
// myCounter()

// function Animal(name) {
//     this.name = name;
// }

// // Prototype में एक method जोड़ रहे हैं
// Animal.prototype.speak = function() {
//     console.log(this.name + " बोल रहा है");
// };

// let dog = new Animal("Tommy");
// let cat = new Animal("Kitty");

// dog.speak();  // Tommy बोल रहा है
// cat.speak();  // Kitty बोल रहा है



// function test() {
//     let b = 10;
//     console.log(b);
// }

// test()
// console.log(b)

// let data = new Promise((reslove,reject) =>{
//     setTimeout(() => {
//         reject("Data is fetched it's done!")
//     },3000)
// })


// data.then((result)=> {
//     console.log(result)
// }).catch((error) => {
//     console.log("Error:",error.message)
// })



// let MyWishes = new Promise((reslove,reject) => {
//    let Mywork = false;
//   setTimeout(() => {
//      if(Mywork) {
//     reslove("Your work is success state!")
//    }
//    else{
//     reject("your work is fail state!")
//    }
//   },2000)
// })


// MyWishes.then((message) => {
//     console.log(message)
// }).catch((error) => {
//     console.log(error)
// })



// let Numbers =  new Promise((reslove,reject) => {
//     setTimeout(() => reject (1),2000);
// });

// Numbers.then((message) => {
//     console.log(message)
//     return message * 2;
// })
// .then((message) => {
//     console.log(message)
//     return message * 2;
// })
// .catch((error) => {
//   console.log(error)
// })


// function meraFunction(name, callback) {
//   console.log("Hello " + name);
//   callback();
// }

// function baadMeChalneWalaKaam() {
//   console.log("Main callback hoon, baad me chala.");
// }

// meraFunction("Rahul", baadMeChalneWalaKaam);


// function kaamKarneDo(callback) {
//   console.log("Kaam shuru hua...");
//   setTimeout(function () {
//     console.log("Kaam 2 second baad khatam hua");
//     callback(); // काम पूरा होने के बाद callback call हो रहा है
//   }, 2000);
// }

// function kaamKhatamKeBaad() {
//   console.log("Main callback hoon, kaam ke baad chala");
// }

// kaamKarneDo(kaamKhatamKeBaad);


// let count = 0;

// let interval = setInterval(() => {
//   count++;
//   console.log("Count:", count);

//   if (count === 5) {
//     clearInterval(interval); // 5 baar ke baad band kar diya
//     console.log("⛔ Interval band ho gaya");
//   }
// }, 1000);


// let count = 0;
// let n = prompt("Enter a number :");
// let set = setInterval(() => {
//   count++;
//   console.log("Count :",count)
//   if(n == count) {
//     clearInterval(set)
//     console.log("your work is terminated")
//   }
// },600)


// let Cars = new Set()
// Cars.add(10)
// Cars.add(20)
// Cars.add(30)

// console.log(Cars)

// console.log(Cars.has(10))
// Cars.delete(20)
// console.log(Cars)
// Cars.clear()
// console.log(Cars)


let newset = new Set([0,1,2,3,4]);
console.log(newset.size)


