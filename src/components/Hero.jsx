import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center px-6 md:px-20 gap-10 bg-lightBg">
      
      {/* Left: Profile Image */}
      <motion.div
        className="flex-1 flex justify-center items-center"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/kumarpic.jpeg"
          alt="Venkata Naga Kumar Jallipalli"
          className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-borderLight object-cover shadow-lg"
        />
      </motion.div>

      {/* Right: Text Content */}
      <motion.div
        className="flex-1 flex flex-col justify-center items-start gap-6"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold gradient-text leading-tight tracking-wide animate-fadeIn">
          Hi, I’m <span className="text-accentStart">Venkata Naga Kumar Jallipalli</span>
        </h1>

        {/* Description */}
        <p className="text-midText text-lg md:text-xl max-w-md animate-fadeIn">
          I’m an <span className="text-accentStart font-semibold">AI & ML enthusiast</span> building
          <span className="text-accentStart font-semibold"> intelligent, responsive,</span> and
          <span className="text-accentStart font-semibold"> interactive applications</span> that leverage
          machine learning to solve real-world problems.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-4 animate-fadeIn">
          <a href="#projects" className="btn">
            See My Work
          </a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-lg font-semibold border border-accentStart text-accentStart hover:bg-accentStart hover:text-white transition-all duration-300"
          >
            Let’s Talk
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
