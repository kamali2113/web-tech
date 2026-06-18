let a=true
let b=false
let c=Boolean({})
console.log(c);
// ***********************************************

let i=423

if(a){
    console.log("is true value");
}
// ************************************************

let m=12

if(m%2==0){
    console.log(`$(m) is even number`);
}else{
    console.log(`$(m) is odd number`);
}
// ************************************************

let k=5

if (k>5){
    console.log(`$(k) is positive`);
}else{
    console.log(`$(k) is negative`);
}
// ************************************************

let amount=5000

if(amount > 10000){
    console.log("we can go to goa");
}else if (amount > 4000){
    console.log("we can go to ooty");
}else if (amount > 1000){
    console.log("we can go to theme park");
}else if (amount < 100){
    console.log("tea kudichithu thungituvom");
}
// *************************************************

let day="wednesday"

switch(day){
    case "sunday":
        console.log("briyani");
        break
    case "monday":
        console.log("fish curry");
        break
    case "tuesday":
        console.log("sambar");
        break
    case "wednesday":
        console.log("chicken fried rice");
        break
    default:
        console.log("tandoori");
}
// ***************************************************
// turnary operator

let x=500
let result= x%2==0 ? "even" : "odd"

console.log(result);