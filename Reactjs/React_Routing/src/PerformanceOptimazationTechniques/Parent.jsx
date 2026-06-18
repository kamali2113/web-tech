import React, { useState } from 'react'
import Child from './Child';

const Parent = () => {
    const [count, setCount] = useState(0)
    console.log("Parent component Rendering !!!");
  return (
    <div>Parent
        <h1>parent component</h1>
        <button onClick={()=>setCount (count+1)}>Count-{count}</button>
        <hr />
        <Child name={"john"}/>
    </div>
  )
}

export default Parent