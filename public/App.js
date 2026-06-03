import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    step: "",
    type: "PAYMENT",
    amount: "",
    oldbalanceOrg: "",
    newbalanceOrig: "",
    oldbalanceDest: "",
    newbalanceDest: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      step: "",
      type: "PAYMENT",
      amount: "",
      oldbalanceOrg: "",
      newbalanceOrig: "",
      oldbalanceDest: "",
      newbalanceDest: "",
    });
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const payload = {
        features: [
          parseFloat(form.step),
          form.type,
          parseFloat(form.amount),
          parseFloat(form.oldbalanceOrg),
          parseFloat(form.newbalanceOrig),
          parseFloat(form.oldbalanceDest),
          parseFloat(form.newbalanceDest),
        ],
      };

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      setResult({ error: "Failed to connect to backend" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="card">
        <h1 className="title">Fraud Payment Detector</h1>
        <p className="subtitle">Enter transaction details and predict fraud.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              className="input"
              type="number"
              name="step"
              placeholder="Step"
              value={form.step}
              onChange={handleChange}
            />

            <select
              className="select"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="PAYMENT">PAYMENT</option>
              <option value="TRANSFER">TRANSFER</option>
              <option value="CASH_OUT">CASH_OUT</option>
              <option value="DEBIT">DEBIT</option>
              <option value="CASH_IN">CASH_IN</option>
            </select>

            <input
              className="input"
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
            />

            <input
              className="input"
              type="number"
              name="oldbalanceOrg"
              placeholder="Old Balance Origin"
              value={form.oldbalanceOrg}
              onChange={handleChange}
            />

            <input
              className="input"
              type="number"
              name="newbalanceOrig"
              placeholder="New Balance Origin"
              value={form.newbalanceOrig}
              onChange={handleChange}
            />

            <input
              className="input"
              type="number"
              name="oldbalanceDest"
              placeholder="Old Balance Destination"
              value={form.oldbalanceDest}
              onChange={handleChange}
            />

            <input
              className="input"
              type="number"
              name="newbalanceDest"
              placeholder="New Balance Destination"
              value={form.newbalanceDest}
              onChange={handleChange}
            />
          </div>

          <div className="button-row">
            <button className="primary-btn" type="submit" disabled={loading}>
              {loading ? "Predicting..." : "Predict"}
            </button>
            <button className="secondary-btn" type="button" onClick={resetForm}>
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div
            className={`result ${
              result.error ? "fraud" : result.fraud ? "fraud" : "safe"
            }`}
          >
            {result.error ? (
              <div>{result.error}</div>
            ) : (
              <>
                <div>{result.fraud ? "Fraud Detected" : "Safe Transaction"}</div>
                <div className="confidence">
                  Confidence: {Math.round(result.confidence * 100)}%
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}