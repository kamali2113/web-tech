console.log("datatype in javascript");

//! number

let num1 = 30;
console.log("number1 is:", num1);

let num2 = 40.5
console.log("number2 is:", num2);

// typeof

console.log(typeof num1); //number
console.log(typeof num2); //number

// ! boolean

let isplayer = true
console.log(isplayer);
console.log(typeof isplayer);

// ! string

let str1 = "good morning to all"
console.log(str1);
console.log(typeof str1);

let str2 = 'good morning everyone'
console.log(str2);
console.log(typeof str2);

let str3 = `good morning`
console.log(str3);
console.log(typeof str3);

// ! undefined
// any value is declared but not initialized

let salary;
console.log(salary);
console.log(typeof salary);

// ! null

let id = null;
console.log(id);
console.log(typeof null); // ! object ( its is very important)

// ! bigint

let num3 = 2n;
console.log(num3);
console.log(typeof num3);

let num4 = Number.parseInt (50.7)
let num5 = Number.parseInt("40")
let num6 = Number.parseInt("abc")
console.log(num4);
console.log(num5);
console.log(num6); //NaN ---> Not a Number

let a = Number.parseInt(40.555)
console.log(a); //output: 40

let b = "60"
console.log(b); //output: 60
console.log(typeof b); //output: string

let c = Number.parseInt("50")
console.log(c); //output: 50
console.log(typeof c); //output: number

let d = Number.parseInt("ab")
console.log(d); //output: NaN

let e = Number.parseInt("20ab")
console.log(e); //output: 20

let f = Number.parseInt("ab40")
console.log(f); //output: NaN

console.log(10/2); //5
console.log(9/2); //4.5
console.log(9**2); //81
