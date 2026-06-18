let obj = {
    name: "pen",
    brand : "xo",
    price : 10
}
console.log(obj);

let Name = ["kamali", "ramali", "rashmika", "muthu", "venkat"]

console.log(Name);
console.log( typeof (Name));
console.log(Name.toString());
console.log(Name.join());
console.log(JSON.stringify(Name));

let JsonName = JSON.stringify(Name)
console.log(typeof JsonName);


let strArr = `[1,2,3,4,5]`              //-------string to js format
console.log(typeof strArr);
console.log(JSON.parse(strArr));