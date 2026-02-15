import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import CreateAccountPage from "./components/CreateAccountPage";
import SearchResultsPage from "./components/SearchResultsPage";
import AddExperiencePage from "./components/AddExperiencePage";
import AddTripPage from "./components/AddTripPage";
import ".//App.css";
import Experience from "./components/Experience";
import Homepage from "./components/Homepage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home-page" element={<Homepage />} />
        <Route path="/login-page" element={<LoginPage />} />
        <Route path="/create-account" element={<CreateAccountPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
        <Route path="/add-experience" element={<AddExperiencePage />} />
        <Route path="/add-trip" element={<AddTripPage />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/homepage" element={<Homepage />} />
      </Routes>
    </Router>
  );
}

export default App;
