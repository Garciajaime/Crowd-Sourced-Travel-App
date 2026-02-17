// components/EditExperiencePage.jsx

import React from "react";
import FormInput from "./FormInput";

function EditExperiencePage() {
  return (
    <div className="form-page">
      <div className="form-box">

        <h2 className="form-header">Edit Experience</h2>

        <form className="form">

          <FormInput label="Title" placeholder="Title" />

          <FormInput label="Date / Time" type="datetime-local" />

          <label>Description</label>
          <textarea />

          <FormInput label="Latitude" type="number" />

          <FormInput label="Longitude" type="number" />

          <label>Image</label>
          <input type="file" />

          <label>Rating (1-5)</label>
          <input type="number" min="1" max="5" />

          <button type="submit">Save Changes</button>

        </form>

      </div>
    </div>
  );
}

export default EditExperiencePage;
