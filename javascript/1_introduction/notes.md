<!-- 02.01.2025 -->
<!-- java script -->

* java script is the one highlevel programming language.
* it is used to add the functionalities of our webpage.

we can write javascript in two ways 
1. internal javascript
2. external javascript

<!-- internal javascript -->

* internal javascript means writing the javascript code in same html file.

how to write?
     we have to take one <script></script> tag.
     this tag should be placed inside the <boby></boby> tag at the end.

     eg:
        <body>
            <h1>javascript introduction</h1>

            <script>
                console.log("i am intrenal javascript");
            </script>
        </body>

<!-- external javascript -->

* writing the javascript code into separate file and then link between the html and js file.

eg: 
    <script scr="path of the js file"></script>
***********************************************************************************************************
<!-- 03.01.2025 -->
         VAR                                           LET                                               CONST  
1.redeclaration is possible                 redeclaration is not possible                  redeclaration is not possible
2.reinitialization is possible              reinitialization is possible                   reinitialization is not possible 
3.while declaring initialization            while declaring initialization                  while declaring initialization
is not compulsory                         is not compulsory                              is compulsory  
4.var will not follow block                  follow all three scope                           follow all three scope 
scope      
************************************************************************************************************
<!-- 05.01.2025 -->
<!-- datatype -->

* it is used to define which kind of data is stored in the variable.

primitive                            non primitive
  number                                 array
  boolean                                object
  string                                 function
  undefined
  null(type object)
  bigint
  object
  symbol()

<!-- ! number -->
* In number datatype we can store decimal as well as non decimal number.
  NOTES:
      typeof operator is used to know the data of any variable.
  EXAMPLE:
      let a = 10;
      let b = 10.5
      console.log(typeof a); //number
      console.log(typeof b); //number

<!--! Number.parseInt() -->
* this method is used to convert anything into integer value.
  EXAMPLE:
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
     
<!-- boolean -->
* it can take true or false
  EXAMPLE:
    let isodd = true;
    console.log(isodd)          //true
    console.log(typeof isodd)   //boolean

<!-- string -->
* string is combination of single or multiple character.
* in javascript we can enclose the string by '' / " " / ` ` .
  EXAMPLES:
        let str1 = "good morning to all"
        console.log(str1);
        console.log(typeof str1);

        let str2 = 'good morning everyone'
        console.log(str2);
        console.log(typeof str2);

        let str3 = `good morning`
        console.log(str3);
        console.log(typeof str3);

<!-- undefined -->
* variable declared but not initialized.
* type of undefined is undefined.
  EXAMPLE:
    let salary
    console.log(salary);
    console.log(typeof salary);

<!-- null -->
* null is used to store as nothing in variable
* it behaves as value what we are storing in the variable.
* typeof null is object
  EXAMPLE:
    let salary= null;
    console.log(salary); // null
    console.log(typeof salary); //object

<!-- bigint -->
* it is used to store big integer value in any variable.
* bigint number suffix will be n.
  EXAMPLE: 
    let largenumber =2n;
    console.log(typeof largenumber); //bigint
*********************************************************************************************************
<!-- 06.01.2025 -->
<!-- variable hoisting -->
* if we have declared any variable by using var keyword and we are trying to access that before it declaration output will be undefined
* because that declaration part will be moving to the top this is called variable hoisting
  EXAMPLE:
    console.log(a); //undefined
    var a = 20;

    console.log(20 == 20)
    console.log(10 == 20)
    console.log("20" == 20)
    console.log("20" === 20)

 <!-- what is the difference between == and === -->
 * == will check only the value
 * === it will check value with datatype
   EXAMPLE:
    console.log("20" == 20) //true
    console.log("20" === 20) //false
**************************************************************************************************************
<!-- 07.01.2025 -->
<!-- hoisting -->
* moving the declaration top of the respective scope is known as hoisting
  TYPES:
    * variable hoisting
    * function hoisting
*  variable *
    1.by using var keyword
        declaration goes to top of the scope and value initialised as undefined till actual initialization.
        thats why if we try to access before actual initialization we will get undefined.
    2.bu using let and const key word
        declaration goes to top of the scope and value will not be assigned till actual initaialization.
        if we try to access before actual initialization we will get reference error due to TDZ.
