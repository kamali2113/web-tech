import React from 'react'

//! 2nd way: wrap the entire component inside react.demo()
const Child = React.memo(({name}) => {
    console.log("child component Rendering!!!");
  return (
    <div>Child
        <h1>child component</h1>
    </div> 
  )
})

//! 1st way: only wrap the component name inside React.memo(componentName)
// export default React.memo(Child)

export default Child