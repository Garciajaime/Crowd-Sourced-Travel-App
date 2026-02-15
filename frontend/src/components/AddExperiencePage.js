import React from "react";
import { useNavigate } from 'react-router-dom';

function AddExperiencePage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/search-results');
  };

  return (
    <div className="add-experience-page">
      <div className="add-experience-box">
        <h1>Add New Experience</h1>
        <form onSubmit={handleSubmit}>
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
          <button type="submit">Add Experience</button>
        </form>
      </div>
    </div>
  );
}

export default AddExperiencePage;