* function * 
    entire function goes to top of the scope thats why we can call the function before declaration still it will work.
*****************************************************************************************************************
<!-- 08.01.2025 -->
<!-- function -->
* set of instruction to perform particular task
  SYNTAX:
    function anyname(){
     //task
    }
EXAMPLE:
    function add (a,b){
    console.log("hello")
    return a+b;
    }
    let addresult=add(10,20) //return value of the function //50
    let addresult2=add //represents the entire function and function will be called.
********************************************************************************************************************

<!-- 09.01.2025 -->
<!-- type of function -->

***named function***
* function having a name is called as named function.
  SYNTAX:
    function abc(x.y){
    return x*y
    }
***annonymus function***
* function not having a name is called as annonymous function.
  SYNTAX:
    function(){
    }
***function with expression***
* if we store a function inside a variable is called as function with expression.
  let a=function
***IIFE***
* Immediately invoked function expression. function will be called IIFE.
  STNTAX:
  ()()------(function(){})()
***arrowfunction***
* it is the only function which can be created without using function keyword.it is used to reduce syntax 
  SYNTAX: 1
    multiline
    (a,b)=>{
    return a+b
    } 
  SYNTAX: 2
    singleline
    (a,b)=>a+b
  SYNTAX: 3
    one parameter
    a=>a*a
***nested function***
* function inside another function is known as nested function.

<!-- closure -->
* closure is a scope. it will be created only in inner fuunction for ACCESSING outer function variable not for all the variables only for the variables which are accessed in inner function.
* use case of closure is:
even though outer function completes the execution still inner function will remember outer function variables.

<!-- lexical scope -->
* inner function can access outer function variables but outer function cannot access inner function variables this behaviour is called lexical scoping.

<!-- scope chain -->
* it is a process of js how it looks for a variable. it will search from inner most scope to global scope. this searching process is scope 
chain.

<!-- nested function -->
* function inside another function is called as nested function.
* SYNTAX:
      function parent(){
        function child(){

        }
        child();
      }

***higher order function***
* if a function accept another function as an argument is called as higher order function.





***callback function***
* function which is passing as an argument is called as callback function.
* SYNTAX:
      function root(x,y,z){
        return z(x,y);
      }
      function add(ab){
        return a+b;
      }
      root(50,100,add) ------> root is higher order and add is callback function

***9th type of function***
* the default return type of normal function is undefined.

<!-- GENERATOR FUNCTION -->
* default return type of generator function is not undefined. Its a generated object in suspended state.
* to resume a paused generator object, use next() method.
* status of generator object:
      suspended --- paused for some time
      dismissed --- killed/terminated/entirely removed
* SYNTAX for generator function:
      function * func_name([parameters]){
        //code to perform task
      }

  it is a function declared in any scope is called function. -----> userdefined
  if a function declared in object is called method.

***********************************************************************************************************


<!-- 14.01.2026 -->
<!-- internal working of javascript -->
* some errors will not run the code entirelly, some error will run the code untill the actual error line is reached.

* different browser use different engines to run the js code.
    in chrome -----> v8 engine is used to run javascript
    in edge -----> chakra
    in firefox -----> spidermonkey
    in safari ------> jscode

* parsing stage is used to check on the syntax here source cpode is broken into tokens,which get checked for syntax error.
    AST---Abstract syntax tree
    code is restructured for the execution
**********************************************************************************************************************
<!-- 21.01.2026 -->
<!-- this -->
* this is the keyword used to represent current object
      global scope----window object
      fuction -----window object
      methods -----current object

<!-- call,apply,bind -->
* all 3 methods used to invoke the function with provided this value.
* it is used to change the value for this keyword
      * call: first argument this value,remaining arguments provided individually and the function will be called immediately
            * SYNTAX:
                    abc.call(first,22,"kannama@gmail.com")
      * apply: first argument this value,remaining arguments provided in the form of array and the function will be called immediately
            * SYNTAX:
                    abc.apply(first,[21,'kannama@gmail.com'])
      * bind: first argument this value,remaining arguments provided individually and the function will not be called immediately. it will  create new function we have to call that function for execution
            * SYNTAX:
                    let newAbc=abc.bind(first,25,"kannama@gmail.com")
                    newAbc()
