// function abc(x,y,z){
// this.name=x
// this.price=y
// this.rating=z
// }
// let obj1=new abc("iphone",150000,4.5)
// console.log(obj1);
//##########################################################################

// class movies{                                    ***************object constructor*************
//     constructor(x,y,z){
//         this.name=x
//         this.actor=y
//         this.rating=z
//     }
// }
// let obj2=new movies("mankatha","ajith",5)
// let obj3=new movies("theri","vijay",5)
// console.log(obj2);
// console.log(obj3);
//#########################################################################

// class bikes{
//     constructor(w,x,y,z){
//         this.mileage=w
//         this.name=x
//         this.cc=y
//         this.model=z
//     }
// }
// let obj4=new bikes(42,"royal",200,"grey scale")
// let obj5=new bikes(40,"r15",250,"v4")
// let obj6=new bikes(55,"xl",100,"tvs")
// let obj7=new bikes(35,"duke",390,"ktm 250")
// console.log(obj4);
// console.log(obj5);
// console.log(obj6);
// console.log(obj7);
//###########################################################################

// let obj1={                                                 ************object constructor**************
//     name:"ajith",
//     nickname:"thala",
//     greet:function(){
//         console.log(`good evening from ${this.name}`);
//     },

//     aim(){
//     console.log("to win championship in racing");
// }
// }
// obj1.greet()
// obj1.aim()
//#############################################################################

// function actor(x,y){
//     this.name=x
//     this.nickname=y
//     this.greet=function(){
//         console.log(`good morning from ${this.name}`);
//         console.log(`his nickname is ${this.nickname}`);
//     }
//     this.aim=function(){
//         console.log("he is became a cheif minister of tamilnadu");
//     }
// }
// let obj2=new actor("vijay","thalapathy")
// obj2.greet()
// obj2.aim()
//##############################################################################

class actor{
    constructor(x,y){
        this.name=x
        this.nickname=y
    }
    greet(){
        console.log(`good morning from ${this.name}`);
    }
    aim(){
        console.log("to marry mrunal thagur");
    }
}
let obj3=new actor("dhanush","mr.D")
obj3.greet()
obj3.aim()