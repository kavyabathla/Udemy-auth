import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Fetch dashboard data from backend
  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!data.success) {
          navigate("/login");
        } else {
          setUserData(data);
        }
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        navigate("/login");
      }
    };

    fetchDashboard();
  }, [navigate]);

  // Courses
  const courses = [
    {
      id: 1,
      title: "React for Beginners",
      instructor: "John Doe",
      price: "$49.99",
      img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      instructor: "Jane Smith",
      price: "$59.99",
      img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      title: "Fullstack Web Development",
      instructor: "Alice Brown",
      price: "$79.99",
      img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      title: "UI/UX Design Essentials",
      instructor: "Mark Wilson",
      price: "$39.99",
      img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=400&q=80"
    }
  ];

  if (!userData) return <h2>Loading dashboard...</h2>;

  return (
    <div className="dashboard-wrapper">
      {/* Header */}
      <header className="dashboard-header">
        <h1>{userData.dashboard}</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="profile">
          <div className="avatar">
            {userData.name ? userData.name[0].toUpperCase() : "U"}
          </div>
          <p className="username">{userData.name}</p>
          <p className="role">Role: {userData.role}</p>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li>My Courses</li>
            <li>Wishlist</li>
            <li>Categories</li>
            <li>Settings</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        <h2>Recommended Courses</h2>
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <img src={course.img} alt={course.title} />
              <div className="course-info">
                <h3>{course.title}</h3>
                <p>Instructor: {course.instructor}</p>
                <p className="course-price">{course.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
