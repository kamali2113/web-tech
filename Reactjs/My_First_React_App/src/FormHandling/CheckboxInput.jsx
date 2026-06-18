import React, { useState } from 'react'

const CheckboxInput = () => {
    const [formData, setFormData] = useState({
        skills: [],
    })

    let {skills} = formData

    let handleInputChange = (e) =>{
        let {name, value, checked } = e.target
        // setFormData({...formData, [name]: value})
        if(checked){
            //! add the skill into the array only if it is checked
            setFormData({
                ...formData,
                skills: [...skills, value]
            })
        }else{
            //! remove skill if it is unchecked from the array
            setFormData({
                ...formData,
                skills: skills.filter((skill)=> skill !== value)
            })
        }
    }

    let handleSubmit = (e) =>{
        e.preventDefault()
        console.log("Skills before empty array:" , formData);
        setFormData({
            skills: []
        })
        console.log("skills after empty array:" , formData);
    }
  return (
    <div>CheckboxInput
        <h1>Handling Checkbox Input Form</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor=""></label>
                <input type="checkbox" name='skills' id='skills' value={"HTML"} onChange={handleInputChange} checked = {skills.includes("HTML")} />HTML
                <input type="checkbox" name='skills' id='skills' value={"CSS"} onChange={handleInputChange} checked = {skills.includes("CSS")} />CSS
                <input type="checkbox" name='skills' id='skills' value={"JS"} onChange={handleInputChange} checked = {skills.includes("JS")} />JS
                <input type="checkbox" name='skills' id='skills' value={"REACT"} onChange={handleInputChange} checked = {skills.includes("REACT")} />REACT
                <input type="checkbox" name='skills' id='skills' value={"JAVA"} onChange={handleInputChange} checked = {skills.includes("JAVA")} />JAVA
                <input type="checkbox" name='skills' id='skills' value={"SQL"} onChange={handleInputChange} checked = {skills.includes("SQL")} />SQL
            </div>
            <div>
                <button>Submit</button>
            </div>
        </form>
    </div>
  )
}

export default CheckboxInput