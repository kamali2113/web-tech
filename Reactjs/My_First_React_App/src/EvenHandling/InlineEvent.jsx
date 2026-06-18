import React from 'react'

const InlineEvent = () => {
    let handleclick=(event)=>{
        console.log(event);
        console.log(event.nativeevent);
    }
  return (
    <div>InlineEvent
        <h1>Inline event</h1>
        <button onClick={handleclick}>click</button>
    </div>
  )
}

export default InlineEvent