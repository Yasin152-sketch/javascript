// let key = prompt("Enter key you want to set");
// let value = prompt("Enter value you want to set");

// localStorage.setItem(key,value);
// console.log(`the value at ${key} is ${localStorage.getItem(key)}`)

// if(key == "red" || key == "green") {
//     localStorage.removeItem(key)
// }

// if(key == 0) {
//     localStorage.clear()
// }

// sessionStorage.setItem('name','farhan shaikh')

// window.onstorage = (e) =>{
//     alert("your local storage has been changed!")
//     console.log(e);
    
// }

// localStorage.setItem('name','farhan shaikh')
// सभी tasks को array में manage करेंगे


// window.onload = function () {
//     const name = localStorage.getItem('username'); // Use the same key as in SaveName
//     if (name) {
//         document.getElementById('greeting').textContent = "Welcome " + name + "!";
//     }
// };

// function SaveName() {
//     const name = document.getElementById('nameInput').value; // Use 'value' instead of 'ariaValueMax'
//     localStorage.setItem('username', name); // Ensure the key matches the one used in window.onload
//     document.getElementById('greeting').textContent = "Welcome " + name + "!";
// }


// let user = {
//     name : "yasin Shaikh",
//     age : 20,
// };

// let {name,age} = user;
// console.log(name);
// console.log(age);

// let user = {
//     name : "yasin Shaikh",
// }
// let {name,age = 20} = user;
// console.log(age)


function greet(name,age) {
    console.log(`Hello ${name} and your age is ${age}`)
};



greet("yasin",20)