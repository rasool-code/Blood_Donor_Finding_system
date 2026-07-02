import bloodHero from "../assets/blood-hero.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const openRegisterPage = () => {
    navigate("/register-donor");
  };

  const scrollToRequest = () => {
    document
      .getElementById("request-section")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1>Save a Life</h1>

            <h2>Donate Blood, Be a Hero</h2>

            <p>
              Find blood donors near you in seconds.
              Every drop can make a difference.
            </p>

            <button
              className="btn btn-danger me-3"
              onClick={openRegisterPage}
            >
              Register as Donor
            </button>

            <button
              className="btn btn-outline-danger"
              onClick={scrollToRequest}
            >
              Request Blood
            </button>
          </div>

          <div className="col-md-6 text-center">
            <img
              src={bloodHero}
              alt="Blood Donation"
              className="img-fluid"
              style={{ maxHeight: "350px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;