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

function App() {
  const [experiences, setExperienceFeed] = useState([]);
  const [experience, setExperience] = useState();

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
        <Route
          path="/add-experience"
          element={<AddExperiencePage refreshFeed={loadExperienceFeed} />}
        />
        <Route path="/add-trip" element={<AddTripPage />} />
        <Route
          path="/experience"
          element={
            <Experience
              experience={experience}
              refreshFeed={loadExperienceFeed}
            />
          }
        />
        <Route
          path="/homepage"
          element={
            <Homepage experiences={experiences} setExperience={setExperience} />
          }
        />
        <Route
          path="/edit-experience/"
          element={
            <EditExperiencePage
              experience={experience}
              refreshFeed={loadExperienceFeed}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
