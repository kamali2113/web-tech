// HIGHER ORDER Function

// let first=50;
// let second=100;

// function root(x,y,z){
//     console.log("x"+x);
//     console.log("y"+y);
//     console.log("z"+z);
//     console.log(z(1000,50));
// }

// function add(a,b){
//     console.log('a'+a);
//     console.log("b"+b);
//     console.log("a+b"+(a+b));
//     return 1;
// }

// root(first,second,add);
/*************************************************/
let first=100;
let second=20;

function root(x,y,z){
    return z(x,y);
}
function add(a,b){
    return a+b;
}
// console.log(root(first,second,add(10,5)));
console.log(root(first,second,add));