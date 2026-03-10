// let dart = "you are can't see data";
// class student {
//     constructor(name,email) {
//         this.name = name;
//         this.email = email;
//     }

//     viewdata() {
//         console.log("data = ",dart)
//     }
// }

// class Admin extends student{
//     constructor(name,email){
//         super(name,email)
//     }

//     editData() {
//         dart = "some special data!"
//     }
// }

// let user1 = new student("yasin","shaikh@123!")
// let user2 =  new student("rehan","rehan@456%")

// let Admin1 = new Admin("kush","kush@789#")

// console.log(Admin1)
// console.log(user1)

// const sentences = 'how can manage it your college flow!';
// let word = "college";
// console.log(sentences.includes(word))
// // console.log(`the word "${word}" ${sentences.includes(word) ? 'is' : 'is not'} in the sentences`);

// let arr = "banana,apple,chikoo,";
// console.log(arr.split(","))
// console.log(arr.repeat(3).split())

// let num = "5";
// console.log(num.padEnd(3,"0"))

// function reserveString(str) {
//     return str.split('').reverse().join('');
// }

// console.log(reserveString("yasin shaikh"))

// function isPalindrome(str) {
//     let reversed =  str.split('').reverse().join('');
//     return str === reversed;
// }


// console.log(isPalindrome("yasin"))


// let max = [1,2,3,4,5,6,7,8,9,10];
// max.splice(5,max.length)
// console.log(max)


// let number = ["banana","grapes","licthi","apple","chikoo","strawberry"]
// console.log(number.sort((a,b) => a-b ))


// let secretNumber = Math.floor(Math.random()*10) + 1;
// let guess = 0;
// let trials = 0;

// while(guess !== secretNumber) {

//     guess = parseInt(prompt("enter a number between 1 to 10"));
//     trials++;

//     if(guess > secretNumber) {
//         alert("please,you are think some little less...!");
//     }

//     else if(guess < secretNumber) {
//         alert("please,you are guess little more...!");
//     }

//     else{
//         alert(`Congratulations, you are think a right number, and your ${trials} attempats you do it!`)
//     }
// }

// console.log(`Congratulations, you are think a right number is ${guess}, and your ${trials} attempats you do it!`)


// class RailwayForm{
//     constructor(givenName,address,trainNo){
//         console.log(`Construntor called.....${givenName},${address},${trainNo}`)
//         this.givenName =  givenName;
//         this.address =  address;
//         this.trainNo =  trainNo;
//     }

//     preview() {
//         alert(`${this.givenName} your are submitted railway form bcoz ${this.trainNo} your train alloacted on there ${this.address} `)
//     }

//     submit() {
//         alert(`${this.givenName} you are submitted your railway form and your train is ${this.trainNo}`)
//     }

//     cancel() {
//         alert(`${this.givenName} you are cancled the railway form and we will not alloacated train${this.trainNo}`)
//     }
// }

// let yasin  =  new RailwayForm("yasinShaikh","juhapura","123456")
// let afzal =  new  RailwayForm("afzalShaikh","patvasheri","456789")

// yasin.preview()
// afzal.cancel()


// class Animal {
//     constructor(color,name) {
//         this.color =  color;
//         this.name =  name;
//     }

//     run() {
//         console.log(`${this.name} is running in the jungle...!`)
//     }

//     shout() {
//         console.log(`${this.color} ${this.name} shouting in cave...!`)
//     }


// }

// class carnivals extends Animal {
//     constructor(color,name,eat) {
//         super(color,name);
//         this.eat = eat;
//     }

//     eat() {
//         console.log(`the animal is ${this.name} and they are eatting is ${this.eat}`)
//     }

//     preview() {
//         console.log(`the animal is ${this.color},body color is ${this.name} and they are eatting ${this.eat}`)
//     }
    
// }


// let complan =  new Animal("black","panther");
// let cage = new carnivals("black","black panther","eatting a beef..!")

// complan.shout("black ", "panther")
// cage.preview("black"," black panther","eatting a beef..!")


// class employee{

//     constructor(name,post){
//         console.log(`${name} is the constructor of there class and thier post is like a ${post}`)
//         this.name = name;
//         this.post = post;
//     }
//     login() {
//         console.log("the employee are login the website!")
//     }

//     logout() {
//         console.log("the employee are logout the website!")
//     }

//     requestleaves(leaves) {
//         console.log(`the employees has requested are ${leaves} leaves - auto upadate`)
//     }
// }

// class developer extends employee{
//     constructor(name,post) {
//         super(name,post);
//         console.log(`this employee name is ${name} and their are creating thing! and post is ${post}`);
//     }
//     requestCoffee(x) {
//         console.log(`Employees has requrested ${x} coffees!`)
//     }

//     requestleaves(leveves){
//       super.requestleaves(4)
//       console.log("One extra is granted!")
//     }
// }

// let e = new developer("yasin","developer")
// e.login()
// e.requestleaves()


// let p1 =  new Promise((resolve,reject)=>{
//    console.log("promise are pending!...")
//    setTimeout(()=>{
//       console.log("I am a promise I am fulfilled!...")
//       reject (new Error("I am an error can handle me!"))

//    },2000)
// })

// let p2 =  new Promise((resolve,reject)=>{
//    console.log("promise are pending!...")
//    setTimeout(()=>{
//       console.log("I am a promise I am fulfilled!...")
//       let success = true;
//       resolve(success)

//    },2000)
// })

// p1.then((value)=>{
//    console.log(value)
// },(error)=>{
//    console.log(error)
// })

// p2.then((value)=>{
//    console.log(value)
// },(error)=>{
//    console.log(error)
// })

// p1.catch((error)=>{
//    console.log("some error filled into p1")
// })



// function checkNumber(number) {
//    return new Promise((resolve, reject) => {
//        setTimeout(() => {
//            if (number % 2 === 0) {
//                resolve("यह एक सम संख्या (Even Number) है! ✅");
//            } else {
//                reject("यह एक विषम संख्या (Odd Number) है! ❌");
//            }
//        }, 1500);
//    });
// }

// let userNumber = prompt("कृपया कोई संख्या दर्ज करें:");

// checkNumber(parseInt(userNumber))
//    .then((message) => {
//        alert("सफलता: " + message);
//    })
//    .catch((error) => {
//        alert("त्रुटि: " + error);
//    });

// let p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log("resolve after 2 seconds that will be show!");
//     resolve(56);
//   }, 2000);
// });

// p1.then((value) => {
//   console.log(value);
//   let p2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise2!")
//     },2100)
//   })
//   return p2;
// }).then((value)=>{
//     console.log("We are done bro!")
//     return 2;
// }).then((value)=>{
//     console.log("We are pakka done boys ")
// })



let red =  new Promise((resolve,reject) => {
    console.log("promise are pending...!")
    setTimeout(() => {
        console.log("I am not fillfulled it!")
        reject(new Error("I am a error, can you handle me...!"))
    })
},2000)

let white = new Promise((resolve,reject) => {
    console.log("promise are pending...!")
    setTimeout(() => {
        console.log("I am fullfilled it!");
        let success =  true;
        resolve(success)
    },2500)
})


red.then((value) => {
    console.log(value)
}),(error) =>{
  console.log(error)
}

white.then((value) => {
    console.log(value)
}),(error) =>{
  console.log(error)
}

red.catch((Error) => {
    console.log( Error + "some error i can solve it!")
})





