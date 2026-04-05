import React from "react";
import { motion } from "framer-motion";

const educationList = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Vellore Institute of Technology - AP, Amaravati",
    year: "2022 - 2026 | CGPA: 8.61",
  },
  {
    degree: "Intermediate (MPC)",
    field: "Mathematics, Physics, Chemistry",
    institution: "Amaravati Junior College, Vijayawada",
    year: "2020 - 2022 | 75.7%",
  },
  {
    degree: "Secondary School",
    field: "Board of Secondary Education",
    institution: "Sri Krishnaveni School, Vijayawada",
    year: "2019 - 2020 | 88.29%",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-900 text-slate-200 px-6 md:px-20">
      <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-12 text-center">
        Education
      </h2>

      <div className="flex flex-col gap-12">
        {educationList.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 p-8 rounded-xl shadow-lg cursor-pointer"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px 5px rgba(139,92,246,0.5)",
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-accent-purple mb-2">
              {edu.degree} - {edu.field}
            </h3>
            <p className="text-gray-400 mb-1">{edu.institution}</p>
            <p className="text-gray-500">{edu.year}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;