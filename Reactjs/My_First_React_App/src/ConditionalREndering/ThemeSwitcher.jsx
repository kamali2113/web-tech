import React, { useState } from 'react'

const ThemeSwitcher=()=> {
    const [theme, setTheme] = useState(true)

    let themeToggle = ()=>{
        setTheme(!theme)
    }

  return (
    <div 
    style={{
        width: "100%",
        height: "100vh",
        backgroundColor: theme == true ? "white" : "black",
        color: theme == true ? "black" : "white",
    }}
    >ThemeSwitcher
        <h1>dark and light theme demo by using ternary operator</h1>
        <h2>{theme == true ? "light theme 🌕" : "dark theme 🌑"}</h2>
        <button onClick={themeToggle}>switch to {theme == true ? "dark" : "light"}</button>
    </div>
  )
}

export default ThemeSwitcher