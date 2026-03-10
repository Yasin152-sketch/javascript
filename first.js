// const employee = {
//     calcTax() {
//         console.log("Tax is are either than low last year")
//     }
// };
 

// const yasinShaikh = {
//     salary : 50000,
//     calcTax () {
//         console.log("tax rate is 20%")
//     }
// }

// yasinShaikh.__proto__ = employee;


// class Totyotacar {
//     start() {
//         console.log("the car is start")
//     }
//      stop() {
//         console.log("the car is stop")
//      }
// }
// let fortuner = new Totyotacar();

// const x = (1,2,3,4)
// console.log("x = ",x)

// class  preson {
//     constructor ()  {
//         this.spcies = "homo scepeis"
//     }
//     eat () {
//         console.log("eating food");
//     }

//     sleep() {
//         console.log("doing sleep")
//     }
// }

// class worker extends preson {
//     constructor (branch) {
//         super()
//         this.branch = branch
//     }
//     work() {
//         console.log("slove problems,#q1")
//     }
// }

// let cush = new worker("computer sceince!");
// console.log(cush,cush.work())  

// class times {
//     constructor (cars) {
//         this.space = "the space are borad";
//         this.cars = cars;
//     }

//     eat() {
//         console.log("you are not eaten!")
//     }
// }

// class second extends times{
//     constructor(cars) {
//         super(cars)
//     }
//     work() {
//         super.eat()
//         console.log("your are busy in your time!")
//     }
// }

// let cast  = new second("audi");
// console.log(cast)


// let dart = "secert information";
// class user{
//     constructor(name,email) {
//       this.name = name;
//       this.email = email;
//     }

//     viewdata () {
//         console.log("data =",dart)
//     }
// }

// class Admin extends user{
//     constructor(name,email) {
//         super(name,email)
//     }
//     editdata() {
//         dart = "some special data!"
//     }
// }


// let student1 = new user("yasin","654963198@giami.con")
// let student2 = new user("rehan","21546@gamil.com") 

// let Admin1 = new Admin("rakesh","54512498@gmin.con")

// console.log(Admin1)
// console.log(student1)

// let n = prompt("etner your number");
// let sum = 0;
// let value;
// for(i=0;i<=n;i++) {
//     sum = sum + i;
//     if(i%2 === 0) 
//         {
//      value = "odd"
//     }
//     else{
//         value = "even";
//     }

//     console.log(`${i} are number ${value} and total ${sum}`);
// } 

// function sum(a,b) {
//     console.log(a+b);
// }

// function calculator(a,b,sumcallback) {
//     sumcallback(a,b);
// }

// calculator(12,54,sum) 

// function getdata(dataId,getnextId) {
//     return new Promise((reslove,reject) => {
//         setTimeout(()=>{
//             console.log("data",dataId);
//             reslove("your data is unscure not fetch in others")
//             if(getnextId){
//                 getdata();
//             }
//         },4000);
//     });
// };

// let result = getdata(123);
// console.log(result);

// const getpromise = () => {
//     return new Promise((resolve,rejected) => {
//         console.log("my name is yasin shaikh")
//         // resolve("your are success in life!")
//         rejected("error of some times delay in systems!")
//     })
// }

// let cars = getpromise();

// cars.catch((err) => {
//    setTimeout(()=> {
//     console.log("yasin shaikh",err)
//    },2000) 
// })

// console.log(cars)


// function call1() {
//     return new Promise ((reslove,reject)=> {
//         setTimeout(()=> {
//             console.log("data1")
//             reslove("success")
              
//         },3500);
//     });
// };

// function call2() {
//     return new Promise ((reslove,reject)=> {
//         setTimeout(()=> {
//             console.log("data2")
//             reslove("success")
              
//         },3500);
//     });
// };

// console.log("fetching data1........")
// call1().then((res) =>{
//     console.log("fetching data2....");
//     call2().then((res)=> {})
// } )

// function getdata(fact) {
//     return new Promise((resolve) => {
//         setTimeout(()=> {
//             console.log("fact",fact);
//             resolve("success");
//         },3000);
//     })
// }

//promise chain//
// getdata(10).then((res)=> {
//     console.log(res);
//    getdata(20).then((res)=> {
//     console.log(res)
//    })
// })

