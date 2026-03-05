import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddExperiencePage({ refreshFeed }) {
  const navigate = useNavigate();

  const [tripName, setTripName] = useState("");
  const [title, setTitle] = useState("");
  const [datetime, setDatetime] = useState("");
  const [description, setDescription] = useState("");
  const [lat, setLat] = useState(0);
  const [lon, setLon] = useState(0);
  const [rating, setRating] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3001/create-experience", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tripName,
        title,
        datetime,
        description,
        lat,
        lon,
        rating,
      }),
    });
    if (!response.ok) throw new Error("Update Failed");
    // NOTE: need to update this once user authentication is complete
    const tempUserId = 4;
    // log the rating for the new experience
    const data = await response.json();
    const newExperienceId = data.id;
    await fetch(
      `http://localhost:3001/rate-experience/${newExperienceId}/${tempUserId}/${rating}/`,
      { method: "POST" },
    );
    await refreshFeed();
    navigate("/homepage");
  };

  return (
    <div className="add-experience-page">
      <div className="add-experience-box">
        <h1>Add New Experience</h1>
        <form onSubmit={handleSubmit}>
          <label>Trip</label>
          <input type="text" onChange={(e) => setTripName(e.target.value)} />
          <label>Title</label>
          <input type="text" onChange={(e) => setTitle(e.target.value)} />
          <label>Date / Time</label>
          <input
            type="datetime-local"
            onChange={(e) =>
              setDatetime(e.target.value.replace("T", " ") + ":00")
            }
          />
          <label>Description</label>
          <textarea onChange={(e) => setDescription(e.target.value)} />
          <label>Latitude</label>
          <input
            type="number"
            step="any"
            onChange={(e) => setLat(e.target.value)}
          />
          <label>Longitude</label>
          <input
            type="number"
            step="any"
            onChange={(e) => setLon(e.target.value)}
          />
          <label>Attach Image</label>
          <input type="file" />
          <label>Rating (1–5)</label>
          <input
            type="number"
            min="1"
            max="5"
            onChange={(e) => setRating(e.target.value)}
          />
          <button type="submit">Add Experience</button>
        </form>
      </div>
    </div>
  );
}

export default AddExperiencePage;

