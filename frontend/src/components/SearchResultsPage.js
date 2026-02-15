import React from "react";
import { useNavigate } from 'react-router-dom';

function SearchResultsPage() {
  const navigate = useNavigate();

  return (
    <div className="search-results-page">
      <div className="search-results-container">
        <h1>Search Experiences</h1>
        
        <div className="search-bar">
          <input type="text" placeholder="Search by location or keyword..." />
          <button>Search</button>
        </div>

        <div className="results-header">
          <h2>Results</h2>
          <button onClick={() => navigate('/add-experience')}>Add New Experience</button>
        </div>

        <ul className="results-list">
          <li className="result-item">
            <h3>Experience Title 1</h3>
            <p className="result-location">Location: Paris, France</p>
            <p className="result-description">Amazing visit to the Eiffel Tower at sunset</p>
            <span className="result-rating">★★★★★</span>
          </li>
          <li className="result-item">
            <h3>Experience Title 2</h3>
            <p className="result-location">Location: Tokyo, Japan</p>
            <p className="result-description">Beautiful cherry blossoms in spring</p>
            <span className="result-rating">★★★★☆</span>
          </li>
          <li className="result-item">
            <h3>Experience Title 3</h3>
            <p className="result-location">Location: New York, USA</p>
            <p className="result-description">Broadway show was incredible</p>
            <span className="result-rating">★★★★★</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SearchResultsPage;