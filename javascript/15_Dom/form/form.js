// let email=document.querySelectorAll("input")[0]
// let password=document.querySelectorAll("input")[1]
// let button=document.querySelector("button")

// email.addEventListener("input",(event)=>{
//     console.log(event.target);
// })

// password.addEventListener("input",(event)=>{
//     console.log(event.target);                           // target which is the represent current element
// })




// let allinput=document.querySelectorAll("input")

// allinput.forEach((ele)=>{
//     console.log(ele);
// })

// allinput.forEach((ele)=>{
//     ele.addEventListener("input",()=>{
//         console.log(ele);
//     })
// })

// allinput.forEach((ele)=>{
//     ele.addEventListener("input",(event)=>{
//         console.log(event.target.value);
//     })
// })

// let myform=document.querySelector("form")
// myform.addEventListener("submit",(event)=>{
//     event.preventDefault()
//     console.log(event);
// })



let mysec=document.querySelector("section")
let mydiv=document.querySelector("div")
let mybutton=document.querySelector("button")

// mysec.addEventListener("click",()=>{
//     console.log("iam from section");
// },true)                                                   // false-----also default (button > div > section)
//                                                           // true-------give 1st parent to child
// mydiv.addEventListener("click",()=>{
//     console.log("iam from div");
// },true)

// mybutton.addEventListener("click",()=>{
//     console.log("iam from button");
// },true)

mysec.addEventListener("click",(e)=>{
    console.log("iam from section");
})                                                   
                                                          
mydiv.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("iam from div");
})

mybutton.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("iam from button");
})