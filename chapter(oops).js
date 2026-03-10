// //Encapsulation///

// class person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   displayInfo() {
//     console.log(`Name:${this.name} and Age: ${this.age}`);
//   }
// }

// let yasin = new person("yasin", 18);
// yasin.displayInfo();

// //polymorphism//

// class Animal {
//   eat() {
//     console.log("the animal is eating...!");
//   }
// }

// class lion extends Animal {
//   eat() {
//     console.log("the lion is beef eating...!");
//   }
// }

// class cat extends Animal {
//   eat() {
//     console.log("the cat is fish eating...!");
//   }
// }

// let creature = [new lion(), new cat()];
// creature.forEach((creatures) => {
//   creatures.eat();
// });

// // Inheritance//

// class vehicle {
//   run() {
//     console.log("the vehicle is running...!");
//   }
// }

// class bike extends vehicle {
//   race() {
//     console.log("the bike is racing...!");
//   }
// }

// const yamaha = new bike();
// yamaha.run();
// yamaha.race();

// //abtraction//

// class Car {
//   #engineStart() {
//     // प्राइवेट method (ES2022)
//     console.log("the engine has started...!");
//   }

//   drive() {
//     this.#engineStart();
//     console.log("the car is running state...!");
//   }
// }

// const car1 = new Car();
// car1.drive(); // इंजन स्टार्ट हो गया \n गाड़ी चल रही है
// // car1.#engineStart(); // ❌ Error: प्राइवेट method है

//  class person{
//     constructor(name,age) {
//         this.name =  name;
//         this.age = age
//     }

//     eat() {
//         console.log(`${this.name} is eating a food`)
//     }
//  }

//  const user1 = new person("yasin",25)
//  user1.eat()

// class person {
//     constructor(name,age) {
//         this.name = name;
//         this.age =  age;
//     }

//     eat() {
//         console.log(`${this.name} is getting hungry! `)
//     }
// }

// class develpor extends person{
//     constructor(name,age,work){
//         super(name,age);
//         this.work =  work
//     }

//     do() {
//         console.log(`${this.name} is ${this.work} on here!`)
//     }
// }

// const user1 = new develpor("yasin","ai/ml Enginner","kaam")
// user1.do()

// class Animal {
//   sound() {
//     console.log("they are some doing!");
//   }
// }

// class dog extends Animal{
//     sound(){
//         console.log("bhav,bhav")
//     }
// }

// class cat extends Animal {
//     sound() {
//         console.log("meaw,meaw")
//     }
// }

// let creature = [new dog(),new cat()]

// for(let name of creature) {
//   name.sound()
// }

// class machine{
//   start() {
//     this.#internalprocess();
//     console.log("your machine is working!")
//   }

//   #internalprocess() {
//     console.log("stystem check on gone!")
//   }
// }

// const m = new machine()
// m.#internalprocess()

// class BankAccount {
//   #balance = 0; // 🔒 प्राइवेट property

//   deposit(amount) {
//     if (amount > 0) {
//       this.#balance += amount;
//       console.log(`₹${amount} जमा किए गए`);
//     }
//   }

//   getBalance() {
//     console.log(`बैलेंस है: ₹${this.#balance}`);
//   }
// }

// const acc = new BankAccount();
// acc.deposit(1000);      // ₹1000 जमा किए गए
// acc.getBalance();       // बैलेंस है: ₹1000
// // acc.#balance = 50000; ❌ Error: Private property को बाहर से access नहीं कर सकते

// 🔒 Base class: User
// class User {
//   #role; // private property (Abstraction)

//   constructor(name) {
//     this.name = name;
//     this.#role = "user";
//   }

//   getRole() {
//     return this.#role;
//   }

//   getDetails() {
//     return `User: name=${this.name}, role=${this.getRole()}`;
//   }
// }

// // 👑 Admin class: inherits from User
// class Admin extends User {
//   constructor(name, permissions) {
//     super(name); // Inheritance - calling parent constructor
//     this.permissions = permissions;
//   }

//   // Polymorphism - same method name, but different behavior
//   getDetails() {
//     return `Admin: name=${this.name}, role=admin, permissions=${this.permissions}`;
//   }
// }

// // 🛡 SuperAdmin class: inherits from Admin
// class SuperAdmin extends Admin {
//   constructor(name) {
//     super(name, ["all"]); // pass to Admin class
//   }

