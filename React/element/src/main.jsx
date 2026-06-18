import React from "react";
import ReactDOM from "react-dom/client"

// let a=React.createElement("h1",{id:"myh1", title:"my react h1"},"i am react element")

// ReactDOM.createRoot(document.getElementById("root")).render(
    // <h1>first react element</h1>
    // )
    
    // let b = React.createElement("p",{id:"p1", title:"iam para"},"iam from para")

    // let myInput = React.createElement("input",{type:"password",placeholder:"enter password"})

    // let myh1byjsx = <h1 id="myh1" title="iam from jsx">iam h1 by jsx</h1>

    ReactDOM.createRoot(document.getElementById("root")).render(<div>
        <h1>my h1</h1>
        <h2>my h2</h2>
        <label htmlFor="" className="user"></label>
        <br />
        <hr />
        <input type="text" />
    </div>)
