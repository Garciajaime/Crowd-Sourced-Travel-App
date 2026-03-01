import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Homepage({ experiences, setExperience }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const navigate = useNavigate();

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length === 0) {
      setSearchResults(null);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3001/experiences/search?query=${query}`,
      );
      const data = await response.json();
      setSearchResults(data);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  function handleExperienceClick(exp) {
    setExperience(exp);
    navigate("/experience");
  }

  const displayedExperiences =
    searchResults !== null ? searchResults : experiences;

  return (
    <>
      <div className="homepage-container">
        <div className="homepage-left-panel">
          <a href="/my-trips">My Trips</a>
          <a href="/add-trip">Add a new trip</a>
          <a href="/add-experience">Add a new experience</a>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/9/95/Three_way_take_off_at_Beijing_Capital_International_Airport.jpg"
            alt="Airplanes taking off"
            height="300px"
          ></img>
          <p className="footer">
            Copyright &#169;2026 Crowd-Sourced Travel Planner Team. All rights
            reserved.
          </p>
        </div>
        <div className="homepage-right-panel">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              id="experience-search-bar"
              name="experience-search-bar"
              placeholder="Search for experiences"
              value={searchQuery}
              onChange={handleSearch}
            />
          </form>
          <h2>See the latest experiences:</h2>
          <div className="homepage-feed-container">
            {displayedExperiences.length > 0 ? (
              <ul className="feed-list">
                {displayedExperiences.map((exp, i) => (
                  <li
                    key={i}
                    className="feed-item"
                    onClick={() => handleExperienceClick(exp)}
                  >
                    <h3>{exp.title}</h3>
                    <p className="feed-location">{exp.created_by}</p>
                    <p className="feed-description">{exp.description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No experiences found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Homepage;

