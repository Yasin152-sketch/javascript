// //.....destructuring...///

// let arr = [1,2,3,4];
// let [A,b,c,d] = arr


// ///... second senerio of destructuring...///

// let cars = [1,2,3,4,5,6,7,8]
// let [a,,,,...rest] = cars

// console.log(a,rest)

// let arr = [3,5,10,20,30];
// let obj1 = {...arr}
// console.log(obj1)

// function sum(v1,v2,v3) {
//     return v1 + v2 + v3
// }


// console.log(sum(...arr))


// let obj2 = {
//     name : "yasin shaikh",
//     age : 18,
//     city : "ahemdabad",
// };

// console.log({...obj2,name : "farhan shaikh",age : 21})

// let arr = [8,9,10];

// function sum(a,b,c) {
//     return a * b * c;
// }

// console.log(sum(...arr))

// REST OPERATOR USE CASE BELOW IT //

// function sum(...numbers) {
//     let total = 0;
//     for(let num of numbers) {
//         total =  total + num
//     }

//     return total;
// }

// console.log(sum(3,5,6,10))



// let arr = [a,b,...rest] = [10,10,20,30,4,80];

// console.log(a,b,rest)    


// let person = {
//     name : "yasin",
//     age : 18,
//     city : "ahemdabad",
// };

// let {name,...otherInfo} = person;

// console.log(name,otherInfo)  

// function ShowDetials({name,age}) {
//     console.log("Name :",name);
//     console.log("age : ",age)
// }


// const student = {
//     name : "yasin",
//     age : 18,
// }

// ShowDetials(student)


// let student = new Map();
// student("name", "Amit");
// student("age", 20);

// for (let entry of student) {
//   console.log(entry); // हर entry एक array है: [key, value]
// }



