import React from 'react'
//* we can use inside jsx

const TernaryOperator=()=> {
    let isLoggedIn = false;
  return (
    <div>
        <h1>TernaryOperator</h1>
        {isLoggedIn == true ? (<h1>welcome back user!</h1>): (<h1>go and register yourself</h1>)}
    </div>
  )
}

export default TernaryOperator