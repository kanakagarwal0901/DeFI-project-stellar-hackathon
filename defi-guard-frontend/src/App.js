import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BuyInsurance from "./pages/BuyInsurance";
import ClaimInsurance from "./pages/ClaimInsurance";
import InvestPool from "./pages/InvestPool";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("defiUser"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("defiUser", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("defiUser");
    setUser(null);
  };

  return (
    <Router>
      {user && <Navbar onLogout={handleLogout} />}
      <Routes>
        {!user ? (
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        ) : (
          <>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/buy" element={<BuyInsurance />} />
            <Route path="/claim" element={<ClaimInsurance />} />
            <Route path="/invest" element={<InvestPool />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
