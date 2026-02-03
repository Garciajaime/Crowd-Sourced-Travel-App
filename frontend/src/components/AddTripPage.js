// components/AddTripPage.jsx
import React from "react";

function AddTripPage() {
  return (
    <div>
      <h1>Add New Trip</h1>

      <form>
        <label>Trip Name</label>
        <input type="text" />

        <label>Start Date</label>
        <input type="datetime-local" />

        <label>End Date</label>
        <input type="datetime-local" />

        <button type="submit">Add Trip</button>
      </form>
    </div>
  );
}

export default AddTripPage;
