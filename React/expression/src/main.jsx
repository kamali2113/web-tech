import React from "react";
import { createRoot } from "react-dom/client"

let myName = "John"
let address = "Madurai"
let mobile = 9837745345
let ipl = ["csk","MI","RCB"]
let obj = {
    name:"john",
    age:25,
}

createRoot(document.getElementById("root")).render(
    <>
        <h1>My name is {myName}</h1>
        <h2>I am from {address}</h2>
        <h2>My mobile no : {mobile}</h2>
        <h2>IPL teams {ipl.join(" ")}</h2>
        {/* <h2>The Object {obj}</h2> // Error */}
        <h3>we can't declare variable inside the expression 
            but we can access variable
        </h3>
        <h3>we can't use if else or switch case for decision
            making statement but we can use ternory operator
            {4%2==0 ? " Even ":" Odd "}
        </h3>
        <h3>we cant use for and while loop for iteration. we
            need to use map method for iterate
        </h3>
        <ul>
            {ipl.map((e,i,a)=>{
                return <li> {e} </li>
            })}
        </ul>
        <h3>Only IIFE allowed to declare and call inside expression</h3>
        <h3> {(function(){
                return <a href="">I am from IIFE</a>
                }()
              )}
        </h3>
    </>
)