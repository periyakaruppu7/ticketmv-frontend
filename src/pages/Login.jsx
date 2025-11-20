import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  async function submit(e) {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { username, password });
      const token = res.data.token;

      if (!token) throw new Error("No token");

      localStorage.setItem("token", token);

      const payload = JSON.parse(atob(token.split(".")[1]));
      const roles = payload.roles || [];

      if (roles.includes("ROLE_ADMIN")) nav("/admin");
      else nav("/movies");

    } catch (err) {
      alert("Invalid Email or Password");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">Welcome Back</h2>

        <form className="login-form" onSubmit={submit}>

          <label>Email</label>
          <input
            className="input-field"
            type="email"
            placeholder="your@email.com"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-group">
            <input
              className="input-field"
              type={showPass ? "text" : "password"}
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="show-btn"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? "🙈" : "👁️"}
            </button>
          </div>

          <button className="login-btn">
            ➜ Login
          </button>

        </form>

        {/* --- NEW: Create account link --- */}
        <p className="login-register-text">
          Don’t have an account?{" "}
          <span
            className="register-link"
            onClick={() => nav("/register")}
          >
            Create one
          </span>
        </p>

      </div>
    </div>
  );
}
