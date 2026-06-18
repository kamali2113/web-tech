// let a=10
// let b=a
// console.log(a);
// console.log(b);
// b=15
// console.log(b);
// console.log(a);



// let obj = {
//     name: "car",
//     brand: "bmw",
//     color: "blue",
//     rating: 5
// }
// let obj1 = obj
// console.log(obj);
// console.log(obj1);

// obj1 = {
//     name: "bike",
//     brand: "appache",
//     color: "yellow",
//     rating: 3.5
// }
// console.log(obj1);
// console.log(obj);

// obj1.name = "bike"
// console.log(obj);
// console.log(obj1);

// obj1.brand = "appache"
// console.log(obj);
// console.log(obj1);

// let obj2 = {...obj}
// obj2.name = "cycle"
// console.log(obj2);
// console.log(obj);

// let obj3 = Object.assign ({},obj)
// console.log(obj3);


let obj = {
    name: "msd",
    team: "india",
    role: 'captain',
    retired: true,
    local: {
        teamname: "csk",
        hisrole: "wk",
        isheRetired: false
    }
}
// let obj2 = {...obj}
// obj2.role = "wicketkeeper"
// obj2.local.hisrole= "captain"
// console.log(obj2);
// console.log(obj);

let obj3 = JSON.parse(JSON.stringify(obj))

obj3.local.hisrole = "captain"
console.log(obj3);
console.log(obj);

let obj4 = structuredClone(obj)
console.log(obj4);