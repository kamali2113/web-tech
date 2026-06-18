import React from "react";
import { createRoot } from "react-dom/client"
import { Component } from "react";
import  MyFunComp  from "./ProperFun";
import MyClassComp from "./ProperClass";
// function MyComponent(){
//     return <div>
//         <h1>My First Component by using react</h1>
//     </div>
// }

// function MyForm(){
//     return <div>
//         <div id="container">
//             <form id="myform">
//                 <label htmlFor="">username</label><br />
//                 <input type="text" placeholder="Enter the username"/><br />
//                 <label htmlFor="">password</label><br />
//                 <input type="password" placeholder="Enter the password"/><br />
//                 <button>login</button>
//             </form>
//         </div>
//     </div>
// }

// class MyClassBasedComponent extends Component{
//     render(){
//         return <div>
//             <h1>I am class based Component</h1>
//         </div>
//     }
// }

// class MyClassBasedForm extends Component{
//     render(){
//         return <div>
//             <form action="">
//                 <h3>I am Class Based Form</h3>
//                 <label htmlFor="">username</label><br />
//                 <input type="text" placeholder="Enter the username"/><br />
//                 <label htmlFor="">password</label><br />
//                 <input type="password" placeholder="Enter the password"/><br />
//                 <button>login</button>
//             </form>
//         </div>
//     }
// }

createRoot(document.getElementById("root")).render(
    <>
        {/* <MyComponent/>
        <MyForm/>
        <MyClassBasedComponent/>
        <MyClassBasedForm/> */}
        <MyFunComp/>
        <MyClassComp/>
    </>
)