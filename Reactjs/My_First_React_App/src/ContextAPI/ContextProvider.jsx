import React, { createContext } from 'react'
import User1 from './User1'

//! step-1 : create a context
export let UserContext = createContext(null)
// console.log(UserContext); // object{consumer, provider}

const ContextProvider = () => {
    let userData = {
        name:"john",
        role:"admin",
        access:["read", "write", "permission"],
        noOfsystem:2,
    }

    //! step-2: provide the context by using usercontext
  return( <UserContext.Provider value={userData}>
    <User1 />
  </UserContext.Provider>
  )
}

export default ContextProvider
export  {User1}