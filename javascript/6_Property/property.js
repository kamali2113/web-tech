// let obj ={
//     name:`ms dhoni`,
//     age:43,
//     "role":"captain",
//     1:"finisher"
// }

// console.log(obj)
// console.log(obj.name)
// console.log(obj["name"])
// console.log(obj["age"])

// console.log(obj.role)
// console.log(obj["role"])
// console.log(obj["1"])

// let a = "nickname"

// let obj1 ={
//     any:a,
//     a:"any value",
//     [a]:"thala"
// }

// console.log(obj1["any"])
// console.log(obj1.a)
// console.log(obj1)

let nick = "nickname"
let g = "age"
let c = Symbol()
let d = Symbol()
let age = Symbol()

let boys = {
    name:"karthi",
    age:22,
    [nick]:"thala",
    [g]:"random value",
    [c]:"first value",
    [d]:"second value",
    [age]:72
}

console.log(boys)
