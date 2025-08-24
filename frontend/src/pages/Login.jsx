import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        setMessage("❌ " + res.data.message);
      }
    } catch (error) {
  console.error("Error:", error.response || error.message);
  setMessage("❌ " + (error.response?.data?.message || error.message));
}
 finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Log in to your Udemy Clone</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
      {message && <p>{message}</p>}
      <p>
        <Link to="/forgot-password">Forgot Password?</Link> |{" "}
        <Link to="/signup">Create Account</Link>
      </p>
    </div>
  );
};

export default Login;
