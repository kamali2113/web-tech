// let input=document.getElementsByTagName("input")[0]
// console.log(input);
// console.log(input.type);
// console.log(input.placeholder);
// console.log(input.id);
// console.log(input.class);      //--------class is used for creating object


// let img=document.getElementsByTagName("img")[0]
// console.log(img);
// console.log(img.src);
// console.log(img.alt);

// let myImg=document.querySelectorAll("img")[0]
// console.log(myImg);
// console.log(myImg.src);
// console.log(myImg.alt);


// input.type="password"
// input.placeholder="enter the password"


// let myImg=document.querySelectorAll("img")[0]
// // myImg.src="./images/jerry.jpg"
// let storage=["./images/briyani.jpg","./images/black mirror.png","./images/download.jpg","./images/jerry.jpg","./images/task.jpg"]
// let index=0
// setInterval(()=>{
//     index++;
//     if(index==storage.length){
//         index=0
//     }
//     myImg.src=storage[index]
// },3000)


// let products=[
//     {
//         name:"jerry",
//         path:"./images/jerry.jpg"
//     },
//     {
//         name:"tom",
//         path:"./images/download.jpg"
//     },
//     {
//         name:"utube",
//         path:"./images/u tube.png"
//     },
//     {
//         name:"task",
//         path:"./images/task.jpg"
//     },
// ]
// let myhead = document.querySelectorAll("h1")[0]
// let myImg=document.querySelectorAll("img")[0]
// let i=0
// setInterval(()=>{
//     i++
//     if(i==products.length){
//         i=0
//     }
//     myImg.src=products[i].path
//     myhead.innerHTML=products[i].name
// },3000)


let button=document.getElementsByTagName("button")[0]
let myImg=document.querySelectorAll("img")[0]
let products=[
    {
        name:"jerry",
        path:"./images/jerry.jpg"
    },
    {
        name:"tom",
        path:"./images/download.jpg"
    },
    {
        name:"utube",
        path:"./images/u tube.png"
    },
    {
        name:"task",
        path:"./images/task.jpg"
    },
]
let index=0
button.addEventListener("click",()=>{
    index++
    if(index==products.length){
        index=0
    }
    myImg.src=products[index].path
})

setInterval(()=>{
    index++
    if(index==products.length){
        index=0
    }
    myImg.src=products[index].path
},2000)