import React from "react";
import { NavLink } from "react-router-dom";
import "./styles/Navbar.css";

export default function Navbar({ wallet, onConnect }) {
  return (
    <header className="site-header">
      <div className="site-inner">
        <div className="brand">
          <div className="logo-mark">🛡️</div>
          <div>
            <div className="brand-name">DeFiGuard</div>
            <div className="brand-sub muted">Insurance on Stellar</div>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink to="/" className="nav-item">Dashboard</NavLink>
          <NavLink to="/buy" className="nav-item">Buy Insurance</NavLink>
          <NavLink to="/claim" className="nav-item">Claims</NavLink>
        </nav>

        <div className="actions">
          <div className="small muted" style={{ marginRight: 12 }}>
            {wallet ? wallet : "Not connected"}
          </div>
          <button className="btn" onClick={onConnect}>
            {wallet ? "Disconnect" : "Connect Wallet"}
          </button>
        </div>
      </div>
    </header>
  );
}
