// components/CreateAccountPage.jsx
import React from "react";
import FormInput from "./FormInput";
import { useNavigate } from "react-router-dom";

const createAccountURL = "http://localhost:3001/create-account"

function CreateAccountPage() {
  const navigate = useNavigate(); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Create Form Data to extract form elements
    const formData = new FormData(e.target);

    try {
      const response = await fetch(createAccountURL, {
        method: "POST",
        body: formData,
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }

    navigate('/');
  };

  return (
   <div className="form-page">
     <div className="form-box">
       <h2 className="form-header">New Here? Create Account</h2>
       <form className="form" onSubmit={handleSubmit}>
         <FormInput inputName="firstName" label="First Name" placeholder="Enter first name" />
         <FormInput inputName="lastName" label="Last Name" placeholder="Enter last name" />
         <FormInput inputName="email" label="email" placeholder="Enter email" />
         <FormInput inputName="password" label="Password" type="password" placeholder="Enter password" />
         
         <button type="submit">Submit</button>
       </form>
     </div>
   </div>
 );
}

export default CreateAccountPage;
  