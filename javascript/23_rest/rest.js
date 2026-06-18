// let obj={
//     name:"kamali",
//     email:"kamali@gmail.com",
//     phone:8248212453,
//     gender:"female",
//     job:"vetty"
// }
// console.log(obj.name);
// console.log(obj["name"]);
// console.log(obj.email);

//    let {name,email} = obj                                      // -------destructuring
//     console.log(obj.name);
//     console.log(name);
//     console.log(obj.email);
//     console.log(email);
//     // console.log(phone);

//     let arr = ["dog","cat","cow","rabbit","goat"]
//     console.log(arr[0]);

//     let [any,first] = arr
//     console.log(any);
//     console.log(first);


let obj = {
    product : "powder",
    branch : "ponds",
    price : 10,
    color : "whiterose"
}
let {product,branch,...obj2}=obj                  //--------(...obj2)is the rest operator

console.log(product);
// console.log(price);
console.log(obj2);


let food = ["biriyani","friedrice","dosai","maggie","payasam"]
let [a,b,...arr2] = food
console.log(a);
console.log(arr2);




function any(p,q,...rest){
    console.log(p);
    console.log(q);
    console.log(rest);
}
any("hi","hlo","vanakam","vanthanam","namaskaram")
