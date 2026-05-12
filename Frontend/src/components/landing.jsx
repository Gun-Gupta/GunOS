import { motion } from "framer-motion";
import CyberBackground from "./cyberBackground";
import "../styles/landing.css";

export default function Landing() {
  return (
    <div className="landing-wrapper">
      <CyberBackground />

      <motion.div
        className="landing-container"
        initial={{ opacity: 0, y: -250 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
      >
        <h1 className="glitch-text">
          Gun Gupta’s World — Glitch. Create. Repeat.
        </h1>
        <p className="sub-text">Where Code Meets Neon</p>
      </motion.div>
    </div>
  );
}
