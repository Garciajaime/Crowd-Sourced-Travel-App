// components/LoginPage.jsx
import React from "react";

function LoginPage() {
  return (
    <div>
      <h1>Travel Application</h1>

      <label>Username</label>
      <input type="text" />

      <label>Password</label>
      <input type="password" />

      <button>Log In</button>

      <p>New here?</p>
      <button>Create Account</button>
    </div>
  );
}

export default LoginPage;