// getdata(1).then((res)=>{
//   console.log(res);
//   return getdata(2)
// }).then((res)=> {
//     console.log(res);
//     return getdata(3).then((res)=>{
//         console.log("complete our program!")
//     })
// })

// function api() {
//   return new Promise((reslove,reject)=>{
//     setTimeout(()=> {
//         console.log("wheather data!");
//         reslove("scucss");
//     },2000)
//   })
// }

// async function getWeatherdata() 
// {
//     await api();
//     await api();
// }

// let result = getWeatherdata();
// console.log(result);

// function getdata(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(()=> {
//             console.log("data = ",dataId);
//             resolve("your are success!")
//         },1500)
//     })
// }

// (async function() {
//     await getdata(12*45);
//     console.log("second data is pending.....")
//     await getdata(45/12);
// })();

// function seriesnum(i,sum,value) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//         console.log("i = ",i,sum,value);
//         },1000)
//     })
// }

// let n = prompt("enter your number");
// let sum = 0;
// let value;
// for(i = 0;i<=n;i++) {
//     sum = sum + i;
//     if(i%2 === 0) {
//         value = "odd"
//     }
//     else{
//         value = "even"
//     }

//     (async function() {
//         await seriesnum(i,sum,value)
//     })()    
// }

// const call = "https://cat-fact.herokuapp.com/facts";
// const infoparas = document.querySelector("#info")
// const btn = document.querySelector("#btn")

// const getdata = async () => {
//     console.log("getting data......");
//     let response = await fetch(call);
//     console.log(response);
//     let cell = await response.json();;
//     console.log(cell[0].text)
// }

// btn.addEventListener("click",getdata);


// let cars = getdata();
// console.log(cars)

// let object = {
//     name : "yasin",
//     age : 18,
//     standard : 12,
//     school: "the new age high school"
// }

// for(let a in object) {
//     console.log(object[a])
// }

// let stick = {
//     brand : "BMW",
//     modal : "fortuner",
//     year : 2021
// }
// stick.country = "india",

// let region = {
//     brand : "toyota",
//     car : "fourtuner",
//     year : 2024,
//     country : "india",
//     start : function() {
//         console.log("car was start!")
//     }
// }

// // console.log(Object.values(region()))
// region.start()

// let cars = {
//     name : "yasin",
//     greet : function() {
//        return "hey,my name is  "  + this.name  +  "!";
//     }
// }

// console.log(cars.greet())

// function sum(a,b) {
//     return a + b;
// }

// let result =  sum(5,15);
// console.log(result)

// function oneplusAge(x,y) {
//     return 1 + (x * y) / 2
// }

// let a = 1;
// let b = 2;
// let c = 3;
// console.log("onePlus average of a and b is",oneplusAge())

// const hello = () =>{
//     console.log("hello world!")
// }
// hello()

// function yasin() {
//     console.log("yasin shaikh!")
// }
//  yasin()

// let marks = {
//     yasin : 25,
//     uzair : 65,
//     salman : 45,
//     sufiyan : 85,
//     aman : 41,
// }

// let cn = 43;
// let  i = parseInt(prompt("enter your number!"))
// while(i!=cn) {
//     console.log("please enter a correct number!")
// }
// console.log("you have entered a correct number!")

// const sentenes = `the quick refers to how to get fox in cage!`;
// const word = 'fox';
// console.log(sentenes.includes(word));
// console.log(`the word "${word}" ${sentenes.includes(word) ? 'is' : 'is not'} in the sentences`);

// let text = "javascript";
// console.log(text.slice(0,4))
// console.log(text.replace("java","hello"))

// let str1 = "hello moto!";
// let str2 = "it's your mobile phone!";
// console.log(str1.concat(str2));
// console.log(str1.charAt(4))

// let text = "apple,banna,chikoo";
// console.log(text.split(","))
// console.log(text.indexOf("banna"))
// console.log(text.indexOf("you"))
// console.log(text.repeat(4))
// let cars = "audi";
// console.log(cars.repeat(3))

// let text = "yasinshaikh\n";
// console.log(text.length);
// console.log(text.toUpperCase())
// console.log(text.trim())
// console.log(text.slice(0,5))
// console.log(text.slice(5))
// console.log(text.replace("yasin","farhan"))

