import React from "react";

function Homepage({ experiences }) {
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
          <form>
            <input
              type="text"
              id="experience-search-bar"
              name="experience-search-bar"
              placeholder="Search for experiences"
            ></input>
          </form>
          <h2>See the lastest experiences:</h2>
          <div className="homepage-feed-container">
            {experiences.map((exp, i) => (
              <ul className="feed-list">
                <li className="feed-item">
                  <h3>{exp.title}</h3>
                  <p className="feed-location">{exp.created_by}</p>
                  <p className="feed-description">{exp.description}</p>
                </li>
              </ul>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Homepage;
