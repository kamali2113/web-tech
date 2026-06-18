/****annonymus function****/
// function(){
//    error because we cannot call this function because it has no name 
// }

/***function with expression***/
let iamnamedfunctionexpression=function abc(){
    console.log("iam function with expression in named function");
}
// abc(); -----> calling the function is useless because we call the function with the help of expression
iamnamedfunctionexpression()

let iamAnnonymousFunctionExpression=function(){
    console.log("iam function with expression in annonymous function");
}
iamAnnonymousFunctionExpression();

/***IIFE - IMMEDIATELY INVOKED FUNCTION EXPRESSION***/
(function(){
    console.log("iam IIFE function");
})()

/***arrowfunction***/
// * it will reduce syntax so we go for arrowfunction.
// SYNTAX:
//     ()=>{
//         //task
//         => Fatarrow
//     }

let arrow=()=>{
    console.log("iam arrowfunction");
}
arrow();

let arrowAdd=(a,b)=>{
    console.log(a);
    console.log(b);
    console.log("sum :"+(a+b));
}
arrowAdd(10,20);

let arrowSub=(a,b)=>{
    console.log(a);
    console.log(b);
    console.log("subtract :"+(a-b));
    return 100;
}
console.log("returned value: "+arrowSub(40,20));

// SYNTAX
//     let value=(a,b)=>a*b
//     multiplication

let mul=(c,d)=>c*d
console.log(mul(4,5));

let divsn=(a,b)=>a/b
console.log(divsn(10,2));

let source=a=>a*a
console.log(source(6));

// nested function

function parent(a,b){
    console.log("iam parent function");

    function child(a,b){
        console.log('iam child function');
        console.log("sum of a,b is "+(a+b));
    }
}
parent(80,5);
// child(80,5); ----> reference error beacause child function is inside parent boby we can call inside parent boby only since it.

// let b=function(a,b){
//     console.log("iam parent function");
//     function child(a,b){
//         console.log("iam child function");
//         console.log("sum of a,b is "+(a+b));
//     }
//     child(a,b);
// }
// b(57,5);
// lecsical scoping-----> parent can access child variables but child cannot access parent variables.

function bike(){
    console.log('iam a bike');
    let a=10;
    let b=20;
    console.log(a+b);

    function engine(){
        console.log('iam engine');
        let c=3;
        let d=90;
        console.log(c+d);
    }
    engine();
    return "NESTED FUNCTION";
}

let res=bike();
console.log(res);
// scope chaining
// while accessimg elements it first gives priority to the place where it is

let z=1000;
function parent(){
    console.log("iam from parent");
    // let z=100; //100 ----> when z=10 is commented

    function child(){
        console.log("iam from child");
        let z=10; //10
        console.log(z);
    }
    child()
    console.log('iam from parent');
}
parent();

// // closure
// function kannama(){
//     console.log('iam kannama');
//     let a="relationship"
//     let b="memories"
//     let hurt=0;

//     function muniyandi(){
//         console.log("iam muniyandi");
//         console.log(a);
//         hurt++;
//         console.log("hurt :"+hurt);
//     }
//     return muniyandi;
// }
// let result=kannama();
// console.log(result);
// result();



