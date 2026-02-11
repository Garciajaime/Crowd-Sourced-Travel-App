// components/AddTripPage.jsx
import React from "react";
import FormInput from "./FormInput";

function AddTripPage() {
  return (
    <div className="form-page">
      <div className="form-box">
      <h2 className="form-header">Add New Trip</h2>
      <form className="form">
          <FormInput label="Trip Name" />
          <FormInput label="Start Date" type="date" />
          <FormInput label="End Date" type="date" />

          <button type="submit">Add Trip</button>
      </form>
    </div>
    </div>
  );
}

export default AddTripPage;