*********************************************************************************************************************
<!-- 22.01.2026 -->
<!-- new -->
* new is a keyword. it is used to creat object from constructor function or class.
* it will create empty object 
* it will assign that empty object ti this keyword
* it will return updated object after constructor function execution

<!-- 10th type of function (constructor function) -->

* it will provide blueprint for creating object.to differentiate from normal function first letter should be capital
* STNTAX:
      function abc(x,y){
        this.place=x
        this.location=y
      }
      let obj1=new abc("kamali","tvr")
***********************************************************************************************************************
<!-- 26.01.2026 -->

<!-- object -->
* it is a collection of properties.
* each property represent by key and values pairs.
* it is used to store multiple ways and it can take any data type as value.

<!-- we can create object in four ways -->
1. literal way
2. function constructor
3. class constructor
4. object constructor

------> LITERAL WAY:
            Let obj={name:"",age:""};

------> FUNCTION CONSTRUCTOR:
            function player(name,age){
              this.name=name;
              this.age=age;
            }
            let obj1=new player("msd", 34);

------> CLASS CONSTRUCTOR:
            class player{
                constructor(name,age){
                    this.name = name
                    this.age = age
                }
            }
            let obj = new player("msd",43)

-------> OBJECT CONSTRUCTOR:
            let obj = new object()
<!-- ----------------------------------------------------------- -->

<!-- Properties in object -->

    key + value = property

<!-- we can provide key in 5 ways -->
    1.identifier
    2.string
    3.number
    4.computed way
    5.symbol

    let obj ={
        name:"msd"     -----identifier
        "age":43       -----String
        1:"finisher"   -----number
        [a]:"Thala"    -----computed way
        symbol():"csk" -----symbol
    }

<!-- we can access properties in two ways. -->
    1.dot (.)    -----it should be identifier
    2.[]         -----it should be string

    syntax:
          1.obj1.name    -----dot
          2.obj1["name"] -----[]

<!-- Methods: -->
* if we store function inside object it is called method
  syntax:
       let obj = {
            greet:function(){}
            add(a,b){
                return a+b
            }
       }

<!-- ----------Primitive datatypes------------- -->
Undefined:
    if declaration is done and initialization is not done means it is undefined.
    type of undefined is undefined

null:
    intentional absence is null.type of null is object.
    
Bignint:
    it is used to handle larger number with precision(accuretly)
    we can definer bigint two ways
    1.suffix as n --------------console.log(2345454859381234n)
    2.Bigint function ----------console.log(Bigint(23445454))

symbol :
    it is used to provide unique in key in object

    syntax:
    let obj ={
        symbol(): "msd"
    }
*********************************************************************************************
<!-- 27.01.2026 -->

<!-- boolean -->
* it has two values true and false. we can defined boolean values in two ways
    1. literal way--------let a=true
    2. boolean function--------let b=boolean(5) //true

<!-- falsy value -->
      0,"",false,undefined,null,NaN

<!-- truethy values -->
      apart from this six all others are truethy values
*********************************************************************************************
<!-- 28.01.2026 -->

<!-- DMS -->
<!-- decision making -->
Boolean:
    it has two values
       1.true 
       2.false
    we can define Boolean values in two ways 
    1.literal way       -----let a = true
    2.Boolean function  -----let b = Boolean(5)//true

    Falsy values :
        0,"",false,undefined,null,NaN
    truth values :
        apart from this 6 all others are truthy values.

<!-- loops -->
Number:
    here decimal, integers, octal all are consider as numbers.
    we can define number in two ways
     1.literal way -10
     2.Number constructor --new Number(12)

String :
    here single and multiple characters are consider as String 
    we define string in 4 ways
    1.single quotes ---''
    2.double quotes ---""
    3.back ticks (Template literals) ---``
    4.string constructor --- new String("anyValue")

Template literals
    it is also known as back ticks. it is used to define string 
      1. we can provide multiline string by using ``
      2. we can perform string interpolation

String interpolation
    accessing variables or perform operation along with string is called as string interpolation by using ${}
******************************************************************************************************************
<!-- 29.01.2026 -->
<!-- methods -->
there are two types of methods
  static
  non static

static------->belongs to class or constructor function
non static-------> belongs to instance(Objects)

