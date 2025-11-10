import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

export default function Dashboard({ user }) {
  const [balance, setBalance] = useState(user.wallet);
  const [transactions, setTransactions] = useState(user.transactions || []);

  // simple animation for wallet balance increase
  useEffect(() => {
    const interval = setInterval(() => {
      setBalance((prev) => (parseFloat(prev) + Math.random() * 2).toFixed(2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Welcome, {user.username} 👋</h2>
        <p className="subtitle">Here’s your DeFi portfolio overview</p>

        <div className="wallet-section">
          <h3>Wallet Balance</h3>
          <p className="balance">{balance} XLM</p>
        </div>

        <div className="transactions-section">
          <h3>Recent Transactions</h3>
          {transactions.length === 0 ? (
            <p>No recent transactions yet</p>
          ) : (
            <ul>
              {transactions.map((t) => (
                <li key={t.id}>
                  <span>{t.pool}</span>
                  <span>{t.amount}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="actions-section">
          <button className="action-btn">Buy Insurance</button>
          <button className="action-btn">File Claim</button>
          <button className="action-btn">Invest in Pool</button>
        </div>
      </div>
    </div>
  );
}
