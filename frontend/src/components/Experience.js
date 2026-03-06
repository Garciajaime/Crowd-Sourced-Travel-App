import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Experience({ experience, refreshFeed, user }) {
  const [rating, setRating] = useState(3);
  const navigate = useNavigate();

  function handleEditClick() {
    navigate("/edit-experience");
  }

  function handleHomeClick() {
    navigate("/homepage");
  }

  async function handleRateClick() {
    const response = await fetch(
      `http://localhost:3001/get-user-id/${user.sub}`,
    );
    const userId = await response.json();
    await fetch(
      `http://localhost:3001/rate-experience/${experience.id}/${userId}/${rating}/`,
      { method: "POST" },
    );
    await refreshFeed();
    navigate("/homepage");
  }

  const formatRating = (num) => {
    if (num % 1 === 0) {
      return parseInt(num);
    } else {
      return num;
    }
  };

  const formatRatingCount = (num) => {
    return num > 1 ? `${num} ratings` : `${num} rating`;
  };

  return (
    <>
      <div className="experience-container">
        <h1>{experience.title}</h1>
        <p>{experience.created_by}</p>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg/960px-Tour_Eiffel_Wikimedia_Commons_(cropped).jpg"
          alt="placeholder"
          height="300px"
        ></img>
        <ul>
          <li>{experience.trip_name}</li>
          <li>{experience.date}</li>
          <li>{experience.description}</li>
          <li>{experience.geolocation}</li>
        </ul>
        <div className="experience-rating-container">
          <p>
            Average rating: {formatRating(experience.avg_rating)}/5 (
            {formatRatingCount(experience.num_ratings)})
          </p>
        </div>
        <div className="experience-buttons-container">
          <button onClick={handleRateClick}>Rate</button>
          <button onClick={handleEditClick}>Edit</button>
          <button onClick={handleHomeClick}>Home</button>
        </div>
        <div className="rating-range-container">
          <p>New rating: {rating}</p>
          <input
            type="range"
            id="rating"
            name="rating"
            min="1"
            max="5"
            step="1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </div>
      </div>
    </>
  );
}

export default Experience;
