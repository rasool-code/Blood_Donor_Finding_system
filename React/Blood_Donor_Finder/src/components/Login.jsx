import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaTint } from "react-icons/fa";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          username,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.access
      );

      navigate("/home");
    } catch {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="text-center mb-3">
          <FaTint
            size={60}
            color="#dc2626"
          />
        </div>

        <h2 className="login-title">
          Welcome Back
        </h2>

        <p className="login-subtitle">
          Login to Blood Donor Finder
        </p>

        <form onSubmit={loginUser}>

          <input
            type="text"
            className="form-control login-input"
            placeholder="Username"
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="password"
            className="form-control login-input"
            placeholder="Password"
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        <Link
          to="/register"
          className="register-link"
        >
          Create New Account
        </Link>

        <div className="login-footer">
          ❤️ Every Donation Can Save a Life
        </div>

      </div>
    </div>
  );
}

export default Login;