// setTimeout(()=>{                             // output delay 5 sec
//     console.log("hello from js");
// },5000)
//***************************************** */
// setInterval(()=>{                            //output will be print 2 sec onces
//     console.log("iam from interval");
// },2000)
//*********************************** */
// let count=0
// let abc=setInterval(()=>{
//     count++
//     console.log(count);

//     if(count==5){
//         clearInterval(abc)                   // stop the interval
//     }
// },2000)
//******************************************* */
// let myHead1=document.querySelectorAll("h1")[0]

// console.log(myHead1);
// console.log(myHead1.innerText);
// console.log(myHead1.textContent);
// console.log(myHead1.innerHTML);
//******************************************** */
// let myDiv=document.querySelectorAll("div")[0]
// console.log(myDiv);
// console.log(myDiv.innerHTML);      //element,text,space
// console.log(myDiv.textContent);     //text,space
// console.log(myDiv.innerText);       //only text
//************************************************** */
// let myHead1=document.querySelectorAll("h1")[0]
// myHead1.innerHTML="thala dhoni"
// let myHead2=document.querySelectorAll("h1")[1]
// myHead2.innerHTML="virat"

myTitle=document.querySelector("title")
console.log(myTitle);
// myTitle.innerHTML="thala"

setInterval(()=>{
    if(myTitle.innerHTML=="Document"){
        myTitle.innerHTML="dhoni"
    }else{
        myTitle.innerHTML="thala"
    }
},1000)