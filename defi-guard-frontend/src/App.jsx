import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import BuyInsurance from "./pages/BuyInsurance";
import ClaimInsurance from "./pages/ClaimInsurance";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/buy" element={<BuyInsurance />} />
          <Route path="/claim" element={<ClaimInsurance />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
