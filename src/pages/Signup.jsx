import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react'
import './Signup.css'

const Signup = () => {
  const navigate = useNavigate();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = (e) =>{
    e.preventDefault();

    if((name && email) && password){
      navigate("/profile");
    }
    else{
      setError("Pls fill the entire form");
    }
  }

  return (
    <div className='signuppage'>
      <h2>Sign up</h2>
      <form onSubmit={handleSubmit}>

        <input type='text' value={name} onChange = {(e)=>{setName(e.target.value)}} placeholder='Name' required/>

        <br/>

        <input type='email' value={email} onChange = {(e)=>{setEmail(e.target.value)}} placeholder='Email' required/>

        <br/>

        <input type='password' value={password} onChange = {(e) => {setPassword(e.target.value)}} placeholder='Password' required/>

        <br/>

        <button type='submit'>Sign up</button>

        
      </form>

      {error && <p style={{color:"red"}}>{error}</p>}

      <p className='haveaccount'>Already have an account?<Link to='/login'> Login</Link></p>
    </div>
  )
}

export default Signup