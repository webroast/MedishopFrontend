import React, { useState } from 'react';
import '../CSS/Login.css';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/users/login",
        null,
        {
          params: {
            email: email,
            password: password
          }
        }
      );

      console.log("=== FULL BACKEND RESPONSE DATA ===");
      console.log(response.data);

      const data = response.data;

      // Extract role by checking ALL common Spring Boot naming conventions
      let extractedRole = 
        data.role?.roleName ||
        data.role?.name ||
        data.role ||
        data.roleName ||
        data.userRole ||
        (Array.isArray(data.authorities) ? data.authorities[0]?.authority : "") ||
        (Array.isArray(data.roles) ? data.roles[0]?.name || data.roles[0] : "") ||
        "";

      const normalizedRole = String(extractedRole).toUpperCase().trim();
      console.log("Extracted Role String:", normalizedRole);

      // Save user details to localStorage
      localStorage.setItem("user", JSON.stringify({
        id: data.id,
        role: normalizedRole,
        user: data
      }));

      window.dispatchEvent(new Event("storage"));

      // Check if role contains ADMIN
      const isAdmin = normalizedRole.includes("ADMIN");

      if (isAdmin) {
        alert("Welcome Admin! Redirecting to Admin Dashboard...");
        navigate("/admindashboard", { replace: true });
      } else {
        alert("Login Successful!");
        const from = location.state?.from?.pathname;
        if (from && from !== "/login") {
          navigate(from, { replace: true });
        } else {
          navigate("/userdashboard", { replace: true });
        }
      }

    } catch (error) {
      console.error("Login Error:", error);
      if (error.response) {
        alert(typeof error.response.data === 'string' ? error.response.data : "Invalid Credentials");
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div className="mainc p-5">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 text-light mb-4 mb-md-0">
            <h4 className="form-heading text-center display-4 fw-bold">For Great Experience Please Login</h4>
            <hr className="opacity-50" />
            <p className="para1 fs-small text-center fw-lighter">
              Login to your account to continue viewing our latest collection. 
              We're glad to see you again!
            </p>
            <p className="fw-bold text-center">
              Don't have an account yet? Registering is quick and easy.
            </p>
            <hr className="w-75 mx-auto opacity-10" />
          </div>

          <div className="col-md-6">
            <div className="formcontainer p-3">
              <div className="logo1">
                <span className="d-block text-end fw-bold fs-3" style={{ color: '#0a30ef' }}>
                  <i className="fa-solid fa-heart-pulse"></i>
                  Medi<span style={{ color: '#1fef95' }}>Shop</span>
                </span>
              </div>
              <h1 className="loginHeading text-light fw-lighter pb-4">
                Login <i className="fa-solid fa-arrow-right-to-bracket"></i>
              </h1>
              
              <form className="text-start loginform" onSubmit={handleSubmit}>
                <div className="form-floating mb-2">
                  <input 
                    type="email" 
                    className="form-control login-input" 
                    id="floatingEmail" 
                    placeholder="Enter Email" 
                    required
                    value={email} 
                    onChange={(e) => setemail(e.target.value)} 
                  />
                  <label htmlFor="floatingEmail" className="text-light fs-small fw-medium">Enter Email</label>
                </div>

                <div className="form-floating mb-3">
                  <input 
                    type="password" 
                    className="form-control login-input" 
                    id="floatingPassword" 
                    placeholder="Password" 
                    required
                    value={password}
                    onChange={(e) => setpassword(e.target.value)} 
                  />
                  <label htmlFor="floatingPassword" className="text-light fs-small fw-medium">Enter Password</label>
                </div>

                <div className="form-check mb-3">
                  <input className="form-check-input login-checkbox login-checkboxx" type="checkbox" id="rememberMe" />
                  <label className="text-light form-check-label" htmlFor="rememberMe">Remember me</label>
                </div>
                
                <label className="text-light fs-small form-register-label fw-semibold text-center d-block">
                  If You Do Not Have Account <a href="/register">Register Here</a>
                </label>

                <div className="text-center">
                  <button type="submit" className="btn btn-primary px-5 mt-3 fw-bold login-submit">Submit</button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;