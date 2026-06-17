import { motion } from "framer-motion";
import bloodHero from "../assets/blood-hero.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

    const openRegisterPage = () => {
    navigate("/register-donor");
  };

  const openRequestPage = () => {
    navigate("/request-blood");
  };
  const scrollToRequest = () => {
    document.getElementById("request-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-copy"
        >
          <h1 className="eyebrow">Save a Life</h1>

          <h2 style={{ color: "red" }}>
            Donate Blood, Be a Hero
          </h2>

          <p>
            Find blood donors near you in seconds.
            Every drop can make a difference.
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-lg"
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
              }}
              onClick={openRegisterPage}
            >
              Register as Donor
            </button>

            <button
              className="btn btn-lg request-btn"
              onClick={openRequestPage}
            >
              Request Blood
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-drop-card">
          <img
            src={bloodHero}
            alt="Blood Donation"
            className="hero-drop-image"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;