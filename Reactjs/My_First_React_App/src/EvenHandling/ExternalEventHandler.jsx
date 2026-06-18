import React from 'react'

const ExternalEventHandler=()=> {
    //! seperate event handler function
    let greetuser=()=>{
        console.log("iam learning reactjs");
    }
  return (
    <div>ExternalEventHandler
        <h1>2.external event handler function</h1>
        <button onClick = {greetuser}>greet me</button>
    </div>
  )
}

export default ExternalEventHandler