//! heterogeneous array
//@ we declare two kind of data in array

let array : (number | string) []
array = [10,20,30,"hi"]

//! object

let emp = {
	ename: "kamali",
	sal: 2845936758,
	ismarried : true
}
emp.sal = 6758 //(in javascript will take the value but 
                // the typescript will not because it is strict and it type safety)
// in typescript 
    // we can't delete any value

let x : (number | string)[]
let pen : { readonly brand: string, price: number, color: string}

pen ={
    brand: "camlin",
    price: 23,
    color: "red"
}
// pen.brand = "apsara"

//! optinal property
// defined by ? 

let student: {sname : string, sid: (number | string), isstyding ?: boolean} = {
    sname: "kamali",
    sid: 58,
    // isstyding: false

    // we want to delete value means using optional(?)
}
student.sid = "fifty eight"

//! type alias
// used to normal variable and object

type BIKE = {
    bikename : string,
    price: number,
    color : string
}

let bike1: BIKE = {
    bikename: "re",
    price: 45000,
    color: "white"
}

let bike2 : BIKE = {
    bikename: "splinder",
    price: 30000,
    color: "red"
}

type collegeId = number | string

let student1Id : collegeId = "mgr123"
let student2Id : collegeId = 285

//! interface
// interface is only for type 

interface Employee {
    empName : string,
    sal: number,
    eid: (number | string)
}

let emp1: Employee = {
    empName : "blake",
    sal: 5486,
    eid: "e1"
}

let emp2: Employee = {
    empName : "ravi",
    sal: 7896,
    eid: "r1"
}