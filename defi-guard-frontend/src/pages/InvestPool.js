import React, { useState } from "react";
import "../styles/invest.css";

export default function InvestPool() {
  const [amount, setAmount] = useState("");
  const [success, setSuccess] = useState(false);

  const handleInvest = (e) => {
    e.preventDefault();
    if (!amount) return;
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    setAmount("");
  };

  return (
    <div className="invest-container">
      <div className="invest-card">
        <h2>Invest in Insurance Pool 💰</h2>
        <p>
          Help secure other users’ policies and earn a share of premium income.
        </p>
        <form onSubmit={handleInvest}>
          <input
            type="number"
            placeholder="Enter XLM amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit">Invest</button>
        </form>
        {success && <p className="invest-success">✅ Investment successful!</p>}
      </div>
    </div>
  );
}
