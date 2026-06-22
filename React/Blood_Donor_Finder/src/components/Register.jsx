import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const registerUser = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/register/",
        {
          username: form.username,
          email: form.email,
          password: form.password,
        }
      );

      alert("Registration Successful");

      navigate("/login");
    } catch (err) {
      alert("Registration Failed");
    }
  };

return (
  <div className="register-page">
    <div className="register-card">

      <div className="register-logo">
        <FaUserPlus size={60} color="#dc2626" />
      </div>

      <h2 className="register-title">
        Create Account
      </h2>

      <p className="register-subtitle">
        Join Blood Donor Finder and help save lives.
      </p>

      <form onSubmit={registerUser}>

        <input
          className="form-control register-input"
          placeholder="Username"
          onChange={(e) =>
            setForm({
              ...form,
              username: e.target.value,
            })
          }
        />

        <input
          className="form-control register-input"
          placeholder="Email Address"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          className="form-control register-input"
          placeholder="Password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <input
          type="password"
          className="form-control register-input"
          placeholder="Confirm Password"
          onChange={(e) =>
            setForm({
              ...form,
              confirmPassword: e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="register-btn"
        >
          Register
        </button>

      </form>

      <Link
        to="/login"
        className="login-link"
      >
        Already have an account? Login
      </Link>

      <div className="register-footer">
        ❤️ Every Donation Can Save a Life
      </div>

    </div>
  </div>
);
}

export default Register;