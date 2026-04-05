import React from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md z-50 p-4">
        <nav className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="font-bold text-xl gradient-text">VENKATA NAGA KUMAR JALLIPALLI</h1>
          <ul className="flex gap-6">
            <li>
              <a href="#hero" className="hover:text-accent-purple transition-colors">Home</a>
            </li>
            <li>
              <a href="#about" className="hover:text-accent-purple transition-colors">About</a>
            </li>
            <li>
              <a href="#education" className="hover:text-accent-purple transition-colors">Education</a>
            </li>
            <li>
              <a href="#skills" className="hover:text-accent-purple transition-colors">Skills</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-accent-purple transition-colors">Projects</a>
            </li>
            <li>
              <a href="#certificates" className="hover:text-accent-purple transition-colors">Certificates</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-accent-purple transition-colors">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Sections */}
      <main className="pt-28 max-w-6xl mx-auto px-4 space-y-24">
        
        <motion.section
          id="hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Hero />
        </motion.section>

        <motion.section
          id="about"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <About />
        </motion.section>

        <motion.section
          id="education"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Education />
        </motion.section>

        {/* Skills Section Added */}
        <motion.section
          id="skills"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Skills />
        </motion.section>

        <motion.section
          id="projects"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Projects />
        </motion.section>

        <motion.section
          id="certificates"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Certificates />
        </motion.section>

        <motion.section
          id="contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Contact />
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400">
        © 2026 Venkata Naga Kumar Jallipalli. All rights reserved.
      </footer>
    </div>
  );
}

export default App;