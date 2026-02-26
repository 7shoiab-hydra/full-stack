import { useNavigate } from "react-router-dom";
import "../App.css";

function Schedule() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="navbar">Class Schedule</div>

      <div className="schedule-container">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Subject</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Monday</td>
              <td>Full Stack Development</td>
              <td>10:00 AM - 12:00 PM</td>
            </tr>

            <tr>
              <td>Tuesday</td>
              <td>Data Structures</td>
              <td>1:00 PM - 3:00 PM</td>
            </tr>

            <tr>
              <td>Wednesday</td>
              <td>Database Systems</td>
              <td>11:00 AM - 1:00 PM</td>
            </tr>
          </tbody>
        </table>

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

export default Schedule;