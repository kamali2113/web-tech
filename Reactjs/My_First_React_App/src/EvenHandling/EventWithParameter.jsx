import React from 'react'

const EventWithParameter=()=> {
    //!event withn parameter function
    let launchrocket=(name)=>{
        console.log(`${name} has pressed the wrong button 🚀💥💥`);
    }
  return (
    <div>EventWithParameter
        <h1>3.event with parameter</h1>
        <button onClick={()=> launchrocket("kamali")}>launch rocket 🚀</button>
    </div>
  )
}

export default EventWithParameter