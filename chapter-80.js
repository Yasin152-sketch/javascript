// class student {
//     constructor(name,age) {
//         this.name =  name;
//         this.age =  age;
//         console.log(`${this.name} is ${this.age} years old`)
//     }
// }

// class course extends student {
//     constructor(name,age,duration) {
//         super(name,age)
//         this.duration =  duration;
//         console.log(`${this.name} is ${this.age} years old and the course duration is ${this.duration}`)
//     }
// }

// // let yasin  =  new student("yasin",18)
// let BCA =  new course("yasin",18,"3 years")

// class person {
//     constructor(name,age) {
//         this.name = name;
//         this.age = age;
//     }

//     displayInfo() {
//         console.log(`Name:${this.name} and Age : ${this.age}`);
//     }
// };

// class Admin extends person {
//     constructor(name,age,role) {
//         super(name,age)
//         this.role  =  role;
//    }
 
//     OnlySee() {
//         console.log(`this is ${this.name} and age is ${this.age} and role is ${this.role}`)
//     }
   
// }


// let farhan = new person("farhan",15);
// farhan.displayInfo()
// let yasin = new Admin ("yasin",18,"developer");
// yasin.OnlySee()



// class company {
//     constructor(manu,segment){
//         this.brand =  manu;
//         this.modal = segment;
//     }

//     ShowDetials() {
//          return `Brand :${this.brand} and modal is ${this.modal}`
//     }
// };


// const cars =  new company("toyota","fortuner")
// console.log(cars instanceof company)


// class car{
//     #engineStart() {
//         console.log("the engine is stared!")
//     }

//     drive() {
//         this.#engineStart()
//         console.log("would you drive a car?")
//     }
// }


// let cars1 = new car()
// cars1.drive()



function outer() {
  let outerVar = "I am outer";

  function inner() {
    console.log("what your name?");  // अंदर से बाहर का variable access किया
  }

  inner();
}

outer();  // Output: I am outer
