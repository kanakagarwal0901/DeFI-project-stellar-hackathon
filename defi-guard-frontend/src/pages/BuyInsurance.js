import React, { useState } from "react";
import "../styles/buy.css";

export default function BuyInsurance({ wallet }) {
  const [poolId, setPoolId] = useState("");
  const [cover, setCover] = useState("");
  const [duration, setDuration] = useState(7);
  const [showModal, setShowModal] = useState(false);

  const buyNow = (e) => {
    e.preventDefault();
    // simple localStorage persistence
    const existing = JSON.parse(localStorage.getItem("defiguard_policies") || "[]");
    const policy = {
      poolId: poolId || `POOL-${Math.random().toString(36).slice(2,7).toUpperCase()}`,
      cover: Number(cover || 0),
      duration: Number(duration),
      buyer: wallet || "GUEST",
      createdAt: Date.now(),
    };
    existing.unshift(policy);
    localStorage.setItem("defiguard_policies", JSON.stringify(existing));
    setShowModal(true);
    // reset form for demo
    setPoolId(""); setCover(""); setDuration(7);
  };

  return (
    <div className="card" style={{ maxWidth:720, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div className="h1">Buy Insurance</div>
          <div className="muted small">Protect a pool from smart contract drains</div>
        </div>
        <div>
          <div className="badge">Mock network</div>
        </div>
      </div>

      <form onSubmit={buyNow} style={{ marginTop:16 }}>
        <div className="field">
          <label className="small">Pool ID</label>
          <input className="input" value={poolId} onChange={e => setPoolId(e.target.value)} placeholder="POOL-ABC123 or leave to auto generate" />
        </div>

        <div className="field">
          <label className="small">Cover amount (XLM)</label>
          <input type="number" className="input" value={cover} onChange={e => setCover(e.target.value)} placeholder="e.g., 100" required />
        </div>

        <div className="field" style={{ maxWidth:240 }}>
          <label className="small">Duration (days)</label>
          <select className="select input" value={duration} onChange={e => setDuration(e.target.value)}>
            <option value={7}>7 days</option>
            <option value={30}>30 days</option>
            <option value={90}>90 days</option>
          </select>
        </div>

        <div style={{ marginTop:12, display:"flex", gap:10 }}>
          <button className="btn" type="submit">Confirm & Pay (mock)</button>
          <button className="btn ghost" type="button" onClick={() => { setPoolId(""); setCover(""); setDuration(7); }}>Reset</button>
        </div>
      </form>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin:0 }}>Purchase Confirmed 🎉</h3>
            <p className="muted small" style={{ marginTop:8 }}>Your mock policy has been stored locally. This is a demo flow for the hackathon.</p>
            <div style={{ marginTop:12, display:"flex", justifyContent:"flex-end", gap:8 }}>
              <button className="btn" onClick={() => setShowModal(false)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
