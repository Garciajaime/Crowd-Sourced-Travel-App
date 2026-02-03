// components/CreateAccountPage.jsx
import React from "react";

function CreateAccountPage() {
   return (
    <div className="create-account-page">
      <div className="create-account-box">
        <h2 className="create-account-header">New Here? Create Account</h2>
        <form className="create-account-form">
          <label>First Name</label>
          <input type="text" placeholder="Enter first name" />
          
          <label>Last Name</label>
          <input type="text" placeholder="Enter last name" />
          
          <label>Username</label>
          <input type="text" placeholder="Enter username" />
          
          <label>Password</label>
          <input type="password" placeholder="Enter password" />
          
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccountPage;
  