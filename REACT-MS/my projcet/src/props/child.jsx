import React from 'react'
//! here, props=default parameter
//* the props default parameter is used to accept all upcoming data coming from parent component to child component in teh form of object
const child = () => {
  console.log("Props:",this.props); //object
  // console.log(props.username); // john
  return (
    <>
    <h1>child</h1>
    </>
  )
}

export default child