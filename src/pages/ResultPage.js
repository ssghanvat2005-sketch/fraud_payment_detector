import { Link, useNavigate } from "react-router-dom";

export default function ResultPage() {
  const navigate = useNavigate();

  const result = {
    txnId: "TXN-10421",
    merchant: "TravelX",
    amount: "₹7,800",
    riskScore: 78,
    riskLabel: "High",
    reason: [
      "Transaction amount above normal threshold",
      "New device used for payment",
      "Velocity rule triggered",
      "Merchant category linked with travel spikes",
    ],
  };

  return (
    <div className="page-center">
      <div className="card" style={{ maxWidth: 760 }}>
        <h1 className="title">Fraud Review Result</h1>
        <p className="subtitle">Final assessment for the selected transaction and key contributing factors.</p>

        <div className="result-row"><span>Transaction ID</span><strong>{result.txnId}</strong></div>
        <div className="result-row"><span>Merchant</span><strong>{result.merchant}</strong></div>
        <div className="result-row"><span>Amount</span><strong>{result.amount}</strong></div>
        <div className="result-row"><span>Risk Score</span><strong>{result.riskScore}/99</strong></div>

        <div className={`status-box ${result.riskLabel === "High" ? "status-high" : result.riskLabel === "Medium" ? "status-medium" : "status-safe"}`}>
          Decision: {result.riskLabel} Risk
        </div>

        <div className="panel" style={{ marginTop: 18 }}>
          <h3>Why it was flagged</h3>
          <div className="case-list">
            {result.reason.map((item) => (
              <div key={item} className="case-item">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="actions">
          <button className="small-btn danger" onClick={() => navigate("/transaction")}>
            Review Another Transaction
          </button>
          <Link className="secondary-btn link-btn" to="/dashboard">Back to Dashboard</Link>
        </div>
      </div>
    </div>
  );
}