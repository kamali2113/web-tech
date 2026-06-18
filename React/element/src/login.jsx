

import React, { useState } from 'react'

const login = () => {

    const[username,setUsername] = useState("")
    const[password,setPassword] = useState("")

    const handleLogin = (e) =>{
        e.preventDefault()

    if (username == "kamali" && password == "123"){
        alert("Login successfully")
    }else{
        alert("Invalid username or password")
    }
    }


  return (
    <div>
        <h1>Login Page</h1>
        <form onSubmit={handleLogin}>
            <input type="text" placeholder='username'
            value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type='submit'>login</button>
        </form>
    </div>
  )
}

export default login