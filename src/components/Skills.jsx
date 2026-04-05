import React from "react";
import { motion } from "framer-motion";

const skillsList = [
  {
    category: "Programming Languages",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"]
  },
  {
    category: "Frameworks & Libraries",
    skills: [ "TensorFlow", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"]
  },
  {
    category: "Developer Tools",
    skills: ["VS Code", "Jupyter Notebook", "MySQL", "PowerPoint"]
  },
  {
    category: "Technologies",
    skills: ["GitHub", "MongoDB","AWS","Docker"]
  },
  {
    category: "Coursework",
    skills: ["DSA", "DBMS", "OOPs", "Computer Networks", "Operating Systems", "AI", "ML"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900 text-slate-200 px-6 md:px-20">
      
      <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-12 text-center">
        Skills
      </h2>

      <div className="flex flex-col gap-12">
        {skillsList.map((skill, index) => (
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
            <h3 className="text-2xl font-bold text-accent-purple mb-4">
              {skill.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {skill.skills.map((item, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-gray-900 rounded-lg text-gray-300 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Skills;