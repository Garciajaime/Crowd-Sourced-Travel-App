// components/CreateAccountPage.jsx
import React from "react";

function CreateAccountPage() {
  return (
    <div>
      <h1>Create Account</h1>

      <label>First Name</label>
      <input type="text" />

      <label>Last Name</label>
      <input type="text" />

      <label>Username</label>
      <input type="text" />

      <label>Password</label>
      <input type="password" />

      <label>Confirm Password</label>
      <input type="password" />

      <button>Create Account</button>
    </div>
  );
}

export default CreateAccountPage;
