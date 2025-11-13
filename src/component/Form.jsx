import React, { useState } from 'react'


function Form() {

    const [name,setName]=useState("")
    const [password,setPassword]=useState("")
  
function handleSubmit(e){
    e.preventDefault()//stoping reloading the page
    // console.log("working....")
    console.log("Form Submitted");
    console.log("Username:",name,"Password:",password);
}
  return (
    <>

      <h1>Form in React</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input onChange={(e)=>setName(e.target.value)} type='text'></input><br></br>
        <label>Password:</label>
        <input onChange={(e)=>setPassword(e.target.value)} type='password'></input><br></br>
        <button type='submit'>Login</button>
      </form>
    </>
  )
}

export default Form
