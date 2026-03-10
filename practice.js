// let students = [
//   {
//     name: "Amit",
//     marks: {
//       maths: 80,
//       english: 75
//     }
//   },
//   {
//     name: "Rina",
//     marks: {
//       maths: 90,
//       english: 85
//     }
//   }
// ];







// let employees = [
//   {
//     name: "Ravi",
//     salary: {
//       Jan: 20000,
//       Feb: 22000,
//       Mar: 25000
//     }
//   },
//   {
//     name: "Neha",
//     salary: {
//       Jan: 30000,
//       Feb: 31000,
//       Mar: 32000
//     }
//   }
// ];


// employees.forEach((e) => {
//     console.log(e.name + ":")

//     for(let salary in e.salary){
//         console.log(`${salary} : ${e.salary[salary]}`)
//     }

//     console.log("--------")
// })


// let mypromise = new Promise((resolve,reject) =>  {
//     let success = true;

//     setTimeout(() => {
//         if(success) {
//         resolve("your promise is reslove!")
//     }
//     else{
//         reject("your promise is reject!")
//     }
//     },2000)
// })


// mypromise.then((msg) => {
//     console.log(msg)
// }).catch((error) => {
//     console.log(error)
// })

// async function updatePromise() {
//     console.log("your data is pending!")
//     try{
//         let result = await mypromise;
//         console.log(result)
//     }
//     catch(error) {
//         console.log(error)
//     }
// }

// updatePromise()


// const btn = document.querySelector("#getFactbtn")
// const factPara = document.querySelector("#fact")

// async function fetchFact() {
//     try{
//         factPara.innerText = "...Loading";
//         const res = await fetch('https://api.chucknorris.io/jokes/random');
//         if(!res.ok) {
//             throw new Error("Fectc failed!")
//         }

//         const data = await res.json()
//         factPara.innerText = data.value

//     }

//     catch(err) {
//         factPara.innerText = "Error fetching fact!";
//         console.error(err)
//     }
// }

// btn.addEventListener('click',fetchFact)

// const btn = document.getElementById('getFactBtn');
// const factPara = document.getElementById('fact');

// async function fetchFact() {
//   try {
//     factPara.innerText = 'Loading...'; 
//     const res = await fetch('https://api.chucknorris.io/jokes/random');
//     if (!res){ 
//         throw new Error('Fetch failed')}
//     const data = await res.json();
//     factPara.innerText = data.value; 
//   } catch (err) {
//     factPara.innerText = 'Error fetching fact! 🙁';
//     console.error(err);
//   }
// }

// btn.addEventListener('click', fetchFact);



// const categorySelect = document.getElementById('category');
// const btn = document.getElementById('getJokeBtn');
// const jokePara = document.getElementById('joke');
// const loader = document.getElementById('loader');

// // 🔁 Show Loader
// function showLoader() {
//   loader.style.display = 'inline-block';
//   // jokePara.innerText = '';
// }

// // ✅ Hide Loader
// function hideLoader() {
//   loader.style.display = 'none';
// }

// // 🧠 Fetch Categories from API
// async function fetchCategories() {
//   try {
//     const res = await fetch('https://api.chucknorris.io/jokes/categories');
//     const categories = await res.json();
//     categories.forEach(cat => {
//       const option = document.createElement('option');
//       option.value = cat;
//       option.innerText = cat;
//       categorySelect.appendChild(option);
//     });
//   } catch (err) {
//     console.error('Failed to fetch categories', err);
//   }
// }

// // 😂 Fetch Joke
// async function fetchJoke() {
//   showLoader();
//   try {
//     const category = categorySelect.value;
//     let url = 'https://api.chucknorris.io/jokes/random';
//     if (category) {
//       url += `?category=${category}`;
//     }

//     const res = await fetch(url);
//     const data = await res.json();
//     jokePara.innerText = data.value;
//   } catch (err) {
//     jokePara.innerText = '⚠️ Joke fetch failed!';
//   } finally {
//     hideLoader();
//   }
// }

// btn.addEventListener('click', fetchJoke);

// // App Init
// fetchCategories();


