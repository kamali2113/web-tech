import React from 'react'

const StudentForm2 = () => {
    //! if type is checkbox
    if(type === "checkbox"){
        if(checked){
            //* add the skill if it is checked
            setFormData({
                ...FormData,
                skills: [...skills,value]
            })
        }else{
            //* Remove the skill if it is unchecked
            setFormData({
                ...FormData,
                skills: skills.filter((skill) => skill !==value)
            })
        }
    }else{
        //! for the rest of the input fields
        setFormData({
            ...FormData,
            [name] :value
        })
    }
  return (
   <div>StudentForm2

        <div>

            <h1> Job Application Form </h1>

        </div>

        <form action="">

            <div>

                <label htmlFor="">FirstName</label>

                <input type="text" name='firstname' id='firstname'/>

            </div>

            <div>

                <label htmlFor="">LastName</label>

                <input type="text" name='lastname' id='lastname'/>

            </div>

            <div>

                <label htmlFor="">Email</label>

                <input type="email" name='email' id='email'/>

            </div>

            <div>

                <label htmlFor="">Password</label>

                <input type="password" name='password' id='password'/>

            </div>

            <div>

                <label htmlFor="">ConfirmPAssword</label>

                <input type="password" name='confirmpassword' id='confirmpassword'/>

            </div>

            <div>

                <label htmlFor="">PhoneNumber</label>

                <input type="tel" name='phonenumber' id='phonenumber'/>

            </div>

            <div>

                <label htmlFor="">Gender</label>

                <input type="radio" name='gender' id='gender'/> Male

                <input type="radio" name='gender' id='gender'/> Female

                <input type="radio" name='gender' id='gender'/> Others

            </div>

            <div>

                <label htmlFor="">DOB</label>

                <input type="date" name='dob' id='dob'/>

            </div>

            <div>

                <label htmlFor="">Skills</label>

                <input type="checkbox" name='skill' id='skill'/>HTML

                <input type="checkbox" name='skill' id='skill'/>CSS

                <input type="checkbox" name='skill' id='skill'/>JS

                <input type="checkbox" name='skill' id='skill'/>REACT

                <input type="checkbox" name='skill' id='skill'/>JAVA

                <input type="checkbox" name='skill' id='skill'/>SQL

            </div>

            <div>

                <label htmlFor="">City</label>

                <select name="city" id="city"></select>

                <option value="">

                    --Select your city--

                </option>

                <option value="Chennai">Chennai</option>

                <option value="Kerala">Kerala</option>

                <option value="Kochi">Kochi</option>

                <option value="Goa">Goa</option>

                <option value="Iceland">Iceland</option>

            </div>

            <div>

                <label htmlFor="">Address</label>



            </div>

        </form>

    </div>

  )

}

export default StudentForm2