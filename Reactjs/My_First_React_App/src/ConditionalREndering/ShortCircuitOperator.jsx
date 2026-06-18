import React from 'react'

const ShortCircuitOperator = () => {
    let heros = ["prabhas", "vijay", "nani", "pradeep R", "ajith"]
  return (
    <div>ShortCircuitOperator
        <h1>conditional randering by using short circuit operator(&&)</h1>
        {heros.length > 0 && (
            <ul>
                {heros.map((hero, index) =>{
                    return <li key = {index} > {hero} </li>
                })}
            </ul>
        )}
    </div>
  )
}

export default ShortCircuitOperator