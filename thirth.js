// document.getElementsByTagName("nav")[0].firstElementChild.style.color = "red"
// document.getElementsByTagName("nav")[0].firstElementChild.style.color = "green"
// document.getElementsByTagName("nav")[0].lastElementChild.style.color = "green"

// Array.from(document.getElementsByTagName("li")).forEach((element) =>{
//     element.style.background = "red"
// })

// let students = {
//     name : "yasin",
//     age : 18,
//     school : "the new age high sec school",
//     study : "BCA"
// }

// console.log(students)
// console.table(students)
// console.warn("hey,why are you drink soda?")
// console.error("your dont like them!")
// // console.info("hey,yasin shaikh are availiable there?")

// let n = parseInt(prompt("enter your number"))
// let sum = 0;
// for(let i = 0;i<=n;i++) {
//     sum = sum + i;
//     console.log(sum)
// }

// console.time("how much time take a for loop!")
// console.timeEnd("how much time take a for loop!")

// let x = prompt("enter your number!")
// Number.parseInt = x;
// let some = 0;
// let i = 0;
// while(i<=x){
//     some = some + i;
//     i++;
//     console.log(some)
// }

// console.time("how much time take a while loop")
// console.timeEnd("how much time take a while loop")

// const anynumber = Math.floor(Math.random() * 10) + 1;
// let guess = 0;
// let trials = 0;
// while(guess !== anynumber) {
//     guess = parseInt(prompt("etner your number!"))

//     if(guess < anynumber){
//         alert("you have choice a little less!")
//     }
//     else if(guess > anynumber) {
//         alert("you have guess a little more !")
//     }

//     else{
//         alert(`Congrtulations!,you have a guess correct number${trials}`)
//     }
// }

// console.log(document.body.firstChild)
// // a = document.body.firstChild;
// console.log(document.body.firstChild.parentNode)
// console.log(document.body.firstChild.parentElement)
// console.log(document.body.firstChild.firstChild.nextSibling)

// const changeBody = () =>{
//     document.body.firstElementChild.style.background = "red";
// }

// let b = document.body;
// console.log(`first child of b is : ${b.firstChild}`)
// console.log(`fisrt childElement of b is :${b.firstElementChild}`)

// const randomNum = Math.floor(Math.random() * 10) + 1;
// let guess = 0;
// let trials = 0;

// while(guess !== randomNum) {
//     guess = parseInt(prompt("enter your number!"))

//     if(guess < randomNum) {
//         confirm("you think a big number rather than!")
//     }

//     else if(guess > randomNum) {
//         confirm("your think a less ethier than !")
//     }

//     else{
//         confirm("Congratulatioins, you have choose a right number!")
//     }
// }

// let t = document.body.firstElementChild.firstElementChild.lastElementChild.firstElementChild
// console.log(t);
// console.log(t.RowsIndex);

// const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
// const appendAlert = (message, type) => {
//   const wrapper = document.createElement('div')
//   wrapper.innerHTML = [
//     `<div class="alert alert-${type} alert-dismissible" role="alert">`,
//     `   <div>${message}</div>`,
//     '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
//     '</div>'
//   ].join('')

//   alertPlaceholder.append(wrapper)
// }

// const alertTrigger = document.getElementById('liveAlertBtn')
// if (alertTrigger) {
//   alertTrigger.addEventListener('click', () => {
//     appendAlert('Nice, you triggered this alert message!', 'success')
//   })
// }

// console.log(document.getElementsByTagName("span")[1]);
// console.dir(document.getElementsByTagName("span")[1]);

// let x = document.getElementsByTagName('span')[0]
// console.log(x)
// console.log(document.body.firstChild.nodeName)
// console.log(document.body.firstElementChild.nodeName)

// function fetchData(callback){
//    setTimeout(()=>{
//       console.log("data loaded!")
//       callback()
//    },3000)
// }

// function processData() {
//    console.log("processing data!")
// }

// fetchData(processData)

// function loadScript(src,callback) {
//    let script = document.createElement("script");
//    script.src = src;
//    script.onload = function() {
//       console.log(`Loaded script with src ${src}`)
//       callback(src)
//    }
//    script.onerror = function() {
//       console.log(`Error loading script with src ${src}`)
//       callback(new Error("src got some error"))
//    }
//    document.body.appendChild(script);
// }

// function hello(error,src){
//    if(error) {
//       console.log(error)
//       return
//    }
//    alert("Hello world,what your your name" + src)
// }

// function goodbye() {
//    alert("googbye!")
// }

// loadScript("https://cdn.jsdelier85vr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",hello)

// एक function जो डेटा fetch करता है
// function fetchData(callback) {
//    setTimeout(() => {
//        console.log("Data fetched!");
//        // डेटा fetch करने के बाद callback function को call करें
//        callback();
//    }, 1000);
// }

// // दूसरा function जो data को process करता है
// function processData() {
//    console.log("Processing the data...");
// }

// // fetchData function को call करें और processData को callback के रूप में pass करें
// fetchData(processData);

// function जो addition करता है
// function add(a, b, callback) {
//    let sum = a + b;
//    callback(sum);  // जब addition हो जाए, callback function को call करें
// }

// // callback function जो result को print करता है
// function printResult(result) {
//    console.log("The result is: " + result);
// }

// // add function को call करें और printResult को callback के रूप में पास करें
// add(5, 3, printResult);

// function easer(a,b,callback) {
//    let multiply = a * b;
//    callback(multiply);
// }

// function printResult(result){
//    console.log("the grade is :" +  result)
// }

// easer(85,85,printResult)

// function fibonacciSeries(n){
//    let a = 0, b = 1,next;

