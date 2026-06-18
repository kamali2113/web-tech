import React, {useState} from 'react'

const Form2 = () => {
    //! state for formData
    const[formData,setFormData] = useState ({
        username: "",
        email: "",
        password: "",
        confirmpassword: "",
    })

    //! handleInputChange
    const handleInputChange = (e) =>{
        let{name, value} = e.target
        setFormData({name:value})
    }

    //! handleSubmit
    const handleSubmit =(e) =>{
        e.preventDefault();
        console.log("Form Submitted✅");
        console.log("FormData:", formData);
    }
  return (
    <div>
        <form action="">
            <div>
                <label htmlFor="">Username</label>
                <input type="text" name='username' id='username' className='border' onChange={handleInputChange} value={formData.username}/>
            </div>
            <div>
                <label htmlFor="">Email</label>
                <input type="text" name='email' id='email' className='border' onChange={handleInputChange}/>
            </div>
            <div>
                <label htmlFor="">Password</label>
                <input type="password" name='password' id='password' className='border' onChange={handleInputChange}/>
            </div>
            <div>
                <label htmlFor="">ConfirmPassword</label>
                <input type="text" name='confirmpassword' id='confirmpassword' className='border' onChange={handleInputChange} />
            </div>
            <div>
                <button onClick={handleSubmit} className='border'>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default Form2