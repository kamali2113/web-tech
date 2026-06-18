// console.log('hi');
// console.log("hello");
// console.log(`bye
//     everyone`);

/*********************************************************/

// let a=10;
// let b=20;
// console.log("${a}");
// console.log('the sum ${b} and ${a}');
// console.log(`the sum ${a} and ${b} is ${a+b}`);

/***************************************************************/
let first={
    name:"kannama",
    mobile:2846973158
}
let second={
    name:"veera",
    mobile:6489731598
}

// function abc(){
//     console.log(`my name is ${this.name} and mobile is ${this.mobile}`);
// }
// // abc.call(first)
// // abc.call(second)

// abc.apply(first)
// abc.apply(second)

function abc(age,email){
    console.log(`my name is ${this.name} and mobile is ${this.mobile} and age is ${age} and email is ${email}`);
}
// abc.call(first,22,"kannama@gmail.com")
// abc.call(second,24,"veera@gmail.com")
// abc.apply(first,[21,'kannama@gmail.com'])
// abc.apply(second,[25,'veera@gmail.com'])

// abc.bind(first,23,"kannama@gmail.com") ------> is not executed immediately so we create new function
let newAbc=abc.bind(first,25,"kannama@gmail.com")
newAbc()