<!-- object static methods -->
* object.keys(refobj)------> it return array of keys
* object.values(refobj)--------> it return array of values
* object.entries(refobj)--------> it return keys and values in 2d array
* object.freeze(refobj)---------> it will freeze object that means we cannot add,delete and update properties
* object.seal(refobj)--------> it will seal object that means we cannot add,delete but we can update properties
* object.assign(target,obj1,obj2,obj3)-------> used to merge objects but all the changes will happens in targeted object
* object.isfrozen()----------> it will check weather the object is frozen or not and return boolean values
* object.issealed()----------> it will check weather the object is sealed or not and return boolean values

***NOTES***
    all freezed object are sealed but not all sealed objects are frozen

<!-- object non static methods: -->

objref.hasOwnProperty(key)------> it will check weather the property present or not and return boolean values
***********************************************************************************************************************
<!-- 04.02.2026 -->
<!-- string method -->
conversion:
  touppercase()---------> convert to uppercase
  tolowercase()----------> convert to lowercase

trim:
  trimstart()------> initial empty space will be removed
  trimend()-------> at the end empty space will be removed
  trim()----------> both the side empty space will be removed

<!-- searching methods -->
  indexof(char, starting index)-----------> return index of number of particular character, second argument is optional(element  not presence means -1 )
  lastIndexof(char, startingindex)----------> return index number but it will start from index, second argument is optional
  startwith(str, startingindex)---------> return boolean value. if the string starts with provided string it will return true
  endswith(str, startingindex)--------> return boolean. if it end with provided value it will return true
  includes(str, startingindex)----------> return boolean values. if it exists with provided value it will return true

<!-- extracting methods -->
  charAt(index)-------- returns single character
  slice(startingindex, endingindex)------return part of the string. order of argument should be same, we can provide negative index
  substring(startingIndex, endingindex)------return part of the string. order of argument not important, but not accept negative index.

<!-- othermethods -->
    concat(str1,str2)-----------return merged string
    split(breakpoint)----------convert string to array
    replace(oldstr, newstr)------replace for first old str
    replaceall(oldstr, newstr)-------replace for all old str
  
<!-- array -->
* it is an ordered collection of element and each element represent by unique index number. index array is heterogeneous.
* we create array in 3 ways:
        1.litteral way-----------let a=[]
        2.array constructor----------------let b=new Array()
        3.array static method from-----------------let c=Array.from(iterable)

<!-- array methods -->
* method will modify original array
  .pop()-----------remove the last element of an array and return that element
  .shift()-----------remove the first element of an array and returns that element(add to the last element)
  .push(arg1,arg2,arg3)------------add element at the last index and return length of the array
  .unshift(arg1,arg2,arg3)------------add element at the first index and return length of the array
  .splice(index,deletecount,arg1,arg2)---------used to remove, add, replace particular element of an array
  .reverse()-------------return reversed array
  .sort()------------return sorted array
******************************************************************************************************************************************

<!-- 05.02.2026 -->
<!-- higher order methods or iteration methods of array -->
    all the higher order methods will accept one argument that is called callback function.
    callback function will accept mostly 3 argument (element, index, array) except reduce and reduce right methods.
        .foreach()------- return type is void(undefned). mostly used for iteration         ( accept one argument call back , it accept 3 argument{element,index,array}).
        .map()------return modified new array
        .filter()--------all the condition satisfied elements return in new array
        .find()---------return first satisfied element
        .findindex()------return first satisfied element index number
        .some()---------return boolean value , if any one element satisfied condition also return true.
        .every()--------return boolean value, if all element will be satisfied condition then only returns true
        .reduce()-------return accumulator value. in the first equation ACCUMULATOR IS FIRST ELEMENT, E IS SECOND element from second equation accumulator is previous iteration return value
        .reduceright()---------same like reduce only differences is start from last index and end with 1st index.

<!-- conversion - array to string -->
    to string ------------will not argument
    join -------------it accept argument

both are used to convert array to string  ,similar to string method (indexof , lastindexof, includes, slice, concat).
*****************************************************************************************************************************
<!-- 11.02.2026 -->
<!-- timer function -->
  1. settimeout() --------------- execute once after specific delay
  2. setinterval() -------------- execute continuously at specific interval
* both will accept two arguments (callback function and timer)

