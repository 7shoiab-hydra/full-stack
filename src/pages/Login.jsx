import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
  const savedEmail = localStorage.getItem("userEmail");
  const savedPassword = localStorage.getItem("userPassword");

  if (email === savedEmail && password === savedPassword) {
    navigate("/dashboard");
  } else {
    alert("Please Signup First or Check Credentials");
  }
};

  return (
    <div className="container">
      <div className="title">Student Route Map</div>
      <div className="subtitle">Login to continue</div>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: "15px" }}>
  Don't have an account?{" "}
  <span
    style={{ color: "blue", cursor: "pointer" }}
    onClick={() => navigate("/signup")}
  >
    Signup
  </span>
</p>
    </div>
  );
}

export default Login;