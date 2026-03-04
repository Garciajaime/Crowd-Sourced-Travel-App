// components/CreateAccountPage.jsx
import React from "react";

const createAccountURL = "http://localhost:3001/create-account"

function CreateAccountPage() {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      const response = await fetch(createAccountURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-page">
      <div className="form-box">
        <h2 className="form-header">New Here? Create Account</h2>

        <form onSubmit={handleSubmit}>
          <label>First Name</label>
          <input name="firstName" placeholder="Enter first name" />

          <label>Last Name</label>
          <input name="lastName" placeholder="Enter last name" />

          <label>Username</label>
          <input name="email" placeholder="Enter email" />

          <label>Password</label>
          <input name="password" type="password" placeholder="Enter password" />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccountPage;
  