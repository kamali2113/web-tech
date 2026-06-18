let myform=document.querySelector("form")
let myuser = document.querySelectorAll("input")[0]
let mypassword = document.querySelectorAll("input")[1]

myform.addEventListener("submit",()=>{
    console.log("iam from ");
    console.log(myuser.value);
    console.log(mypassword.value);
})

// myform.addEventListener("reset",()=>{
//     console.log("iam from reset");
// })

// myuser.addEventListener("keydown",()=>{
//     console.log(myuser.value);
// })

// myuser.addEventListener("keyup",()=>{
//     console.log(myuser.value);
// })

// myuser.addEventListener("input",()=>{
//     console.log(myuser.value);
// })

// myuser.addEventListener("change",()=>{
//     console.log(myuser.value);
// })

//------------------------------window event-------------------------------------

// window.addEventListener("load",()=>{
//     console.log("iam load event");
// })

// window.addEventListener("unload",()=>{                          //invisible
//     console.log("iam from unload");
// })

window.addEventListener("resize",()=>{
    console.log("iam from resize");
    console.log(window.innerWidth,window.innerHeight);
})

window.addEventListener("scroll",()=>{
    console.log("scrolling will be execute");
})

window.addEventListener("beforeunload",()=>{                      //same as unload
    console.log("beforeunload");
})