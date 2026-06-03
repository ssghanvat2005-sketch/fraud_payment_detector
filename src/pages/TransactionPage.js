import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function TransactionPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    txnId: "TXN-10421",
    amount: "7800",
    merchant: "TravelX",
    country: "IN",
    device: "New Device",
    velocity: "5",
  });
  const [analysis, setAnalysis] = useState(null);

  const riskScore = useMemo(() => {
    let score = 18;
    if (Number(form.amount) > 5000) score += 22;
    if (form.device === "New Device") score += 18;
    if (form.country !== "IN") score += 12;
    if (Number(form.velocity) >= 5) score += 20;
    if (form.merchant.toLowerCase().includes("travel")) score += 10;
    return Math.min(score, 99);
  }, [form]);

  const riskLabel = riskScore >= 70 ? "High" : riskScore >= 40 ? "Medium" : "Safe";

  const handleSubmit = (e) => {
    e.preventDefault();
    setAnalysis({
      score: riskScore,
      label: riskLabel,
      action:
        riskLabel === "High"
          ? "Block transaction and review account."
          : riskLabel === "Medium"
          ? "Require OTP / step-up verification."
          : "Approve transaction.",
    });
  };

  return (
    <div className="page-center">
      <div className="card" style={{ maxWidth: 760 }}>
        <h1 className="title">Transaction Analyzer</h1>
        <p className="subtitle">Enter transaction details to generate a live fraud risk assessment.</p>

        <form onSubmit={handleSubmit} className="form">
          <label>Transaction ID</label>
          <input value={form.txnId} onChange={(e) => setForm({ ...form, txnId: e.target.value })} />

          <div className="inline-row">
            <div style={{ flex: 1 }}>
              <label>Amount (₹)</label>
              <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Merchant</label>
              <input value={form.merchant} onChange={(e) => setForm({ ...form, merchant: e.target.value })} />
            </div>
          </div>

          <div className="inline-row">
            <div style={{ flex: 1 }}>
              <label>Country</label>
              <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                <option value="IN">India</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="SG">Singapore</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label>Device</label>
              <select value={form.device} onChange={(e) => setForm({ ...form, device: e.target.value })}>
                <option>Known Device</option>
                <option>New Device</option>
              </select>
            </div>
          </div>

          <label>Velocity Count (last 10 mins)</label>
          <input type="number" value={form.velocity} onChange={(e) => setForm({ ...form, velocity: e.target.value })} />

          <button className="primary-btn" type="submit">Analyze Risk</button>
        </form>

        <div className={`status-box ${riskLabel === "High" ? "status-high" : riskLabel === "Medium" ? "status-medium" : "status-safe"}`}>
          Live Risk Score: {riskScore}/99 • {riskLabel} Risk
        </div>

        {analysis && (
          <div className="panel" style={{ marginTop: 18 }}>
            <h3>Recommended Action</h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>{analysis.action}</p>
          </div>
        )}

        <div className="actions">
          <button className="secondary-btn" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
          <Link className="secondary-btn link-btn" to="/result">Go to Sample Result</Link>
        </div>
      </div>
    </div>
  );
}