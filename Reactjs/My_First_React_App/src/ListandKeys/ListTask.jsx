import React from 'react'

const ListTask = () => {
  return (
    <div>
        <h1>Dynamic List TAsk Adding Demo</h1>
        <ul>
            {todo.map((task,index)=>{
                return <li key={index}>{task}</li>
            })}
        </ul>
        <button></button>
    </div>
  )
}

export default ListTask