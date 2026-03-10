//... this is called prototype chaining....//

let user = {
    name2 : "yasin",
    age : 23,
    city :"ahemadabad",
    religion : "islam",
    IsResult : () => {
        confirm ("you are fail in exam?")
    }
}


let student = {
    work : () =>{
        console.log("I am a studene!")
    },

    IsResult : () => {
        confirm ("Are pass is exam?")
    }
}

student.__proto__ = {
    name : "yasin"
}
user.__proto__ = student
user.IsResult()
console.log(user.name)


