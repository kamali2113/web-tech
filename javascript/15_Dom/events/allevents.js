let myinput=document.querySelector("input")
let mypara=document.querySelector("p")
let button=document.querySelector("button")
let header=document.querySelector("h1")

console.log(myinput,mypara,button);

// button.addEventListener("click",()=>{                     //add eventlinstener
//     console.log("msg from addeventlistener");
// })

// button.onclick=()=>{
//     console.log("iam from element property");             //element property
// }

// function abc(){
//     console.log("iam from js");                              //html attribute
// }


mypara.addEventListener("click",()=>{       //-------------------------------//no answer
    console.log("Lorem ipsum dolor sit amet.");
});

mypara.onclick=()=>{
    console.log("paragraph");
}                                     //----------------------------------//

//-----------------------------------------------------------------
//keyboard element
//--------------------------------------------------------------------
// myinput.addEventListener("keydown",()=>{              //press how many tymin keyboard same tym ans execute
//     console.log("hello");
// })

// myinput.addEventListener("keyup",()=>{
//     console.log("hello");                                // release tym the ans execute
// })

// myinput.addEventListener("keypress",()=>{
//     console.log("hello");                                //similar to keydown
// })

//--------------------------------------------------------------------
// mouse element
//--------------------------------------------------------------------

// button.addEventListener("click",()=>{
//     console.log('iam from click');
// })

// button.addEventListener("dblclick",()=>{
//     console.log("iam from double click");
// })

// button.addEventListener("mouseover",()=>{
//     console.log("iam from mouseover");                  //not need to click just arrow in button ans will be 
// })

// button.addEventListener("mouseout",()=>{
//     console.log("iam from mouseout");                   
// })

// header.addEventListener("over",()=>{
//     console.log("iam from over");
// })