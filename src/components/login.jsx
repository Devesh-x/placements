import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add login logic here
    alert("Login submitted!");
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div style={{ maxWidth: 350, margin: "60px auto", padding: 24, boxShadow: "0 2px 8px #eee", borderRadius: 8 }}>
      <h2 style={{ textAlign: "center" }}>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: 8, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ padding: 8, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ padding: 10, fontSize: 16, borderRadius: 4, background: "#007bff", color: "#fff", border: "none" }}>
          Login
        </button>
      </form>
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <span>New user? </span>
        <button
          type="button"
          onClick={handleRegisterClick}
          style={{ background: "none", border: "none", color: "#007bff", textDecoration: "underline", cursor: "pointer", fontSize: 16 }}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Login;