// let frutis = "apple,chikoo,apple,cherry,licthi";
// console.log(frutis.replaceAll("apple","banana"))

// console.log(text.concat("",frutis))
// console.log(text.charAt(5))
// console.log(frutis.split(","))
// console.log(frutis.includes("chikoo"))
// console.log(frutis.startsWith("chikoo"))
// console.log(frutis.indexOf(""))
// console.log(text.repeat(4))
// let num = "5";
// console.log(num.padStart(4,"0"))

// function reserseString(str) {
//     return str.split('').reverse().join('');
// }

// console.log(reserseString("yasin farhan"))


// function isPalindrome(str) {
//     let reversed = str.split('').reverse().join('');
//     return str === reversed
// }

// console.log(isPalindrome("madam"))
// console.log(isPalindrome|("yasin"))


// let marks = [89,78,41,52,12,36,null,"Not present student"];
// console.log(marks[0])
// console.log(marks[1])
// console.log(marks[2])
// console.log(marks[3])
// console.log(marks[4])
// console.log(marks[5])
// console.log(marks[6])
// console.log(marks[7])
// console.log(marks)
// marks[8] = 45
// console.log(marks.length)
// marks[0] = 95
// console.log(marks)
 
// let a = [1,2,3,4,5];
// console.log(a.join('_'))
// let b = a.toString()
// console.log(b,typeof b)
// console.log(a.join('_'))
// console.log(a.pop())
// // console.log(a)

// let cars = ["maurti","BMW","mercedes","audi"]
// cars.push("baleno","lambogini","ferari")
// console.log(cars)
// console.log(cars.pop())
// console.log(cars.shift())
// cars.unshift("gaid","bike","tampo")
// console.log(cars)
// let bike = ["CB shine","access","activa","splender"]
// console.log(cars.concat(bike))
// let numbers = [10,20,30,40,50,60,70];
// let sliced = numbers.slice(1,3);
// console.log(sliced)
// let colors = ["red","green","blue","yellow"];
// colors.splice(1,2);
// console.log(colors)
// let cool = [1,2,5,6];
// cool.splice(2,0,3,4);
// console.log(cool)
// let store = ["apple","banana","orange","cherry"];
// console.log(store)
// store.splice(1,2,"blackbarry","Grapes")
// console.log(store)
// let max = [1,2,3,4,5,6,7,8,9,1,0];
// max.splice(0,max.length)
// console.log(max)

// let numbers = [1,2,3,4,5,6,7,8,9,10];
// console.log(numbers.slice(0,3))
// let colors = ["red","blue","green","black"];
// console.log(colors.slice(2))
// let max = [54,85,78,1217,152,45];
// console.log(max)
// let min = max.slice();
// console.log(min)
// let text = "javaScript";
// let part = text.slice(0,4);
// // console.log(part)

// let text = ["apple","banana","cherry","blackberry"];
// let number = [1,2,3,4,5,6,7,8,9,10];
// text.splice(1,0,"yasin","farhan")
// console.log(text)
// console.log(text.indexOf("yasin"))
// console.log(text.reverse())
// let carbs = ["hello world","hey,yasin shaikh"];
// let words = carbs.join(" ");
// console.log(words)
// let frutis = ["yasin","farhan","shabbir","nasrin","amma"];
// console.log(frutis)
// frutis.sort();
// console.log(frutis)

// let number = [10,2,30,2,10,4,50,87,89,141,20];
// number.sort((a,b) => a-b);
// console.log(number)

// function chaseString(str) {
//     return str.split("").reverse().join("")
// }

// console.log(chaseString('yasin'))

// function isPalindrome(str) {
//     let reverserd = str.split('').reverse().join('');
//     return reverserd === str
// }

// console.log(isPalindrome('yasin'))

// let arr = [1,2,3,4,5,6,7,8,9,10];
// let a;
// do{
//     a = parseInt(prompt("enter your number!"));
//     arr.push(a)
// }while(a!=0) 

// console.log(arr)

// let num = [1,2,3,4,65,87,89,10];
// let arr = num.map((num)=>{
//     return num * num
// })
// // console.log(arr)

