// let div=document.querySelector("div")

// let h1=document.createElement("h1")
// h1.innerText="iam from js h1"
// console.log(h1);

// let a=document.createElement("a")
// a.innerHTML='iam from js anchor'
// a.href="#"
// console.log(a);

// let input=document.createElement("input")
// input.placeholder="enter the name"
// console.log(input);

// // div.appendChild(h1)
// // div.appendChild(input)
// // div.appendChild(a)                //------support only one element

// // div.append(h1,input,a)           //-----support multielement

// div.prepend(input,a,h1)            //----which gives 1st that will be display 1st



// let div=document.querySelector("div")

// let a=10;
//     a+=5;
//     console.log(a);

// div.innerHTML +="<h1> header tag </h1> <input type'password'> "

let sec=document.querySelector("section")

let header=document.createElement("h1")
header.innerText="iam from h1"
console.log(header);
let para=document.createElement("p")
para.innerText="iam from para"
console.log(para);
let button=document.createElement("button")
button.innerText="start"
console.log(button);

sec.append(header,para,button)



let footer=document.querySelector("footer")

footer.innerHTML=`<h1>header</h1> <p>paragrah</p> <button>click</button>`          //it is one way
// let head=document.createElement("h1")                                           // this is another way
// head.innerHTML="header" 
// console.log(head);
// let p=document.createElement("p")
// p.innerHTML="paragragh"
// console.log(p);
// let btn=document.createElement("button")
// btn.innerHTML="click"
// console.log(btn);

// sec.append(head,p,btn)