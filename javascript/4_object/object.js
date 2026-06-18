// global scope has two areas
//     1.global object ----- var,function    name:Window
//     2.script scope-----let const
/*************************************************************************/
// let a=10;
// let c=20;
// var b=30;
// const g=40;
// console.log(a,b,c,g);

// let obj={
//     dish:"biriyani",//dish is key briyani is value and both is property
//     price:150,
//     place:"biriyani place"
// }
// console.log(obj);
// console.log(typeof obj); //object

// let kamali={
//     name:"kamali",
//     email:"kamalipushpanathan132gmail.com",
//     phoneno:8248232541,
//     available:true,
//     rating:null
// }
// console.log(kamali);
// console.log(typeof kamali);

// console.log( kamali.email);
// console.log( kamali.name);
// console.log( kamali.phoneno);
// console.log( kamali.available);
// console.log( kamali.rating);

// let ipl=["csk","mi","srh","rcb","gt","rr"]
// console.log(ipl);
// console.log(ipl[1]);

// let veg=["idli","pongal","dosai","poori","bisibelabeth",true,null,undefined];
// console.log("menu : "+veg);
// for(let i=0;i<veg.length;i++)
// {
//     console.log((i+1)+" "+(veg[i]));
//     console.log(typeof veg[i]);
// }
/********************************************************************************************/

// console.log(this);
// function abc(){  //function
//     console.log(abc);
// }
// abc();

// let obj={
//     name:"kamali",
//     msg:function(){
//         console.log("this is a method");//method
//     }
// }
// console.log(obj.name);
// obj.msg();
/*******************************************************************************************/
/**********22.01.2025*******/
// let obj1={
//     dish:"idli",
//     price: 20,
//     rating:5
// }
// console.log(obj1.price);
// obj1.rating=4.5
// console.log(obj1);
// obj1.price=50
// console.log(obj1);
// obj1.place="arumbakkam"
// console.log(obj1);
// obj1.building="qsp"
// console.log(obj1);

/*****************************************************************/
// let obj1={}
// let obj2={}
// let obj3={}

// obj1.name='sarumathi'
// obj1.age=24

// obj2.name='suruthi'
// obj2.age=25

// obj3.name='ezhil'
// obj3.age=22

// console.log(obj1,obj2,obj3);
// -----------------------------------------
// function abc(){
//     this.name="sarumathi"
//     this.age=24
// }
// abc.call(obj1)
// abc.call(obj2)
// abc.call(obj3)

// console.log(obj1);
// console.log(obj2);
// console.log(obj3);
// ----------------------------------------
// function abc(x,y){
//     this.name=x
//     this.age=y
// }
// abc.call(obj1,"suruthi",25)
// abc.call(obj2,"ezhil",22)
// abc.call(obj3,"saru",24)

// console.log(obj1);
// console.log(obj2);
// console.log(obj3);

/*********************************************************************/

// let obj4={}
// let obj5={}
// let obj6={}

// function abc(x,y){
//     this.place=x
//     this.location=y
// }
// abc.apply(obj4,["arumbakkam","chennai"])
// abc.apply(obj5,["vadapalani","chennai"])
// abc.apply(obj6,["crompet","chennai"])
// console.log(obj4);
// console.log(obj5);
// console.log(obj6);
// /**************/
// let obj1=new abc("kamali","tvr")
// let obj2=new abc("ramali","tvr")
// let obj3=new abc("shalini","chennai")
// console.log(obj1);
// console.log(obj2);
// console.log(obj3);
/*******************************************************************/

let obj1=new product("coconut",50,5,"yes")
let obj2=new product("ponds",100,3,"no")
let obj3=new product("maggi",160,5,"yes")
let obj4=new product("xo",10,5,"yes")
let obj5=new product("kinderjoy",90,5,"yes")

function product(a,b,c,d){
    this.name=a
    this.price=b
    this.rating=c
    this.availablility=d
}
console.log(obj1,obj2,obj3,obj4,obj5);