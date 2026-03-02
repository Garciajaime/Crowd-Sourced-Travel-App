import React from "react";
import { useNavigate } from "react-router-dom";

function Experience({ experience }) {
  const navigate = useNavigate(); 

  function handleEditClick() {
    navigate("/edit-experience");
  }

  return (
    <>
      <div id="experience-edit-container">
        <button onClick={handleEditClick}>Edit</button>
      </div>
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
          <p>Average rating: 3.7/5</p>
          <button>Add you rating</button>
        </div>
      </div>
    </>
  );
}

export default Experience;
