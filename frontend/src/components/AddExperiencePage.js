// components/AddExperiencePage.jsx
import React from "react";

function AddExperiencePage() {
  return (
    <div>
      <h1>Add New Experience</h1>

      <label>Trip</label>
      <input type="text" />

      <label>Title</label>
      <input type="text" />

      <label>Date / Time</label>
      <input type="datetime-local" />

      <label>Description</label>
      <textarea />

      <label>Latitude</label>
      <input type="number" step="any" />

      <label>Longitude</label>
      <input type="number" step="any" />

      <label>Attach Image</label>
      <input type="file" />

      <label>Rating (1–5)</label>
      <input type="number" min="1" max="5" />

      <button>Add Experience</button>
    </div>
  );
}

export default AddExperiencePage;
