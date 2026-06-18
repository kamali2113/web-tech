import React from 'react'
//! e.preventDefault():
//* This method is used to prevent the default behaviour of the form to reload the page.
//* It will stop reloading the page after submission of the form.
//? Syntax:
//? e.preventDefault();
const PreventDefault=()=> {
    let handleform=(e)=>{
        e.preventDefault();
        console.log("form submitted successfully✅");
    }
  return (
    <div>PreventDefault
        <h1>e.preventDefault() Demo</h1>

        <form onSubmit={handleform}>
            <div>
                <label htmlFor="">Email</label>
                <input type="email" name='' id='' />
            </div>
            <br />
            <div>
                <label htmlFor="">Password</label>
                <input type="password" name='' id='' />
            </div>
            <br />
            <button>Login</button>
        </form>
    </div>
  )
}

export default PreventDefault