* to stop settimeout we need cleartimeout function
* to stop setinterval we need clearinterval function

<!-- Dom -->
* Dom --- Document Object Model
* it is a webAPI given by brower to modify html content in scripting language
* in javascript we can access through document object.
* in dom all element of html are represent as node.

* we target html element in 6 ways:
  1. document.getElementsByTagName()------ return type is html collection to access individual element we need index number
  2. document.getElementsBylassName()------ return type is html collection to access individual element we need index number
  3. document.getElementsByName()------ return type is node list to access individual element we need index number
  4. document.queryelectorAll()------ return type is node list. it similar to css selector. we can access by index number
  5. document.querySelector()------ return type is one particular element. no need index number
  6. document.getElementsById()------ return type is one particular element. no need index number
  ********************************************************************************************************************************
<!-- 14.02.2026 -->
<!-- modifying text -->
* three ways to modified the text
    1. innerhtml-------we can modify text space event tags inside the element
    2. textcontent------we can modify text and space
    3. innertext--------we can modify only text

<!-- modifying attributes -->
* we can modified any element attribute by targetting the element and provide attribute as property
* EXAMPLE:
    src-----element.src
    id-------element.id
    type------element.type
* only for class we have to mention classname for modification

<!-- events -->
* we can add event to an element in three ways
      1. addeventlistener-------it will accept three argument event type, eventhandler and capturing value
         SYNTAX:
          myinput.addEventListener("click",()=>{},true)
      2. event as property-------we can directly event by using property
          SYNTAX:
           myinput.onkeyup=()=>{}
           mybtn.onclick=()=>{}
      3. HTML attribute---------we can provide events as an attribute to html elements
          SYNTAX:
           js---function abc(){}
           html----<button onclick="abc()"> click </button>

***********************************************************************************************************************
<!-- events type -->
* events are interaction or action happened between user and browser is called events
 1. keyboard events
 2. mouse events
 3. form events
 4. window events

***keyboard events***
    these are action or interaction done by user using keyboard
      1. keydown-----while key is going down this event will triggered
      2. keyup------while releasing the key this event will be triggered

***mouse events***
    these are action or interaction done by user using mouse
      1. click---while left click it will be triggered
      2. dblclick----while double click it will be triggered
      3. mouseover---while mouse on the element it will be triggered
      4. mouseout----while leaving from the element it will be triggered

***form events***
    these are the action or interaction happens inside form
      1. submit----while submitting the form it will be triggered
      2. reset----while reseting the form it will be triggered
      3. input---while doing any changes in the input it will be triggered immediately
      4. change---changes in the input but once changes completed it will be triggered or when it blur it will be triggered

***window events***
    while hanges in the window these events will be triggered
     1. load---when document is loaded it will be triggered
     2. beforeunload----just before document is unloaded it will be triggered like closing the tab,window navigate to other page
     3. resize---while resizing the screen it will be triggered
     4. scroll---while scrolling the screen it will be triggered

****************************************************************************************************************************************
<!-- 20.02.2026 -->
<!-- event propogation -->
* it represents how one event travels through dom tree
* it has three stages:
      capturing face ------------window to targeted element
      target face ---------reached the targeted element
      bubbling face ------------target element to window
* all the events will get triggered in bubbling face by default
* if we want to triggered in capturing face we need to provided 3rd augument has true in addeventslistener

<!-- create elements -->
* In dom we can create elements in 2 ways
      1. document.create element
      2. element object.innerHTML
* we can remove/delete elements in 2 ways 
     1. element object.remove child --------it is used for removing the child element
     2. element object.remove -----------it will remove the current element

***************************************************************************************************************************************
<!-- 23.02.2026 -->
<!-- adding element -->
* we can add elements in down in three ways.
      appendchild() ----------- it will take one argument. it will add elements as last child
      append() --------- used to add multiple elements. it will add elements as last child
      prepend() -----------  used to add multiple elements. it will add elements as first child

<!-- promise -->
* it is an object
* it will represent eventual completion or failure of asynchronous operation.
* we can create promise by using promise constructor
* This constructor will take one argument callback function
* this callback function will take two parameter
        resolve
        reject
* it has 3 stages
      pending --------- initial state neither resolve nor rejected
      fullfilled ----------- promise resolved means fulfilled
      rejected ----------- failure is rejected
