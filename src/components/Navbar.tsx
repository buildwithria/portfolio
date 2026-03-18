"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import ExpertiseModal from "./ExpertiseModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (item: string) => {
    if (item === "Expertise") {
      setExpertiseOpen(true);
    } else if (item === "Work") {
      document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
    } else if (item === "Let's Talk") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-6 flex justify-between items-center">

          {/* Left spacer (empty logo area) */}
          <div className="w-8" />

          {/* Nav links */}
          <div className="hidden md:flex gap-8 items-center">
            {["Expertise", "Work", "Let's Talk"].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                onClick={(e) => { e.preventDefault(); handleNav(item); }}
                className={`cursor-pointer transition-colors ${
                  scrolled ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile menu icon */}
          <motion.button
            className={`md:hidden ${scrolled ? "text-black" : "text-white"}`}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>

        </div>
      </motion.nav>

      <ExpertiseModal isOpen={expertiseOpen} onClose={() => setExpertiseOpen(false)} />
    </>
  );
}
