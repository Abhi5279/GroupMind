import React from "react";
import { motion } from "framer-motion";

// --- "Fresh & Collaborative" Palette ---
const PALETTE = {
  background: "#F9F9F9",
  text: "#2F4F4F",
  primary: "#008080", // Modern Teal
  accent: "#FF7F50", // Warm Coral
};

// --- Animation Variants ---

// This variant will apply to the main card
const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      // This makes each child item animate in, one after the other
      staggerChildren: 0.2,
    },
  },
};

// This variant will apply to each item *inside* the card
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const AboutUs = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: PALETTE.background }}
    >
      {/* Main content card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-xl p-10 md:p-12 max-w-3xl w-full text-center"
      >
        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-extrabold tracking-tight"
          style={{ color: PALETTE.primary }}
        >
          TEAM{" "}
          <span
            style={{ color: PALETTE.accent }}
            className="animate-pulse" // Kept the pulse with the new accent color
          >
            404 ERROR
          </span>
        </motion.h1>

        {/* Sub-heading */}
        <motion.h2
          variants={itemVariants}
          className="mt-6 text-2xl font-bold" // Bolder font
          style={{ color: PALETTE.text }}
        >
          Under the Guidance of
        </motion.h2>

        {/* Names */}
        <motion.div
          variants={itemVariants}
          className="mt-3 space-y-1 text-lg font-semibold" // Bolder font
          style={{ color: PALETTE.text }}
        >
          <p>K.Logadharani</p>
          <p>M.Trishiraj</p>
        </motion.div>

        {/* Mission Statement */}
        <motion.p
          variants={itemVariants}
          className="mt-8 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
          style={{ color: PALETTE.text }}
        >
          We are{" "}
          <span className="font-bold" style={{ color: PALETTE.primary }}>
            Team 404 ERROR
          </span>
          , passionate innovators participating in this hackathon to create
          impactful solutions through technology, creativity, and teamwork.
        </motion.p>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="mt-12 text-sm text-slate-500" // A neutral gray for the footer
        >
          © {new Date().getFullYear()} Team 404 ERROR | Hackathon Project
        </motion.footer>
      </motion.div>
    </div>
  );
};

export default AboutUs;