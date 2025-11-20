import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    username: "",
    password: ""
  });

  function handle(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();

    try {
      await api.post("/auth/register", user);
      alert("Account created successfully!");
      nav("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">Create Account</h2>

        <form className="login-form" onSubmit={submit}>

          <label>Full Name</label>
          <input
            className="input-field"
            name="fullName"
            placeholder="Your Name"
            value={user.fullName}
            onChange={handle}
            required
          />

          <label>Email</label>
          <input
            className="input-field"
            name="username"
            placeholder="your@email.com"
            type="email"
            value={user.username}
            onChange={handle}
            required
          />

          <label>Password</label>
          <input
            className="input-field"
            name="password"
            type="password"
            placeholder="******"
            value={user.password}
            onChange={handle}
            required
          />

          <button className="login-btn">
            ➜ Create Account
          </button>

        </form>

        {/* SAME STYLE AS LOGIN */}
        <p className="login-register-text">
          Already have an account?{" "}
          <span
            className="register-link"
            onClick={() => nav("/login")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
