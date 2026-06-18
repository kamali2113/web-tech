import React,{useContext} from 'react'
import { UserContext } from './ContextProvider';

//! useContext () Hook:
//* the useContext() hook is used to access the data from the global context provider
//* and it will accept the context object reference
//* the return type of useContext() is object

const User1 = () => {
    //! step-3: use or consume the context/data
    let dataComingFromContext = useContext(UserContext)
    console.log("Data From Context", dataComingFromContext);

    //! Destructure
    let {name, role, access, noOfsystem} = dataComingFromContext

  return (
    <div>User1
        <h1>User Data</h1>
        <p>Name: <strong>{name}</strong></p>
        <p>Role: <strong>{role}</strong></p>
        <p>No.of.system: <button>{noOfsystem}</button></p>
        <ol>
            {access.map((value, index)=>{
                return <li key={index}>{value}</li>
            })}
        </ol>
    </div>
  )
}

export default User1