//   getDetails() {
//     return `SuperAdmin: name=${this.name}, role=superadmin, permissions=${this.permissions}`;
//   }
// }

// // ✅ Create objects
// const user1 = new User("Ravi");
// const admin1 = new Admin("Neha", ["create", "delete"]);
// const superadmin1 = new SuperAdmin("Rahul");

// // ✅ Output
// console.log(user1.getDetails());
// console.log(admin1.getDetails());
// console.log(superadmin1.getDetails());

// class user{
//   #role;
//   constructor(name){
//     this.name = name;
//     this.#role = "worker";
//   }

//   getDo() {
//     return ` what is your? , ${this.name} `
//   }

//   getDetails() {
//     return `He is${this.name} doing sweep${this.#role}`
//   }
// }

// class Admin extends user{
//   constructor(name,permissons){
//     super(name);
//     this.permissons = permissons;
//   }

//   getDo(){
//     return ` what is your? , ${this.name} `;
//   }

//   getDetails(){
//     return `He is${this.name} doing got permissons ${this.permissons}`;
//   }

// }

// const person = new user("yasin")
// const Monitor = new Admin("farhan","survillance")

// console.log(person.getDetails())
// console.log(Monitor.getDetails())

// let checkpromise = new Promise((resolve, reject) => {
//   let n = Number(prompt("enter your number : "));
//   setTimeout(() => {
//     if (n % 2 == 0) {
//       resolve("your number is resolve!,good mornings");
//     } else {
//       reject("your number is reject!");
//     }
//   }, 2000);
// });

// checkpromise
//   .then((msg) => {
//     console.log(msg);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function Updatepromise() {
//   console.log("otherwise work do,until get not promise");
//   const data = await checkpromise
//   console.log(data)
//   console.log("your program is terminated!")
// }

// Updatepromise()

// for(i = 0;i<=10;i++) {
//   setInterval(() => {
//     console.log(i)
//   },2000)
// }

// setInterval(() => {
//   for(i = 0;i<=10;i++){
//     console.log(i)
//   }
// },2000)

// for(let i = 0; i <= 10; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, i * 1000);
// }

// let n = prompt(Number("Enter your number : "))
// for(let i = 0; i<=n;i++) {
//   setTimeout(() => {
//     console.log(i)
//     docs(i)
//   }, i * 1000);
// }

// function docs(i){
//    console.log("yasin")
// }

// let students = {
//   name : "yasin",
//   age : 18,
//   shl : "the new age"
// }

// localStorage.setItem("candidates",JSON.stringify(students))

// let data = localStorage.key(1)
// console.log(data)

// let count = localStorage.getItem('counter');

//       if (count === null) {
//         count = 0;
//       } else {
//         count = parseInt(count);
//       }

//       count++; // 1 से बढ़ाओ
//       localStorage.setItem('counter', count); // save करो
//       document.getElementById('countDisplay').innerText = 'Visits: ' + count;

// let count = localStorage.getItem('counter')

// if(count === null) {
//     count = 0;
// }
// else{
//     count = parseInt(count)
// }

// count++;
// document.querySelector("#countDisplay").innerText = 'click here! : ' + count;
// localStorage.setItem('counter',count);

// function cars() {
//   let name = "my name is yasin";

//   return function() {
//     console.log(name)
//   }
// }

// let p1 = cars()
// p1()

// function changeColor() {
//   document.getElementById("box").style.backgroundColor = "skyblue";
// }

// let link = document.getElementById("myLink");
// link.setAttribute("href", "https://youtube.com"); // सेट किया
// let value = link.getAttribute("href"); // पढ़ा
// value.removeAttribute("href");

// let item = document.getElementById("item1")
// document.getElementById("myList").removeChild(item)

// let newP = document.createElement("P")
// newP.textContent = "updated here!"

// let oldp = document.getElementById("old")
// document.body.replaceChild(newP,oldp)

// let input = document.getElementById("myInput");

// input.addEventListener("focus", function () {
//   input.style.backgroundColor = "yellow";
// });

 let box = document.getElementById("box");

  // Listener for custom event
  box.addEventListener("helloEvent", function (e) {
    alert("Hello, " + e.detail.name);
  });

  // Custom event create & dispatch
  let customEvent = new CustomEvent("helloEvent", {
    detail: { name: "Yasin" }
  });

  box.dispatchEvent(customEvent);
