import React from 'react'
//* before return keyword
//* we can't use inside the jsx

const IfElseRendering = () => {
  let isHungry = true;

  if (isHungry){
    return <h1>go and eat🍽️</h1>
  }else{
    return <h1>go and sleep well🛏️</h1>
  }
}

export default IfElseRendering