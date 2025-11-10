import React, { useState } from "react";
import "../styles/login.css";

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [wallet, setWallet] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      username,
      wallet: wallet || (Math.random() * 1000).toFixed(2),
      transactions: [
        { id: 1, pool: "Aave", amount: "120 XLM" },
        { id: 2, pool: "Curve", amount: "75 XLM" },
      ],
    };
    onLogin(newUser);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isRegister ? "Register" : "Login"} to DeFi Guard</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {isRegister && (
            <input
              type="number"
              placeholder="Enter wallet amount"
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
            />
          )}
          <button type="submit">{isRegister ? "Register" : "Login"}</button>
        </form>
        <p onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Already have an account? Login" : "New user? Register here"}
        </p>
      </div>
    </div>
  );
}
