// named function
function iAmNamed(){
    console.log("iam named function");
}
iAmNamed()
//annonymous function
//function(){
//}


// function with expression
let iamNamedFunctionExpression= function abc(){
    console.log("i am function with expression in named function");
}
iamNamedFunctionExpression()

let iamAnnonymusFunctionExpression=function(){
    console.log("i am function with expression in annonymous function");
}
iamAnnonymusFunctionExpression();


//IIFE - immediately invoked function expression
(function(){
    console.log("i am IIFE function");
})()


//arrow function
//let arrow= ()=>{
//}

let arrowAdd=(a,b)=>{
    console.log(a);
    console.log(b);
    // console.log(a+b);
    return a+b
}
// arrowAdd(10,5)
console.log(arrowAdd(10,30));


let arrowSub=(a,b)=>{
    console.log(a);
    console.log(b);
    return a-b
}
console.log(arrowSub(50,30));


let arrowMul=(a,b)=> a*b
console.log(arrowMul(10,30));

let arrowDiv=(a,b)=> a/b
console.log(arrowDiv(10,5));

//without parathesis
let square=a=> a*a
console.log(square(2*2));