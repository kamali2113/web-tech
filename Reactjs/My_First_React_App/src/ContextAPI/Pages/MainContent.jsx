import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeProvider'

const MainContent = () => {
    let{theme}=useContext(ThemeContext)

  return (
    <div className='w-full h-125 flex justify-center items-center'>MainContent
        <aside className={`w-1/4 h-full ${theme ? "bg-black text-white border border-white" : " bg-blue-300"} flex justify-center items-center`}>
            <h1 className='text-2xl font-semibold'>sidebar</h1>
        </aside>
        <section className='w-3/4 h-full bg-red-300 flex justify-center items-center'>
            <h1 className='text-3xl font-semibold'>main context</h1>
        </section>
    </div>
  )
}

export default MainContent