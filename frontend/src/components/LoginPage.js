// components/LoginPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Travel Application</h1>
        <label>Username</label>
        <input type="text" />
        <label>Password</label>
        <input type="password" />
        <button onClick={() => navigate('/search-results')}>Log In</button>
        <p>New here?</p>
        <button onClick={() => navigate('/create-account')}>Create Account</button>
      </div>
    </div>
  );
}

export default LoginPage;
