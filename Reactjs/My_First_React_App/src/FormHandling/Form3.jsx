import React, { useState } from 'react'

const Form3 = () => {
    //! state for userData 
    const [userData,setUserData] = useState({
        username:"",
        email:"",
        gender:"",
        dob:""
    })

    //! Destructuring  the userdata
    let {username, email, gender, dob}=userData

    //! handleInputChange
    let handleInputChange = (e) => {
        let {name, value} = e.target
        setUserData({...userData, [name] : value})
    }

    //! handleSubmit
    let handleSubmit = (e) => {
        e.preventDefault()
        console.log("Userdata:" , userData);
        setUserData({
            username:"",
            email:"",
            gender:"",
            dob:""
        })
    }

  return (
    <div>Form3
        <h1>Handling Radio Input (Gender) </h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="">Username</label>
                <input type="text" name='username' id='username' className='border' onChange={handleInputChange} value={username} />
            </div>
            <div>
                <label htmlFor="">Email</label>
                <input type="text" name='email' id='email' className='border' onChange={handleInputChange} value={email}/>
            </div>
            <div>
                <label htmlFor="">Gender</label>
                <input type="radio" name='gender' id='gender'  value={"Male"} onChange={handleInputChange} checked={gender == "Male"}/>Male
                <input type="radio" name='gender' id='gender'  value={"Female"} onChange={handleInputChange}checked={gender == "Female"}/>Female
                <input type="radio" name='gender' id='gender'  value={"Others"} onChange={handleInputChange}checked={gender == "Others"}/>Others
            </div>
            <div>
                <label htmlFor="">DOB</label>
                <input type="date" name='dob' id='dob' value={dob} onChange={handleInputChange} />
            </div>
            <div>
                <button>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default Form3

