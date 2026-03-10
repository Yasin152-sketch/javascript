 let user = {
    username :"yasin shiakh",
    price : 999,

    WelcomeMsg : function () {
        console.log(`${this.username} , welcome to my home!`)
        console.log(this)
    }
 }

user.WelcomeMsg()

user.username = "farhan shaikh";

user.WelcomeMsg()

console.log(this)



function user () {
    let username = "yasin shaikh"
    console.log(this.username)
}

user("farhan shaikh")


const person1 = {
    name: "Rahul",
    greet: function () {
      console.log(this.name);
    }
  };
  
  person1.greet(); // Output: Rahul


const person = {
    name: "Rahul",
    greet: () => {
      console.log(this.name);
    }
  };
  
  person.greet(); // Output: undefined
   