import React from "react";
import { useNavigate } from "react-router-dom";

function Experience() {

  const navigate = useNavigate(); 

  const handleEditClick = () => {
    // needs to navigate to specific experience using ID
    navigate("/edit-experience/1")
  }
  return (
    <>
      <div id="experience-edit-container">
        <button onClick={handleEditClick}>Edit</button>
      </div>
      <div className="experience-container">
        <h1>Visit the Eiffel Tower</h1>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg/960px-Tour_Eiffel_Wikimedia_Commons_(cropped).jpg"
          alt="placeholder"
          height="300px"
        ></img>
        <ul>
          <li>Paris</li>
          <li>March 15, 2025</li>
          <li>
            I went to see the Eiffel Tower. We went to the top. Quite a view!
          </li>
          <li>Lat: 47.4444, Lon: 116.344</li>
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
