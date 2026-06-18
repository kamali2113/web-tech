import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeProvider'

function Footer() {
    let {theme} = useContext(ThemeContext)
  return (
    <div className={`w-full h-[calc(100vh-580px)] ${theme? "bg-black text-white border border-white": "bg-teal-300"} flex justify-center items-center`}>
        <h1 className='text-2xl font-semibold'>footer</h1>
    </div>
  )
}

export default Footer