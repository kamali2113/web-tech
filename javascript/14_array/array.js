// let str="i am string"
// // console.log(str.split(""));   //each character
// console.log(str.split(" "));

// //**********************************************************/

// let str2="i am from chennai"
// // console.log(str2.replace("a","z")); //---------replace only 1st 'a' into 'z'
// console.log(str2.replaceAll("a","z")); //---------replaceAll change all the 'a' 

//*********************************************************/

// let arr=[1,2,3,4,5]
// let arr2=new Array(1,2,3,4,5)
// console.log(arr2,arr2);

// //static
// let arr3=Array.from("string")
// console.log(arr3);

//************************************************************************************************************* */
//non-static
//methods will madify original array

// let ipl=["csk","mi","kkr","rr","gt","kx1","lsg","srh","dc","rcb"]
// ipl.pop() //------------------remove one name in last 
// console.log(ipl.pop()); //------------------remove last  and print the removed value
// console.log(ipl);

// ipl.push("kochi") //------------add element in last
// console.log(ipl);

// ipl.shift()             //------------remove 1st element
// console.log(ipl.shift()); //---------------remove 1st element and also print that element
// console.log(ipl);

// ipl.unshift("giants")  //--------add element in 1st
// console.log(ipl);

// ipl.splice(2,1)     // -----------------from the 2nd index one element will be removed
// console.log(ipl);
// ipl.splice(2,4)      //---------------from 2nd index 4 element will be removed
// console.log(ipl);

// ipl.splice(2,1,"titans")  // we can add , remove anything in this method
// console.log(ipl);

// let ipl=["csk","mi","kkr","rr","gt","kx1","lsg","srh","dc","rcb"]

// ipl.reverse()
// console.log(ipl);

// ipl.sort() //------------------ascending ordr(a to z)
// console.log(ipl);
//************************************************************************************************************ */

// let str="i am string"
// console.log(str.split("").reverse().join(""));  //reverse the string  (str to arr = split, arr to str = join)

//************************************************************************************************************************ */


// let ipl=["csk","mi","kkr","rr","gt","kx1","lsg","srh","dc","rcb"]

//iteration methods or higher order methods

// ipl.forEach(function(ele,i,arr){
//     console.log(ele,i,arr);
// })
//*********************************** */
// console.log("filter");
// ipl.filter((ele,i) => {
//     console.log(ele,i);
// })

// console.log("foreach");
// ipl.forEach((ele,i) => {
//     console.log(ele,i);
// })

// console.log("map");
// ipl.map((ele,i) => {
//     console.log(ele,i);
// })

// console.log("find");
// ipl.find((ele,i) => {
//     console.log(ele,i);
// })

// console.log("findindex");
// ipl.findIndex((ele,i) => {
//     console.log(ele,i);
// })
//************************************ */

// let resultForEach=ipl.forEach((e,ipl,arr)=>{          //--------whatever you give result will be undefined
//     console.log(e);
//     return 500
// })
// console.log(resultForEach);

// let resultmap=ipl.map((e)=>{
//     console.log(e);
//     return 500
// })
// console.log(resultmap);

// let resultMap=ipl.map((e)=>{                            //-----------return la athu pothurumo athu return agum
//     return e.toUpperCase()
// })
// console.log(resultMap);
// console.log(ipl);

// let resultFilter=ipl.filter((e)=>{                 //----------------we can't modify
//     return e.toUpperCase()
// })
// console.log(resultFilter);

// let resultFilter=ipl.filter((e)=>{                     //-----------filter based on the condition(all the satified element)
//     if(e.includes("k")){
//         return e.toUpperCase()
//     }                
// })
// console.log(resultFilter);

// let resultFind=ipl.find((e)=>{                 //--------we get 1st satisfied element 
//     return e.toUpperCase()
// })
// console.log(resultFind);

//******************************************************************************************************************** */

// *******************************************05/02/2026******************************************************************

// let num = [1,2,3,4,5]
// let resultSome = num.some((e) =>{              //return boolean value (any one of the value is true it returns true)
//     if(e%2==0){
//         return e
//     }
// })
// console.log(resultSome);

// let resultEvery = num.every((e) =>{                // return boolean (every value is true then only it return true otherwise false)
//     if(e%2==0){
//         return e
//     }
// })
// console.log(resultEvery);

// let num2 = [5,10,15,20,25]
// let resultReduce = num2.reduce((a, e, ipl, arr)=> {
//     console.log(a);
//     return a+e
//     // return a*2
// })
// console.log("total:",resultReduce);

// let resultReduceRight = num2.reduceRight((a,e,i,arr) =>{
//     console.log(a,e);
//     return a+e
// })
// console.log("total:",resultReduceRight);


// let arr = ["briyani","idli","dosai","pongal"]
// console.log(arr.toString("")); //-----------------doesn't accept argument
// console.log(arr.join(""));    //-------------------accept argument

// //similar to string methods
// console.log(arr.indexOf("briyani"));
// console.log(arr.lastIndexOf("briyani"));
// console.log(arr.includes("briyani"));
// console.log(arr.slice(0,3));
//***************************************************************************************************************** */

// **********************************************06/02/2026***********************************************************
let product=[
    {
        id:1,
        name:"kishore",
        age: 30,
        place:"bangalore",
    },
    {
        id:2,
        name:"bala",
        age:24,
        place:"chennai"
    },
    {
        id:3,
        name:"suba",
        age:24,
        place:"kombakonam"
    },
    {
        id:4,
        name:"santhosh",
        age:30,
        place:"saaligramam"
    },
    {
        id:5,
        name:"karthik",
        age:23,
        place:"aruppukkottai"
    }
]
console.log(product);

// product.forEach((e,i,arr)=>{
//     console.log(e.name);
// })


// product.map((e,i,arr)=>{
//     console.log(e.age);
// })
// let num5 = product.map((e)=>{
//     return e.age;
// })
// console.log(num5);


// let ageFilter=product.filter((e,i,arr)=>{
//     if(e.age > 20 && e.age < 25){
//         return e
//     }
// })
// console.log(product);
// console.log(ageFilter);

// let idFilter = product.filter((e,i,arr)=>{
//     if(e.id > 5 && e.id < 2){
//         return e
//     }
// })
// console.log(product);
// console.log(idFilter);

// let num6 = product.filter(e=>e.id>2 && e.id<4)
// console.log(num6);
//******************************************************************************************************************************** */

// ************************************************09/02/2026********************************************************
// let search = "kishore"
// let searchResult=product.filter((e)=>{
//     if(e.name.includes(search))                             //------------case sensitive
//         return e;
// })
// console.log(searchResult);

let search ="KISHORE"
let searchResult = product.filter((e)=>{
    // if(e.name..includes(search.toLowerCase())){               // ----------------this also have one prlm
    if(e.name.toLowerCase().includes(search.toLowerCase())){               
        return e
    }
})
console.log(searchResult);