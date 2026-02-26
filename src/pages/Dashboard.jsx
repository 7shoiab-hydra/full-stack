import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");

    if (!savedEmail) {
      navigate("/");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userPassword");
    navigate("/");
  };

  return (
    <div>
      <div className="navbar">
        Student Route Map Dashboard

        <button
          style={{
            float: "right",
            background: "white",
            color: "#4f46e5",
            marginRight: "20px",
            padding: "5px 10px"
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="dashboard-container">
        <div className="card" onClick={() => navigate("/courses")}>
          <h2>📚 Courses</h2>
          <p>View and manage your courses</p>
        </div>

        <div className="card" onClick={() => navigate("/schedule")}>
          <h2>🗓 Schedule</h2>
          <p>Check your class schedule</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;