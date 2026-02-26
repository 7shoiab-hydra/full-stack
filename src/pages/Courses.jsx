import { useNavigate } from "react-router-dom";
import "../App.css";

function Courses() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="navbar">My Courses</div>

      <div className="courses-container">
        <div className="grid">

          <div className="course-card">
            <h3>Full Stack Development</h3>
            <p>Learn React, Node, MongoDB</p>
          </div>

          <div className="course-card">
            <h3>Data Structures</h3>
            <p>Master Algorithms & Problem Solving</p>
          </div>

          <div className="course-card">
            <h3>Database Systems</h3>
            <p>SQL & Database Design</p>
          </div>

        </div>

        <button 
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Courses;