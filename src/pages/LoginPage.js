import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@fraudshield.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="page-center">
      <div className="card">
        <h1 className="title">FraudShield Login</h1>
        <p className="subtitle">Secure access for analysts and payment monitoring teams.</p>

        <form onSubmit={handleSubmit} className="form">
          <label>Work Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />

          <label>Password</label>
          <div className="password-row">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" className="small-btn" onClick={() => setShowPassword((p) => !p)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="primary-btn" type="submit">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}