import React, { useRef } from 'react'


function Form2() {

    //useRef is used 
    const nameRef = useRef(null)
    const passRef = useRef(null)


function handleSubmit(e){
    e.preventDefault()//stoping reloading the page
    // console.log("working....")
    console.log("Form2 Submitted");
    let username=nameRef.current.value
    let password=passRef.current.value
    console.log("login Details:",username,password);

  
}
  return (
    <>

      <h1>Form in React</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type='text' ref={nameRef}></input><br></br>
        <label>Password:</label>
        <input type='password' ref={passRef}></input><br></br>
        <button type='submit'>Login</button>
      </form>
    </>
  )
}

export default Form2
