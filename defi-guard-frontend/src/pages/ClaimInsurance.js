import React, { useState } from "react";
import "../styles/claim.css";

export default function ClaimInsurance() {
  const [poolId, setPoolId] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState(null); // null | pending | approved | rejected

  const submitClaim = (e) => {
    e.preventDefault();
    setStatus("pending");
    // simple fake verification delay
    setTimeout(() => {
      // pseudo-random outcome for demo
      const ok = Math.random() > 0.4;
      setStatus(ok ? "approved" : "rejected");
    }, 2200);
  };

  return (
    <div className="card" style={{ maxWidth:720, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div className="h1">File a Claim</div>
          <div className="muted small">If your insured pool drained, file a claim (demo)</div>
        </div>
      </div>

      <form onSubmit={submitClaim} style={{ marginTop:16 }}>
        <div className="field">
          <label className="small">Pool ID</label>
          <input className="input" value={poolId} onChange={e => setPoolId(e.target.value)} placeholder="POOL-..." required />
        </div>

        <div className="field">
          <label className="small">Reason / Details</label>
          <textarea className="textarea input" rows="4" value={reason} onChange={e => setReason(e.target.value)} placeholder="Describe what happened" required />
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <button className="btn" type="submit">Submit Claim</button>
          <button type="button" className="btn ghost" onClick={() => { setPoolId(""); setReason(""); setStatus(null); }}>Reset</button>
        </div>
      </form>

      {/* status box */}
      {status && (
        <div style={{ marginTop:16 }}>
          <div className="card">
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ fontWeight:700 }}>
                {status === "pending" ? "Pending verification" : status === "approved" ? "Approved" : "Rejected"}
              </div>
              <div className="muted small">
                {status === "pending" ? "Waiting for verification..." : status === "approved" ? "Payout simulated" : "Claim denied in demo"}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
