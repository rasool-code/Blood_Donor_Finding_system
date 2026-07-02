function Footer() {
  return (
    <footer id="footer" className="footer mt-5">

      <div className="container">

        <div className="row">

          <div className="col-md-3">
            <h5>About Us</h5>
            <p>
              Connecting blood donors with people in need.
              Save lives by donating blood.
            </p>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>
            <p><a href="#home">Home</a></p>
            <p><a href="#donors">Donors</a></p>
            <p><a href="#requests">Requests</a></p>
            <p><a href="#register-section">Register</a></p>
          </div>

          <div className="col-md-3">
            <h5>Contact Us</h5>
            <p>+91 9876543210</p>
            <p>support@bloodfinder.com</p>
          </div>

          <div className="col-md-3">
            <h5>Be a Hero</h5>
            <button className="btn btn-light">
              Register Now
            </button>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;