// components/LoginPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import LoginButton from "./LoginButton";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Travel Application</h1>
        <LoginButton />
        <p>New here?</p>
        <button onClick={() => navigate('/create-account')}>Create Account</button>
      </div>
    </div>
  );
}

export default LoginPage;
