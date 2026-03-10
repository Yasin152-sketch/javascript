///......IIFE.....////

let a = () => {
  return new Promise((reslove, reject) => {
    setTimeout(() => {
      reslove("yasin shaikh");
    },4000);
  });
}; 

(async () => {
  let b = await a();
  console.log(b);
  let c = await a();
  console.log(c);
  let d = await a();
  console.log(d);
})();


//.....Second Senirio.....///

( function (name)  {
    console.log(`hello what up's?,${name}`)
})("yasin shiakh");

( ()=>{
    console.log("aslk")
})() 



////....IIFE thirth senerio...///

let name = "John";

(function() {
  let name = "IIFE Name";
  console.log(name);  // Output: IIFE Name
})();

console.log(name);  // Output: John
