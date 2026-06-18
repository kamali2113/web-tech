// class player{
//     constructor(name,age,sport){
//         this.name=name
//         this.age=age
//         this.sport=sport
//     }
//     info(){                                                                      // non static
//         console.log(`player name is ${this.name} his age is ${this.age}`);
//     }
//     static greet(){                                                             // static
//         console.log("good afternoon");
//     }
// }
// let player1=new player("dude",27,"cricket")
// let player2=new player("messi",35,"football")
// player1.info()
// player2.info()
// player.greet()
// ********************************************************************

let obj1={
    name:"dude",
    age:27,
    role:"six hitter",
    sport:"cricket"
}
let obj2={
    name:"messi",
    age:35,
    sport:"football"
}
console.log(Object.keys(obj1));
console.log(Object.values(obj1));
console.log(Object.entries(obj1));

obj1.name="jadeja"             // change the name
obj1.team="india"             //create the team
delete obj1.role              // delete only properties of an object

console.log(obj1);
// **************************************************************************

let obj3={
    name:"dhoni",
    age:43,
    role:"wk"
}
console.log(obj3);

Object.freeze(obj3)              //no delete, no update, no add

obj3.name="virat"
obj3.team="india"
delete obj3.age

console.log(obj3);
// ************************************************************

let obj4={
    name:"ronaldo",
    age:40,
    role:"right wing"
}

Object.seal(obj4)             // no delete, no add, only update

obj4.name="neymar"
obj4.team="portugal"
delete obj4.age

console.log(obj4);

console.log(Object.isFrozen(obj1));             //frozen use to check freeze
console.log(Object.isFrozen(obj3));

console.log(Object.isSealed(obj2));             //sealed use to check seal
console.log(Object.isSealed(obj4));             
console.log(Object.isSealed(obj3));            // all freeze are sealed
// ************************************************************************************

let obj5={
    name:"virat"
}
let obj6={
    age:38
}

Object.assign(obj5,obj6)                        // merge two object

console.log(obj5);

// *********************************************************************************

console.log(obj1.hasOwnProperty("abc"));               //check the properties are present are not