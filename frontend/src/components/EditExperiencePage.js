// https://www.geeksforgeeks.org/reactjs/reactjs-useparams-hook/
// implemented useState and useEffect using: https://www.geeksforgeeks.org/reactjs/fetching-data-from-an-api-with-useeffect-and-usestate-hook/ and https://www.geeksforgeeks.org/reactjs/form-handling-with-react-hooks/

// https://react.dev/reference/react/useState 
// https://react.dev/reference/react/useEffect
// components/EditExperiencePage.jsx

// updating title, description, lat and long

import React from "react";
import FormInput from "./FormInput";
import { useState, useEffect } from "react";
import Notification from "./Notification";
import { useNavigate } from "react-router-dom";


function EditExperiencePage( { experience, refreshFeed }) {
  const navigate = useNavigate();
  
  const [notification, setNotification] = useState({
      message: "",
      type: ""
  });

  // storing form data, variables 
  // only title, description, lat and long can be edited by user. 
  const [title, setTitle] = useState(""); 
  const [description, setDescription] = useState(""); 
  const [latitude, setLatitude] = useState(""); 
  const [longitude, setLongitude] = useState(""); 

  // read-only
  const [date, setDate] = useState(""); 
  const [image, setImage] = useState("");
  const [rating, setRating] = useState(""); 

  useEffect(() => {
      if (!experience) return; 

      setTitle(experience.title || "");
      setDescription(experience.description || ""); 

      if (experience.geolocation) {
        const [lat, lon] = experience.geolocation.split(",").map((v) => v.trim());
        setLatitude(lat || "");
        setLongitude(lon || "");
      } else {
        setLatitude("");
        setLongitude("");
      }

      setDate(experience.date || "");
      setImage(experience.image || "");
      setRating(experience.rating || "");
    }, [experience]); 

  async function handleSubmit(event) {
      event.preventDefault();
      
      const updateData = {
        originalTitle: experience.title, 
        title,
        description, 
        lat: parseFloat(latitude), 
        lon: parseFloat(longitude),
      };

      try {
        const response = await fetch("http://localhost:3001/experiences", {
          method: "PUT",
          headers: {"Content-Type": "application/json"}, 
          body: JSON.stringify(updateData),
        });
        
        if (!response.ok) throw new Error ("Update Failed");

        setNotification({
          message: "Experience saved successfully!",
          type: "success"
        });

        await refreshFeed()
        navigate('/homepage')
      } catch (err) {
        setNotification({
          message: err.message,
          type: "error",
        });
      }

        setTimeout(() => {
        setNotification({
          message: "", 
          type: ""
        });
            }, 3000); 
  }

  return (
    <div className="form-page">
      <div className="form-box">

        <Notification message={notification.message} type={notification.type} />

        <h2 className="form-header">Edit Experience</h2>

        <form className="form" onSubmit={handleSubmit}>

          <FormInput label="Title" 
            placeholder="Title"
            value={title}
            onChange={(e) =>setTitle(e.target.value)} />

          <FormInput label="Date" 
            type="date" 
            value={date}
            readOnly
            />

          <label>Description</label>
            <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}/>

          <FormInput label="Latitude" 
            type="number" 
            value={latitude}
            onChange={(e) =>setLatitude(e.target.value)}/>

          <FormInput label="Longitude" 
            type="number" 
            value={longitude}
            onChange={(e) =>setLongitude(e.target.value)}/>

          <img src={image} alt="Experience" height="200px" />

          <FormInput
            label="Rating"
            type="number"
            value={rating}
            readOnly/>

          <button type="submit">Save Changes</button>

        </form>

      </div>
    </div>
  );
}

export default EditExperiencePage;
