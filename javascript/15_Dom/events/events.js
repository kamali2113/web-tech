let button=document.querySelectorAll("button")[0]
let input=document.querySelector("input")
// let head=document.getElementsByTagName("h1")[0]

// button.addEventListener("click",()=>{
//     // console.log("iam from click event");
//     // head.innerHTML="welcome"
//     if(head.innerHTML=="header"){
//         head.innerHTML="welcome"
//     }else{
//         head.innerHTML="header"
//     }
// })

// button.addEventListener("click",()=>{
//     if(input.type=="password"){
//         input.type="text"
//         button.innerHTML="hide"
//     }else{
//         input.type="password"
//         button.innerHTML="show"
//     }
// }) 



let button2=document.getElementsByTagName("button")[1]
let image=document.getElementsByTagName("img")[0]

button2.addEventListener("click",()=>{
    // image.style.display="inline-block"
    if(image.style.display=="none"){
        image.style.display="inline-block"
        button2.innerHTML="hide"
    }else{
        image.style.display="none"
        button2.innerHTML="show"
    }
})