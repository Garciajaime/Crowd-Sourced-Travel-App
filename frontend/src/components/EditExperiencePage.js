// https://www.geeksforgeeks.org/reactjs/reactjs-useparams-hook/
// implemented useState and useEffect using: https://www.geeksforgeeks.org/reactjs/fetching-data-from-an-api-with-useeffect-and-usestate-hook/ and https://www.geeksforgeeks.org/reactjs/form-handling-with-react-hooks/

// https://react.dev/reference/react/useState 
// https://react.dev/reference/react/useEffect
// components/EditExperiencePage.jsx

import React from "react";
import FormInput from "./FormInput";
// import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import Notification from "./Notification";

function EditExperiencePage() {

    const [notification, setNotification] = useState({
      message: "",
      type: ""
    });

    // basic submit handler for completion of form 
    function handleSubmit(event) {
        event.preventDefault();
        console.log({ title, dateTime, description, latitude, longitude, rating, image });

        setNotification({
          message: "Experience saved successfully!",
          type: "success"
        });

        setTimeout(() => {
        setNotification({
          message: "", 
          type: ""
        });
           }, 3000);
      }

      // const { id } = useParams(); 

      // storing form data, variables 
      const [title, setTitle] = useState(""); 
      const [dateTime, setDateTime] = useState(""); 
      const [description, setDescription] = useState(""); 
      const [latitude, setLatitude] = useState(""); 
      const [longitude, setLongitude] = useState(""); 
      const [image, setImage] = useState("");
      const [rating, setRating] = useState(""); 

      useEffect(() => {
        const fakeData = {
        title: "Test Trip",
        dateTime: "2025-03-15T12:00",
        description: "Saw Eiffel Tower",
        latitude: "48.8584",
        longitude: "2.2945",
        rating: "5"
        };

        setTitle(fakeData.title);
        setDateTime(fakeData.dateTime);
        setDescription(fakeData.description);
        setLatitude(fakeData.latitude);
        setLongitude(fakeData.longitude);
        setRating(fakeData.rating);
        }, []);


      // // fetch the specific experience to edit
      // useEffect(() => {
      //     async function fetchExperience() {
      //       try {
      //         const response = await fetch(`http://localhost:3001/experiences/${id}`);
      //         const data = await response.json(); 
      //         setTitle(data.title || ""); 
      //         setDateTime(data.dateTime || "");
      //         setDescription(data.description || "");
      //         setLatitude(data.latitude || "");
      //         setLongitude(data.longitude || "");
      //         setImage(data.image || "");
      //         setRating(data.rating || "");

      //       } catch (error) {

      //         console.error(error); 
      //       }
      //     }; fetchExperience();
      // }, [id]);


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

          <FormInput label="Date / Time" 
            type="datetime-local" 
            value={dateTime}
            onChange={(e) =>setDateTime(e.target.value)}/>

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

          <input type="file"
            onChange={(e) => setImage(e.target.files[0])}/>

          <input type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}/>

          <button type="submit">Save Changes</button>

        </form>

      </div>
    </div>
  );
}

export default EditExperiencePage;
