import { FaTint } from "react-icons/fa";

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
              <a className="nav-link" href="#home">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#donors">
                Donors
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#requests">
                Request Blood
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#register-section">
                Register
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#footer">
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