// Citations
// Using Fetch
// Date: 02/25/26
// Based on: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

// Using FormData
// Date: 02/25/26
// Based on: https://www.youtube.com/watch?v=SaEc7jLWvGY&list=LL&index=1

// Form Append
// Date: 02/25/26
// Based on: https://developer.mozilla.org/en-US/docs/Web/API/FormData/append


import React from "react";
import { useNavigate } from 'react-router-dom';

const imageUploadURL = 'http://localhost:3001/upload'

function AddExperiencePage() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Create Form Data to extract form elements
    const formData = new FormData(e.target);
    const imageFile = formData.get('filetoupload');

    // Send the image to be uploaded to Google Cloud Storage
    const imageForm = new FormData();
    imageForm.append("filetoupload", imageFile);
    try {
      const response = await fetch(imageUploadURL, {
        method: "POST",
        body: imageForm,
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }

    navigate('/homepage');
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
          <input type="file" name="filetoupload"/>

          <label>Rating (1–5)</label>
          <input type="number" min="1" max="5" />
          
          <button type="submit">Add Experience</button>
        </form>
      </div>
    </div>
  );
}

export default AddExperiencePage;