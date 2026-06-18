import { useState } from "react";
import React from 'react'
import toast from 'react-hot-toast'
import { FaUser } from 'react-icons/fa'
import { FaLock } from 'react-icons/fa'

const ToggleAndNotify = () => {
    let [showPassword, setShowPassword] = useState (false);
    let togglePassword = () =>{
    setShowPassword(!showPassword);
}
    let handleSubmit = (e)=>{
        e.preventDefault()
        // alert("Form Submitted Successfully")
        // toast.success("Form submitted Successfully")
        toast.error("Something went wrong")
    }
  return (
    <div className='w-full h-screen flex flex-col justify-center items-center gap-10'>
        <h1 className='text-3xl font-semibold '>Password Toggle and Notifications Demo</h1>
        <form action="" className='bg-indigo-600 w-1/4 px-8 py-10 shadow-2xl rounded-lg flex flex-col gap-5' onSubmit={handleSubmit}>
            <div className='w-full flex flex-col gap-2 relative'>
                <label htmlFor="" className='text-white text-lg'>Username</label>
                <input type="text" className='block outline-none px-3 py-2 border border-white rounded text-white caret-white pl-8'/>
                <span className='text-white text-lg absolute top-12 left-2'>
                    <FaUser />
                </span>
            </div>
            <div className='w-full flex flex-col gap-2 relative'>
                <label htmlFor="" className='text-white text-lg'>Password</label>
                <input type="password" className='block outline-none px-3 py-2 border border-white rounded text-white caret-white pl-8'/>
                <span className='text-white text-lg absolute top-12 left-2'>
                    <FaLock/>
                </span>
            </div>
            <div className='w-full flex justify-center items-center'> 
                <button className='bg-white text-indigo-600 text-lg font-semibold cursor-pointer rounded-xl w-full p-2'>Login User</button>
            </div>
        </form>
    </div>
  )
}

export default ToggleAndNotify
