import React from 'react'

const InlineEventFunction=()=> {
  return (
    <div>InlineEventFunction
        <h1>1.inline evnt function</h1>
        <button 
        onClick={()=>{
            console.log("button is clicked!!");
            alert("Hello,how are you?");
        }}>
            Alert me
        </button>
    </div>
  )
}

export default InlineEventFunction