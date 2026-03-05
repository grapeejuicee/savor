import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react'
import './Login.css'

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault(); 
    if (email === "user@example.com" && password === "1234") {
      setIsLoggedIn(true);
      navigate("/profile");
    } else {
      setError("Invalid credentials!");
    }
  }

  return (
    <div className='loginpage'>
      <h2>Login</h2>
      <form onSubmit={handleLogin} className='inputgroup'>
        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit">Login</button> 
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      <p className='noaccount'>Don't have an account? <Link to="/signup">Sign up</Link></p>
    </div>
  )
}

export default Login;
