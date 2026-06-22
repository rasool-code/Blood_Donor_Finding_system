import { FaTint } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
const navigate = useNavigate();
const location = useLocation();

const logout = () => {
localStorage.removeItem("token");
navigate("/login");
};

const goToFooter = () => {
if (location.pathname !== "/home") {
navigate("/home");

  setTimeout(() => {
    document
      .getElementById("footer")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }, 300);
} else {
  document
    .getElementById("footer")
    ?.scrollIntoView({
      behavior: "smooth",
    });
}

};

return ( <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top"> <div className="container">

    <Link
      className="navbar-brand fw-bold"
      to="/home"
    >
      <FaTint className="me-2" />
      Blood Donor Finder System
    </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#menu"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div
      className="collapse navbar-collapse"
      id="menu"
    >
      <ul className="navbar-nav ms-auto">

        <li className="nav-item">
          <Link
            className="nav-link"
            to="/home"
          >
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link"
            to="/donor-list"
          >
            Find Donors
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link"
            to="/register-donor"
          >
            Register
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link"
            to="/request-blood"
          >
            Request Blood
          </Link>
        </li>

        <li className="nav-item">
          <button
            className="nav-link btn btn-link"
            onClick={goToFooter}
          >
            Contact
          </button>
        </li>

        <li className="nav-item ms-2">
          <button
            className="btn btn-light"
            onClick={logout}
          >
            Logout
          </button>
        </li>

      </ul>
    </div>

  </div>
</nav>

);
}

export default Navbar;
