// Citations
// Auth0 Portion
// based on: https://auth0.com/docs/quickstart/spa/react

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
