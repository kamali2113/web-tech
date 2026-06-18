import React, { Children, createContext, useState } from 'react'

//! step-1: create a context for theme
export let ThemeContext = createContext(null)

const ThemeProvider = ({Children}) => {

    //!Theme logic
    let [theme, setTheme] = useState(false)

    //!toggleTheme function
    let toggleTheme = () =>{
        setTheme(!theme)
    }

    //!step-2: provide the context
  return (
    <ThemeContext.Provider value={{}}>
        {Children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider