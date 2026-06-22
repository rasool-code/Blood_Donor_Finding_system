import { Link } from "react-router-dom";
import { FaTint } from "react-icons/fa";
import "../styles/AuthPage.css";

function AuthPage() {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <FaTint className="auth-logo" />

        <h1 className="auth-title">
          Blood Donor Finder
        </h1>

        <p className="auth-subtitle">
          Connect donors, save lives, and find blood
          quickly during emergencies with our smart
          blood donor management system.
        </p>

        <div className="d-grid gap-3">

          <Link
            to="/login"
            className="btn auth-btn auth-btn-login"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="btn auth-btn auth-btn-register"
          >
            Register
          </Link>

        </div>

        <div className="auth-footer">
          ❤️ Every Donation Can Save a Life
        </div>

      </div>

    </div>
  );
}

export default AuthPage;