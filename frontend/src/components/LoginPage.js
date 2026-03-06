// Citations
// Auth0 Redirect
// Based on: https://auth0.com/docs/quickstart/spa/react

// components/LoginPage.jsx
import React from "react";
import LoginButton from "./LoginButton";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";


function LoginPage() {
  const navigate = useNavigate();
  const { loginWithRedirect } = useAuth0();
  // Redirect to Auth0 Signup Page
  const signup = () =>
    loginWithRedirect({ authorizationParams: { screen_hint: "signup" } });
  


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
