import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function DashboardPage() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const summary = [
    { title: "Transactions Today", value: "12,480", color: "#2563eb" },
    { title: "Flagged Cases", value: "84", color: "#f59e0b" },
    { title: "Blocked Attempts", value: "31", color: "#dc2626" },
    { title: "Approved Payments", value: "12,365", color: "#16a34a" },
  ];

  const recentCases = [
    { id: "TXN-10081", amount: "₹12,500", merchant: "CloudMart", risk: "High" },
    { id: "TXN-10082", amount: "₹2,100", merchant: "FoodGo", risk: "Safe" },
    { id: "TXN-10083", amount: "₹7,800", merchant: "TravelX", risk: "Medium" },
    { id: "TXN-10084", amount: "₹18,200", merchant: "GizmoHub", risk: "High" },
  ];

  const pieData = {
    labels: ["Safe", "Medium", "High"],
    datasets: [{
      data: [68, 22, 10],
      backgroundColor: ["#16a34a", "#f59e0b", "#dc2626"],
      borderWidth: 1
    }]
  };

  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [{
      label: "Flagged Transactions",
      data: [9, 14, 11, 18, 17, 15],
      backgroundColor: "#7c3aed"
    }]
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="brand">{collapsed ? "FS" : "FraudShield"}</div>
        <button className="sidebar-link" onClick={() => setCollapsed((v) => !v)}>
          {collapsed ? "»" : "Collapse Menu"}
        </button>
        <button className="sidebar-link active">Overview</button>
        <Link className="sidebar-link" to="/transaction">Transaction Check</Link>
        <Link className="sidebar-link" to="/result">Sample Result</Link>
        <button className="sidebar-link" onClick={() => navigate("/login")}>Logout</button>
      </aside>

      <main className="main">
        <div className="topbar">
          <h2>FraudShield Dashboard</h2>
          <button className="small-btn danger" onClick={() => navigate("/login")}>Logout</button>
        </div>

        <div className="hero">
          <h2>Real-time fraud monitoring for payment activity</h2>
          <p>Track suspicious behavior, investigate risky merchants, and review flagged transactions before they become chargebacks or losses.</p>
        </div>

        <div className="grid">
          {summary.map((item) => (
            <div key={item.title} className="stat-card" style={{ borderTopColor: item.color }}>
              <h3>{item.title}</h3>
              <p>{item.value}</p>
            </div>
          ))}
        </div>

        <div className="chart-grid" style={{ marginTop: 22 }}>
          <div className="panel">
            <h3>Risk Distribution</h3>
            <Pie data={pieData} />
          </div>
          <div className="panel">
            <h3>Weekly Flags</h3>
            <Bar data={barData} />
          </div>
        </div>

        <div className="panel">
          <h3>Recent Transaction Reviews</h3>
          <div className="case-list">
            {recentCases.map((item) => (
              <div key={item.id} className="case-item">
                <div>
                  <strong>{item.id}</strong>
                  <div style={{ color: "#475569", marginTop: 4 }}>{item.merchant} • {item.amount}</div>
                </div>
                <span className={`pill ${item.risk.toLowerCase()}`}>{item.risk}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="actions">
          <Link className="primary-btn link-btn" to="/transaction">Start New Transaction Check</Link>
          <Link className="secondary-btn link-btn" to="/result">View Sample Result</Link>
        </div>
      </main>
    </div>
  );
}