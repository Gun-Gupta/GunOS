import { motion } from "framer-motion";
import "./world.css";
import { useEffect, useState } from "react";
import Hero from "../../components/Hero/Hero";
import Sidebar from "../../components/Sidebar/Sidebar";


export default function World() {
  return (
    <div className="world-layout">
      <Sidebar />
      <Hero />
    </div>
  );
}
