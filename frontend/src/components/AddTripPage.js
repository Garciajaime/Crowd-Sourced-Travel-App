// components/AddTripPage.jsx
import { React, useState } from "react";
import FormInput from "./FormInput";
import { useNavigate } from "react-router-dom";

function AddTripPage({ user, refreshFeed }) {
  const navigate = useNavigate();

  const [tripName, setTripName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const userName = user.sub;

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3001/add-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripName,
          startDate,
          endDate,
          userName,
        }),
      });
      await refreshFeed();
      navigate("/homepage");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="form-page">
      <div className="form-box">
        <h2 className="form-header">Add New Trip</h2>
        <form className="form" onSubmit={handleSubmit}>
          <FormInput
            label="Trip Name"
            onChange={(e) => setTripName(e.target.value)}
          />
          <FormInput
            label="Start Date"
            type="date"
            onChange={(e) => setStartDate(e.target.value)}
          />
          <FormInput
            label="End Date"
            type="date"
            onChange={(e) => setEndDate(e.target.value)}
          />
          <button type="submit">Add Trip</button>
        </form>
      </div>
    </div>
  );
}

export default AddTripPage;
