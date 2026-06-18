// declaration and initialization //
// ********************//
// var a=10 //allowed
// console.log(a);

// const c=500 // not allowed
// console.log(c);

// let b=500 //not allowed
// console.log(b);
//--------------------------------------------------
// initialization //
//********************//
// var b=300
//     b=500 //allowed
// console.log(b);

// let a=100
//     a=200 //allowed
// console.log(a);

// const c=500
//       c=200 //not allowed
// console.log(c);
//----------------------------------------------------
// declaration //
//*******************//
// var a; //allowed
// console.log(a);

// let b; //allowed
// console.log(b);

// const c; //not allowed
// console.log(c);
//-----------------------------------------------------
// var a=10
// console.log("this is global scope");

// {
// let b=10
// console.log("this area is block scope");
// }

// function abc(){
//     let c=50
//     console.log("this area is local scope");
// }
// abc()
//------------------------------------------------------
// var a=10
// let b=10
// const c=10

// console.log("this is global");
// console.log(a,b,c);

// {
//     console.log("this is block");
//     console.log(a,b,c);
// }

// function abc(){
//     console.log("this is local");
//     console.log(a,b,c);
// }
// abc()
//------------------------------------------------------
// {
//     var d=100
//     let e=101
//     const f=110
//     console.log("this is block");
//     console.log(a,b,c);
//     console.log(d,e,f);
// }
// console.log(d);
//------------------------------------------------------
function abc(){
    var x=200
    let y=300
    const z=100

    console.log("this is local");
    console.log(x,y,z);
}
abc()

console.log("this si global");
console.log(x);
