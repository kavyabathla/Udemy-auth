import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          Udemy
        </Link>
      </div>
      <div className="navbar-right">
        {!token ? (
          <>
            <Link to="/login" className="nav-btn login-btn">
              Log in
            </Link>
            <Link to="/signup" className="nav-btn signup-btn">
              Sign up
            </Link>
          </>
        ) : (
          <button className="nav-btn logout-btn" onClick={handleLogout}>
            Log out
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
