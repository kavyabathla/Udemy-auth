import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [form, setForm] = useState({ email: "", otp: "", newPassword: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/reset-password", form);
      setMessage(res.data.message);
    } catch (error) {
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input type="text" name="otp" placeholder="Enter OTP" onChange={handleChange} />
        <input type="password" name="newPassword" placeholder="New Password" onChange={handleChange} />
        <button type="submit">Reset Password</button>
      </form>
      {message && <p>{message}</p>}
      <p>
        <Link to="/login">Back to Login</Link>
      </p>
    </div>
  );
};

export default ResetPassword;
