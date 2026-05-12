import { motion } from "framer-motion";
import "./home.css";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const Home = () => {

  useEffect(() => {
    const speakOnce = () => {
      const msg = new SpeechSynthesisUtterance(
        "Welcome to Gun Gupta's world."
      );

      msg.lang = "en-US";
      msg.rate = 1;
      msg.pitch = 1;

      window.speechSynthesis.speak(msg);

      // run only once
      window.removeEventListener("click", speakOnce);
    };

    // trigger on first click anywhere
    window.addEventListener("click", speakOnce);

    return () => {
      window.removeEventListener("click", speakOnce);
    };
  }, []);

  return (
    <div className="home-wrapper">
      {/* Animated Background */}
      <div className="background-gradient"></div>
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <div className="particles"></div>
      
      {/* Main Content */}
      <div className="home-container">
        <motion.h1
          className="home-title"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          「 ✦ GUN GUPTA ✦ 」
        </motion.h1>

        <motion.p
          className="home-subtitle"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          ❮❮❮❮  AI Engineer & Full Stack Developer  ❯❯❯❯
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/world">
            <button className="home-btn">Enter System</button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;