import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeProvider'

const Navbar = () => {
    //! step-3 consume or use the context
    let data = useContext(ThemeContext)
    console.log("Data:", data);

    let{theme, toggleTheme} = data
  return (
    <div className={`w-full h-20 ${theme? "bg-black text-white border-b-2 border-b-white":" bg-yellow-300"} flex justify-between items-center px-10 shadow-xl`}>Navbar
        <aside>
            <h1 className='text-2xl font-extrabold'>Navbar component</h1>
            <h2>{theme? "Dark" : "Light"} Theme </h2>
        </aside>
        <nav>
            <button onClick ={toggleTheme} className={`bg-white ${theme? "text-red-600" : "text-black"} px-8 py-2 rounded text-lg font-semibold cursor-pointer`}> {theme? "Dark" : "Light"}</button>
        </nav>
    </div>
  )
}

export default Navbar