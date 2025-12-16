import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/users/login',{email,password})
    .then((response)=>{
     
        localStorage.setItem('token',response.data.token);
        
        response.data.token?navigate("/dashboard"):"";
      
    })
    .catch((error)=>{
        console.error('Error submitting data:',error)
        alert("Email or password is not correct");
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: '400px' }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Email address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {/* <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div> */}
          
       <div className="mb-3">
  <label>Password</label>
  <div className="position-relative">
    <input
      type={showPassword ? "text" : "password"}
      className="form-control"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
    <i
      className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: "absolute",
        top: "50%",
        right: "10px",
        transform: "translateY(-50%)",
        cursor: "pointer",
        fontSize: "18px",
        color: "gray",
      }}
    ></i>
  </div>
</div>


          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
   <div className="mt-3">
         <center><Link to={'/Signup'}>Create your Account/Signup</Link></center> 
         </div>
        </form>
      </div>


    </div>
  );
}

export default Login;