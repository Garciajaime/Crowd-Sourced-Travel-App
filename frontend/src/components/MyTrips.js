import { React, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MyTrips({ user }) {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const loadTrips = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/my-trips/${user.sub}`,
        );
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        setTrips(data);
      } catch (error) {
        console.error("Error loading trips:", error);
      }
    };
    loadTrips();
  }, [user.sub]);

  function handleHomeClick() {
    navigate("/homepage");
  }

  if (trips.length === 0) {
    return <p>Loading trips...</p>;
  }

  return (
    <>
      <div className="homepage-right-panel">
        <h3>
          {trips[0].first_name} {trips[0].last_name}'s Trips:
        </h3>
        <div className="homepage-feed-container">
          {trips.length > 0 ? (
            <ul className="feed-list">
              {trips.map((trip, i) => (
                <li key={i} className="feed-item">
                  <h3>{trip.name}</h3>
                  <p className="feed-location">
                    {trip.date_from} - {trip.date_to}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No Trips found.</p>
          )}
        </div>
        <div className="experience-buttons-container">
          <button onClick={handleHomeClick}>Home</button>
        </div>
      </div>
    </>
  );
}

export default MyTrips;
