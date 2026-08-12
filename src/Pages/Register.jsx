import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../CSS/Register.css';
import GoogleLogo from '../Images/GoogleLogo.png';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
    
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [contact, setcontact] = useState("");
  const [gender, setgender] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const users = {
      fullName: fullName,
      email: email,
      password: password,
      contact: contact,
      gender: gender,
      role: "USER",
      active: true
    };

    try {
      console.log(users);
      
      const response = await axios.post(
        "http://localhost:8080/users/add",
        users
      );
      console.log(response.data);

      alert('Registered successfully');

      setfullName("");
      setemail("");
      setpassword("");
      setcontact("");
      setgender("");

      // Redirect user to login page
      navigate('/Login');

    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data);
      }
    }
  };

  return (
    <>
      <div className="container1 border container-fluid mb-2">
        <div className="p-5 row align-items-center shadow-sm rounded overflow-hidden">
          <div className="container2 border mx-auto my-auto col-md-5 p-4 bg-transparent">
            <div className="logo1">
              <span className="d-block text-end fw-bold fs-3" style={{ color: '#0a30ef' }}>
                <i className="fa-solid fa-heart-pulse"></i>
                Medi<span style={{ color: '#1fef95' }}>Shop</span>
              </span>
            </div>
            <h2 className="heading1 text-light text-center mb-4">Register Now</h2>
            <p className="text-center fs small fw-bolder text-muted">You may use social sites for a more fluid experience</p>
            
            <button className="btn btn-outline-secondary w-100 mb-3 p-2 text-light">
              Register with Google <img className="google-logo mb-1" src={GoogleLogo} alt="" />
            </button>
            
            <p className="text-center text-light">or Register using your details</p>

            <center><hr className="justify-content-center text-light opacity-50 w-75" /></center>
            
            <label className="text-center text-light d-block fw-bold form-label">Full Name</label>
            <input 
              type="text" 
              className="text-center form-control mb-3 bg-transparent text-light transparent-input" 
              required
              placeholder="Enter your full name" 
              value={fullName}
              onChange={(e) => setfullName(e.target.value)}
            />

            <label className="text-center text-light d-block fw-bold form-label">Email</label>
            <input 
              type="email" 
              className="text-center form-control mb-3 bg-transparent text-light transparent-input" 
              placeholder="jophndoe@gmail.com"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            />

            <label className="text-center text-light d-block fw-bold form-label">Password</label>
            <input 
              type="password" 
              className="text-center form-control mb-3 bg-transparent text-light transparent-input" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />

            <label className="text-center text-light d-block fw-bold form-label">Contact Number</label>
            <input 
              type="text" 
              className="text-center form-control mb-3 bg-transparent text-light transparent-input" 
              placeholder="+91-00-0000-0000" 
              maxLength="10" 
              value={contact}
              onChange={(e) => setcontact(e.target.value)}
            />

            <label className="text-center text-light d-block fw-bold form-label">Gender</label>
            <select 
              className="text-center form-control mb-3 bg-transparent text-light transparent-input" 
              value={gender}
              onChange={(e) => setgender(e.target.value)}
            >
              <option value="" disabled className="text-dark">Select Gender</option>
              <option value="Male" className="text-dark">Male</option>
              <option value="Female" className="text-dark">Female</option>
              <option value="Other" className="text-dark">Other</option>
            </select>

            <div className="form-check d-flex align-items-center mb-3">
              <input className="form-check-input me-2 transparent login-input" type="checkbox" id="rememberMe" />
              <label className="text-light fs small form-check-label" htmlFor="rememberMe">Get Updates in Whatsapp</label>  
              <i className="fa-brands fa-whatsapp"></i>
            </div>
            
            <button className="btn btn-primary w-100" onClick={handleSubmit}>Create account</button>
            
            <p className="mt-3 text-center text-light">Already have an account? <a href="/Login">Log In</a></p>
          </div>

          <div className="col-md-6 p-0 mb-4 d-inline d-md-block">
            <p className="Registerform-quote text-center text-light fw-bold">"Your health, delivered—because every dose deserves to reach you on time."</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register;