//    for(let i = 0;i<n;i++) {
//       console.log(a);
//       next = a + b;
//       a = b;
//       b = next;
//    }
// }

// fibonacciSeries(20)

// let p = new Promise((resolve,reject)=>{

//    setTimeout(()=>{
//       let value;
//       let sum = 0;
//       let n = parseInt((prompt("enter your number")))
//       for(let i = 0;i<=n;i++) {
//          sum = sum + i;

//          if(n%2 === 0) {
//              value = "even";
//          }
//          else{
//             value = "odd"
//          }
//          console.log(`the given number is ${n} and value is ${value} and their total is ${sum}`);
//       }

//    },2000)
// })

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

// let d1 = new Promise((resolve,reject)=>{
//    console.log("data is fecthing...!")

//    setTimeout(()=>{
//       let success = true;
//       if(success) {
//          resolve("  your are success in your life!")
//       }

//       else{
//          reject("your fail in your life!")
//       }
//    },2000)
// })

// d1.then((message) =>{
//    alert("success" +  message)
// },(error)=>{
//    alert("error" +  error)
// })

// function fetchData() {
//    return new Promise((resolve,reject)=>{
//       setTimeout(() =>{
//          let success =  true;
//          if(success) {
//             resolve({name : "yasin", age : 25});
//          }

//          else{
//             reject("getting a data are not responding try a later!")
//          }
//       },2000)
//    })
// }

// fetchData().then((data)=>{
//    alert(`username : ${data.name}, age : ${data.age}`)
//    console.log(`username : ${data.name}, age : ${data.age}`)
// },(error) =>{
//    alert("error" + error)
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


// const loadScript = (src) =>{
//     return new Promise((resolve,reject)=>{
//         let script = document.createElement("script");
//         script.type = "text/javascript";
//         script.src = src
//         document.body.appendChild(script)
//         script.onload = () =>{
//             resolve("script has been loadeed sir!")
//         }

//         script.onerror = () =>{
//             reject(0)
//         }
//     })
// }

// let p1 = loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js")
// p1.then((value) =>{
//     console.log(value)
// }).catch((error) =>{
//     console.log("We are  sorry but we habit in eating!")
// }) 

// const f = () =>{

// try{
//     let a = 10;
//     console.log(program);
//     console.log("this task run successfully!")
//     return
// }

// catch(error) {
//     console.log("this is an error")
//     console.log(p)
// }
// finally{
//     console.log("this is finaaly black")
// }
// }
// f()
// console.log("yasin shaikh")


// let p1 = new Promise((resolve,reject) =>{
//     setTimeout(() =>{
//         reject("value 1")
//         // resolve("value 1");
//     },5000)
// })


// let p2 = new Promise((resolve,reject) =>{
//     setTimeout(() =>{
//         reject("value 2")
//         // resolve("value 2");
//     },2000)
// })


// let p3 = new Promise((resolve,reject) =>{
//     setTimeout(() =>{
//     reject("value 3")
//     },3000)
// })

// // p1.then((value)=>{
// //     console.log(value)
// // })


// // p2.then((value)=>{
// //     console.log(value)
// // })


// // p3.then((value)=>{
// //     console.log(value)
// // })

// let promise_all = Promise.race([p1,p2,p3])
// promise_all.then((value)=>{
//     console.log(value)
// })

// const f = () =>{
// try{
//     let a = 10;
//     console.log(Game)
//     console.log("this takjs ")
//     return
// }


// catch(error) {
//     console.log("this is an error")
//     console.log(b)
// }

// finally{
//     console.log("finnally i am a back!")
// }
 
// }
// console.log("yasin shaikh ")
// f()

// async function yasin(){

// let delhiweather = new promise ((reslove,reject) =>{
//     setTimeout(() =>{
//         reslove("45 deg")
//     },1000)
// })


// let jaipurweather = new promise ((reslove,reject) =>{
//     setTimeout(() =>{
//         reslove("54 deg")
//     },3000)
// })


//    let delhiw = await delhiweather;
//    let jaipurw = await jaipurweather;
//    return [delhiw,jaipurw]
// }


// console.log("welcome to weather control room!")
// let a =  yasin();
// console.log(a)

// function getData() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//            resolve("data loaded!") 
//         }, 2000);
//     })
// }



// async function showData() {
//     console.log("fethcing data....")

//     const result =  await getData();
//     console.log(result)


//     console.log("the data is successfully loaded....!")
// }

// showData()


// try{
//     let a = 10;
//     console.log(a);
//     console.log("this task is a" + a + b);
// }
// catch(error) {
//     console.log("this is an erorr")
//     console.log(error)
// }


// function getData(success) {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             if(success) {
//                resolve("data loaded!")
//             }

//             else{
//                 reject("data not loded!")
//             }
//         },2000)
//     })
// }

//  async function proccessData() {
//     console.log("processing data!");
//     try{
//         const result = await getData(true);
//     console.log(result)
//     }

//     catch(error) {
//         console.log("Error:" + error)
//     }
// }

// proccessData()


// let someData = () => {
//     return new  Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("data is loded!")
//         },2000)
//     })
// }


// someData().then((result1)=> {
//   console.log(result1 + "1st data is loaded!")
//    return someData(result1)
// })

// .then((reuslt2) => {
//     console.log(reuslt2 + "2nd data is loaded!")
//     return someData(reuslt2)
// })

// .then((reuslt3) => {
//     console.log(reuslt3 + "3rd data is loaded!")
// })

// .catch((error) => {
//     console.log("error : " +  error)
// })


// try{
//     let a = 10;
//     console.log(a+b)
// }
// catch(error) {
//     console.log("Error type :",error.name)
//     console.log("Error message : ",error.message)
//     console.log("Error stack :",error.stack)
//   }

