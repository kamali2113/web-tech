for(let i=1;i<=100;i++){
    console.log(i);
}

for(let i=100;i>0;i--){
    console.log(i);
}

console.log("====================")
// ----------------------------

let i =1;
while(i<=100){
    if(i%2!=0){
        console.log(i)
    }
    i++;
}

console.log("====================")
// ---------------------------------

let a =1;
do{
    console.log(a)
    a++
}while(a<=100)

console.log("====================")
// -----------------------------------

let ipl =["csk","Mi","rcb","Dc","kIIp","lsg","srh","rr","kkr","gt"];
for(let i=0;i<ipl.length;i++){
    console.log(ipl[i])
}

console.log("====================")
for (let b of ipl) {
    console.log(b)
}

console.log("====================")
// --------------------------------------

let obj = {
    name:"iphone",
    price:100000,
    rating:4.5,
    availablilty:true
}

for (let ele in obj) {
    console.log(ele)
    console.log(obj[ele])

}

console.log("====================")
// -------------------------------------

// let N =00100 //octal literals

// console.log(N)
// ----------------------------------------

let d = new Number(10)
console.log(d)

let str1 = "adf"
let str2 = "adf"
let str3 = new String("asdf")

console.log(str1)
console.log(str2)
console.log(str3)
