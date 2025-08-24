import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      if (res.data.success) {
        setMessage(res.data.message);
        setStep(2);
      } else setError(res.data.message);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/reset-password", {
        email, otp, newPassword
      });
      if (res.data.success) {
        setMessage(res.data.message + " Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else setError(res.data.message);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      {step === 1 && (
        <>
          <h2>Forgot Password</h2>
          <form onSubmit={handleSendOtp}>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit">Send OTP</button>
          </form>
        </>
      )}
      {step === 2 && (
        <>
          <h2>Reset Password</h2>
          <form onSubmit={handleResetPassword}>
            <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
            <input type="password" placeholder="Enter New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            <button type="submit">Change Password</button>
          </form>
        </>
      )}
      {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
};

export default ForgotPassword;
