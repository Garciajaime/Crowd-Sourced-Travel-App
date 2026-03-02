import { React, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import CreateAccountPage from "./components/CreateAccountPage";
import AddExperiencePage from "./components/AddExperiencePage";
import AddTripPage from "./components/AddTripPage";
import ".//App.css";
import Experience from "./components/Experience";
import Homepage from "./components/Homepage";
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from './LoginButton';
import LogoutButton from './LogoutButton';

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();
  const [experiences, setExperienceFeed] = useState([]);

  const loadExperienceFeed = async () => {
    const response = await fetch("http://localhost:3001/experiences");
    const data = await response.json();
    setExperienceFeed(data);
  };

  useEffect(() => {
    loadExperienceFeed();
  }, []);

  // Auth0 Routes
  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">Something went wrong</div>
          <div className="error-sub-message">{error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/create-account" element={<CreateAccountPage />} />
        <Route path="/add-experience" element={<AddExperiencePage />} />
        <Route path="/add-trip" element={<AddTripPage />} />
        <Route path="/experience" element={<Experience />} />
        <Route
          path="/homepage"
          element={<Homepage experiences={experiences} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
