// components/CreateAccountPage.jsx
import React from "react";
import FormInput from "./FormInput";

function CreateAccountPage() {
   return (
    <div className="form-page">
      <div className="form-box">
        <h2 className="form-header">New Here? Create Account</h2>
        <form className="form">
          <FormInput label="First Name" placeholder="Enter first name" />
          <FormInput label="Last Name" placeholder="Enter last name" />
          <FormInput label="Username" placeholder="Enter username" />
          <FormInput label="Password" type="password" placeholder="Enter password" />
          
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccountPage;
  