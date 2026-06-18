// let obj={
//     name:"kamali",
//     email:"kamalipushpanathan13@gmail.com",
//     mobile:8248212543,
//     graduate:true,
//     hell:function (){
//         console.log("iam method");
//     }
// }
// obj.hell()

// function abc(){
//     console.log("iam a function");
// }
// abc()
// console.log(obj);
// console.log(typeof obj);
// console.log(obj.email);
// console.log(obj.graduate);

/***********************************************/

// console.log(this); //window object or global object

// function abc(){
//     console.log(this); //window object
// }
// abc()

// let myobj={
//     name:"kamali",
//     mobile:8248212543,
//     xyz: function(){
//         console.log(this);
//     }
// }
// myobj.xyz();

/************************************************/

// let obj1={
//     name:"ms.dhoni",
//     greet:function (){
//         console.log("good evening" +this.name);
//     }
// }


// let obj2={
//     name:"virat",
//     greet:function (){
//         console.log("good evening" +this.name);
//     }
// }


// let obj3={
//     name:"rohit",
//     greet:function (){
//         console.log("good evening" +this.name);
//     }
// }

// obj1.greet()
// obj2.greet()
// obj3.greet()

/*************************************************/

let obj1={
    name:"vijay",
    age:55,
    ad:"cococola",
    greet:function(){
        console.log("gud eve "+this.name);
    }
}
obj1.greet()

let obj2={
    name:"ajith",
    age:58,
    ad:"7up"
}
obj1.greet.call(obj2)

let obj3={
    name:"sk",
    age:40,
    ad:"bru"
}
obj1.greet.call(obj3)

function abc(){
    // console.log(this);
    // console.log(this.age);
    // console.log(this.name);
    console.log(this.ad);
}
abc() 
abc.call(obj1)
abc.call(obj2)
abc.call(obj3)