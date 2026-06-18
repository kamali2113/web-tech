//&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&  16.04.2026
//! 1.Variables
//* It is used to store the data
//? 1. var
//? 2. let
//? 3. const

//! 2.Datatypes
//* The datatypes are used to define which kind of data we can store inside a variable

//? 1. Primitive DataTypes: number, String , boolean, null, undefined, bigInt, Symbol()
//? By using String Template Literal - Backtickes(``)
let username = "John";
console.log(`My name is ${username}`)
//? 2. Non-Primitive DataTypes: function, array, object

//! 3.function
//* A function is block of code which is used to perform the instructions.

//? 1st way to create a function 
function greet(){
    console.log("hello how are you")
}

greet();

//? 2nd way to create function
// By using arrow function (Fat Arrow function)
let arrfun = () =>{
    console.log("This is arrow function")
}
// console.log(arrfun)
arrfun();

//? 2nd way to create function
// by using arrow fuction(fat arrow function)

let  arrFun=()=>{
    console.log("this is arrow function");
}
console.log(arrFun);
arrFun();

//! call back function
//* the function which is passed to another function as an argument is called as callback function.

function orderFood(demo){
    console.log(`waiter:
        1.Frankie
        2.Pizza
        3.Burger
        4.Colddrink`);
    demo();
}
orderFood(servefood);

function servefood(){
    console.log("waiter: sir enjoy your food");
}

//&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&& 17.04.2026  

//! 4. destructuring:
//* destructuring means breaking down big strucuture into small pieces(variables)
//* we can perform destructuring for arraya and object:

//? 1.Array destructuring:

let heros=["vijay", "ajith", "suriya", "karthik","STR","pradeep","siva"]
console.log(heros[3]);
console.log(heros[5]);

let[a,b,c,d,e,f,g]=heros
console.log(a);
console.log(e);

//? 2.object destructuring:

let pradeep ={
    employeeName: "ragav",
    employeeid: 123,
    employeeSalary: "1L",
    employeeCar: "Audi"
}
console.log(pradeep);
console.log(pradeep.employeeName);
console.log(pradeep.employeeSalary);

let {employeeName, employeeid, employeeSalary, employeeCar} = pradeep;
console.log(employeeName);
console.log(employeeCar);


//%%%%%% Task
let product={
    name:"smartwatch",
    price:5000,
    category:"electronics",
    userdetails:{
        name: "john",
        address: "chennai"
    }
}
let {name,price,category,userdetails}=product
console.log(name);
console.log(userdetails);
let {name:userName, address} = userdetails;
console.log(userName);
console.log(address);

//!  Rest Parameter:
//* rest parameter is used to collect all the remaining values.
//? 
function getNumbers(num1,num2,...numbers){
    console.log("accepting numbers..");
    console.log(num1);
    console.log(numbers);
}
getNumbers(10,20,30,40,50);

//! Spread operator:
//* the spread opearator is used to unpack all the value.

let arr1 = [10,20,30];
let arr2 = [40,50,60,70];

let mergedArr = [...arr1, ...arr2];
console.log(mergedArr);

let obj1={name: "john"};
let obj2={age:20};

let johnObj= {...obj1, ...obj2, role:"admin"}
console.log(johnObj);