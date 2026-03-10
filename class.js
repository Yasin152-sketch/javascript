// function checkoddeven(number){
//     if(number%2 === 0) {
//         console.log(`this number are ${number} is even`)
//     }
//     else{
//         console.log(`this number are ${number} is odd`)
//     }
// }

// let n =prompt("enter your number!");
// for(let i = 0;i<=n;i++) {
//     setTimeout(()=>{
//         checkoddeven(i)
//     },i*500)
// }

// let compare = (a,b)=>{
//     return a - b;
// }

// let num = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,154,458,785]
// console.log(num)
// console.log(num.sort(compare))

// let compare = (a,b)=>{
//   return a - b;
// }
// let arr = [1,2,3,4,5,6,7,8,9,10,20,25,75,88,9,4,8489,45,10];
// console.log(arr)
// let newArrya = arr.splice(0,4,1024,1024,1024,2024);
// console.log(arr)
// console.log(arr.sort(compare))/

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let sum = 1;
// for (let i = 1; i <= arr.length; i++) {
//   sum = sum * i;
//   console.log(sum);
// }

let arr= [12,3,45,748,10];
let a = arr.map((value,a,b)=>{
    console.log(value)
    return value + 1;
})
console.log(a)