*********************************************************************************************************************************
<!-- 25.02.2026 -->
<!--  -->
* we can handle promise in 2 ways
      1. then,catch,finally --------- all three will accept one callback function
          then --------- resolved or fulfilled stage
          catch -------- rejected or failure stage
          finally -------- it will be trigger either with resolve or with reject

<!-- browser storage -->
* it allow us to store user data inside browser
      1. local storage --------- data is permanent , even after closing the browser data will be there
      2. session storage ------- data will be in that tab only, if we close the browser data will be gone

<!-- common storage -->
    .getItem(key)
    .setItem(key,value)
    .removeItem(key)
    .clear()

*******************************************************************************************************************************
<!-- 05.03.2026 -->
<!-- synchronous -->
* it will block the next code execution.

<!-- asynchronous -->
* non blocking execution is called as asynchronous.

<!-- story -->
<!--  -->
javascript is single threaded language that means all the execution happens in one callstack.

<!-- callstack -->
* synchronous code will be readed and executed first (line by line)
* whenever it encounter any asynchronous operation like 
        promise
        dom event
        fetch
        timer function
* to push  asynchronous code to webapi

<!-- webApi -->
* till promise got resolve or get rejected or timer got expired or dom events get triggered there callback function will wait in webApi.
* once it get triggered it will push the callback function to callback queue.

<!-- callback queue -->
* we are 2 queue
    microtask     ----- in microtask queue promise callback function it be there
    macrotask     ----- in microtask queue domevent callback function  and timercallback function it be there


<!-- main points -->
<!-- event loop will keep on check whether callstack is empty or not -->
whenever it is empty it will take microtask queue 1st assign to callstack
when microtask  is empty it will take callback from macrotask queue  and assign to callstack


                  CALLSTACK                                            WEBAPI
synchronous     ----("hi")                                        settimeout        set interval
                                                                  domevent          fetch
asynchronous    ----set timeout (()=>{},2000)  
                ----mypromise.then (()=>{})                                     |
                                                                                |
synchronous     ----("bye")                                                     |
                                              EVENT                            CALLBACK QUEUE
                                              LOOP                    1st --microtask queue (promise callback)
                                                                      2nd --macrotask queue (domevent,timer)


<!-- destructuring -->
* it is used to exact elements from array properties from object and assign that to separate variables.
* SYNTAX
        array destructuring
             let arr = ["dog","cat","cow","rabbit","goat"]
             let [any,first] = arr
        object destructuring
            let obj = {
            product : "powder",
            branch : "ponds",
            price : 10,
            color : "whiterose"
            }
            let {product,branch,...obj2}=obj 

<!-- notes -->
* array destrucurting we can provide any name as a variable name but order should be same
* object destrucurting variable and keyname  should be name but we can provide in any order

<!-- 06.03.2026 -->
<!-- rest and spread operator -->
* both are represent by 3 dots(...)
*while declaring if we use 3 dots that is rest operation while assigning if we use...that is spread operator.

rest ----it is used to pack the elements or properties
         it is used for array destructuring object destrucutring and function it is used as parameter.

sprea----it is used to unpack the element or properties.
          it is used for copy the array, copy the object, merge array, merge object and in function it is used as arugument

<!-- copy -->
* we can copy in 4 ways
*** value copy --- all primitive values default it will do value copy
*** reference copy --- it will not copy the value it will copy the reference address.if we do changes in one object it will affect all the    refered object
                        let obj2=obj
*** shallow copy --- here first level properties will be copied the value but nested object will be refered. so if we do changes in first level
property it will not affect other object but if we do changes in nested object it will affect all the refered object.
                    we can achieve this in 2 ways
                        spread operator -- let obj2 = {..obj}
                        object.assign() -- let obj3 = object.assign({},obj)
*** deep copy --- it will create entirely new object with reference for nested object also. so if we do changes anywhere in one object it will never affect other object
                  we can achieve this in 2 ways
                        1. let obj2 = JSON.parse(JSON.stringigy(obj))
                        2. let obj3 = structuredclone(obj)


<!-- what is javascript -->
* it is a high level programming language.
* it is used to created dynamic webpages.

<!-- characteristics of js -->
* scripting language 
* interpreted language
* 


                        