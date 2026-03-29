import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user details from localStorage
    const firstName = localStorage.getItem("first_name");
    const email = localStorage.getItem("email");

    if (firstName && email) {
      setUser({ firstName, email });
    } else {
      setUser(null);
    }
  }, []);

  
  const handleStartQuiz = () => navigate("/quiz");
  const handleRegister = () => navigate("/register");
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">Quiz Hub</h2>

      {user ? (
        
        <>
          <p className="welcome-text">Welcome,!</p>
          <p className="quote">“Learn. Improve. Repeat.”</p>

          <button className="action-btn" onClick={handleRegister}>
            Register
          </button>

       
        </>
      ) : (
        
        <>
          <p className="info-text">You need to register first to start the quiz.</p>

          <button className="action-btn" onClick={handleRegister}>
            Register Now
          </button>
        </>
      )}
    </div>
  );
}

export default Dashboard;