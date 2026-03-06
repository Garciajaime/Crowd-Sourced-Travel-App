// Citations
// Auth0 Portion
// based on: https://auth0.com/docs/quickstart/spa/react
// based on: https://chatgpt.com/share/69a74ce1-8284-800f-994c-52e969b334f0

import { React, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import CreateAccountPage from "./components/CreateAccountPage";
import AddExperiencePage from "./components/AddExperiencePage";
import AddTripPage from "./components/AddTripPage";
import ".//App.css";
import Experience from "./components/Experience";
import Homepage from "./components/Homepage";
import EditExperiencePage from "./components/EditExperiencePage";
import { useAuth0 } from '@auth0/auth0-react';
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  const { user } = useAuth0();
  const [experiences, setExperienceFeed] = useState([]);
  const [experience, setExperience] = useState();

  console.log('App.js: User: ', user);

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
        {/* Public Routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/create-account" element={<CreateAccountPage />} />

        {/* Protected Routes */}
        <Route
          path="/add-experience"
          element={
            <ProtectedRoute>
            <AddExperiencePage refreshFeed={loadExperienceFeed} />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/add-trip" 
          element={
            <ProtectedRoute>
            <AddTripPage />
            </ProtectedRoute>
          } 
        />
        <Route
          path="/experience"
          element={
            <ProtectedRoute>            
            <Experience
              experience={experience}
              refreshFeed={loadExperienceFeed} 
            />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/homepage"
          element={
            <ProtectedRoute>
            <Homepage experiences={experiences} setExperience={setExperience}/>
            </ProtectedRoute>  
          }
        />
        <Route 
          path="/edit-experience/" 
          element={
            <ProtectedRoute>
            <EditExperiencePage experience={experience} refreshFeed={loadExperienceFeed}/>
            </ProtectedRoute>  
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
