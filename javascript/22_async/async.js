let btn = document.querySelector("button")

console.log("hii");


setTimeout(()=>{
    console.log("hello");
},2000)


// for(let i=1; i<=100000; i++){
//     console.log("vanakam chennai");
// }
// console.log("bye");

let mypromise = new Promise((res,rej)=>{
    res("vanakam")
})

mypromise.then((e)=>{
    console.log(e);
})

console.log("bye");