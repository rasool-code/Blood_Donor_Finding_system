import { FaTint } from "react-icons/fa";
import { Link } from "react-router-dom";


function Navbar() {

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">

      <div className="container">

        <a className="navbar-brand fw-bold" href="#home">
          <FaTint className="me-2" />
          Blood Donor Finder System
        </a>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/#home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/Donor-list">
              Find Donors
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/register-donor">
              Register
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/request-blood">
              Request Blood
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#footer">
                Contact
              </a>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;