// let randomNum = (Math.random() * 10) + 1;
// console.log(randomNum)

// function getRandom(min,max) {
//     return Math.floor(Math.random()*(max-min+1)) + min;
// }

// console.log(getRandom(510,1000))

// let secretNumbers = Math.floor(Math.random()*10) + 1;
// let guess = 0;
// let trials = 0;
// while(guess !== secretNumbers) {
//     guess = parseInt(prompt("enter your number betweeen 1 to 10"));
//     trials++;


//     if(guess > secretNumbers) {
//         alert("please!,think a little bit less...")
//     }
//     else if(guess < secretNumbers) {
//         alert("please!,think a more than....")
//     }
//     else{
//         alert(`congrutulations!,you are guess a right number!.... and you have completed ${trials} attempts`)
//     }
// }

// class RailwayForm{
//     constructor(givenName,trainNo,address) {
//         console.log(`constructor called.... ${givenName} ${trainNo} ${address}`)
//         this.name = givenName;
//         this.trainNo = trainNo;
//         this.address = address;
//     }

//     preview(){
//         alert(`${this.name} your are submitted the Railway form bcoz ${this.trainNo} and this allocated there ${this.address}`)
//     }
    
//     submit() {
//         alert(`${this.name} your are submitted the Railway form bcoz ${this.trainNo}`)
//     }
//     cancel(){
//         alert(`${this.name} your are not submitted the Railway form bcoz ${this.trainNo}`)
//     }
// }


 
// let yasin =  new RailwayForm("yasin",1216849,"166,apnanager soc,juhapura 3800055")
// let farhan  = new RailwayForm("farhan",4150189,"205,apnanagar soc,juhapura 3800520")
// yasin.preview()
// farhan.preview()
// farhan.cancel() 

// class Animal{
//     constructor(name,color) {
//         this.creature = name;
//         this.tone = color;
//     }

//     run() {
//         console.log(`${this.name} is runing...!`)
//     }

//     shout() {
//         console.log(`${this.name} ${this.color} animal is shouting a loadly..!`)
//     }
// }

// class lion extends Animal {
//     constructor(name, color,eat) {
//         super(name, color);
//         this.eat = eat 
//     }

//     eat() {
//         console.log(`the ${this.name} is eating this food ${this.eat} `)
//     }

//     preveiw(){
//         console.log(`the animal name is ${this.name} and color is ${this.color} and they eatting a ${this.eat}`)
//     }
// }

// let complan = new Animal("zebra","white")
// let cage = new lion("tiger","indian tone","eat a anything..")

// cage.preveiw("tiger","indian tone","eat a anything..")
// complan.shout("zebra","white")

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
//         super(name);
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

// class Animal{

//     constructor(name) {
//         this.name = Animal.captalize(name)
//     }
  
//     walk(){
//         alert(`Animal ${this.name} is walking there forest!`)
//     }

//     static captalize(name){
//         return name.charAt(0).toUpperCase() + name.substr(1,name.length);
//     }
// }

// let tiger = new Animal("yasin");
// tiger.walk()

// class Animal{
//     constructor(name) {
//         this._name = name;
//     }

//     fly(){
//         alert("I am flying in the sky!")
//     }

//     get name() {
//         return this._name;
//     }

//     set name(newName){
//         this._name = newName;
//     }
// }

// let a  = new Animal("bruno");
// a.fly()
// console.log(a.name)
// a.name = "jack";
// console.log(a.name)

// // console.log(a instanceof Animal)

// class complex{
//     constructor(real,imagine){
//         this.real = real;
//         this.imagine = imagine;
//     }

//     add(num){
//         this.real = this.real + num.real;
//         this.imagine = this.imagine + num.imagine;
//     }
// }

// let a = new complex(2,4)
// let b = new complex(6,2)
// a.add(b)
// console.log(`${a.real} + ${a.imagine}`)

// class Human{
//     constructor(name,habit){
//         this.name = name;
//         this.habit = habit;
//     }

//     walk(){
//         console.log(`${this.name} Human is walking !`)
//     }
// }

// class students extends Human{
//     walk(){
//         console.log(`${this.name} students are walking on the floor!`)
//     }
// }

// let i = new students("yasin","reading")
// i.walk()

// console.log(i instanceof Human)

