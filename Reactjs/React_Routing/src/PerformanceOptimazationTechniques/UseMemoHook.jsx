import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
    const[count,setCount] = useState(0)
    const [text, setText] = useState("")
    console.log("Text:", text);

    //! heavy logic
    const expensiveCalculation = (num) =>{
        console.log("Calculation is Running....");
        return num*1000;
    }

    // const result = expensiveCalculation(count)

    let result=useMemo (()=>{
        return expensiveCalculation(count)
    },[count])

  return (
    <div>USeMemoHook
        <h1>useMemo() Hook Demo</h1>
        <button onClick={()=> setCount(count+1)}>Count-{count}</button>
        <hr />
        <h1>Result:{result}</h1>
        <input type="text" onChange={()=> setText(text)} className='border' />
    </div>
  )
}

export default UseMemoHook