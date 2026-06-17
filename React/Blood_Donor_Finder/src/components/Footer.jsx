import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-shell" id="footer">
      <div className="footer-grid">

        <div>
          <h3>About Us</h3>
          <p>
            Connecting blood donors with people in need.
            Save lives by donating blood.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#home">Home</a>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/Donor-list">
              Find Donors
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/request-blood">
              Request Blood
              </Link>
            </li>

            <li>
                <Link className="nav-link" to="/register-donor">
                Register
                </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Contact Us</h3>

          <ul className="footer-contact">
            <li>
              <FiPhone />
              <span>+91 9876543210</span>
            </li>

            <li>
              <FiMail />
              <span>support@bloodfinder.com</span>
            </li>

            <li>
              <FiMapPin />
              <span>India</span>
            </li>
          </ul>
        </div>

        <div>
          <h3>Be a Hero</h3>

          <p>
            Donate blood and inspire others to save lives.
          </p>

          <button style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px' }}>
            <Link className="nav-link" to="/register-donor">
              Register Now
            </Link>
          </button>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Blood Donor Finder System. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;