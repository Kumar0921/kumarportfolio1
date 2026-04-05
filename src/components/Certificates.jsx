import React from "react";
import { motion } from "framer-motion";

// Sample certificate data
const certificates = [
  {
    title: "AWS Certified Cloud Practitioner",
    platform: "Amazon Web Services",
    description: "Demonstrated foundational knowledge of AWS cloud concepts, services, pricing, and architecture.",
    link: "https://drive.google.com/file/d/1mE7LOydy8a84BC0JnYgMaIU4RqQAtiyS/view?usp=sharing",
  },
  {
    title: "Microsoft Certified - Azure AI Fundamentals",
    platform: "Microsoft",
    description: "Gained understanding of AI concepts, machine learning models, and Azure AI services.",
    link: "https://drive.google.com/file/d/1rpK4ztkAcnpGP4eYgaRbVk3rr8JmhQk2/view?usp=sharing",
  },
  {
    title: "Generative AI Professional",
    platform: "Oracle",
    description: "Learned generative AI concepts including LLMs, prompt engineering, and AI-powered applications.",
    link: "https://drive.google.com/file/d/1rk0cCPh1GbqtcalGooZ7EaqO8TnPhDYU/view?usp=sharing",
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 bg-gray-900 text-slate-200 px-6 md:px-20">
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold gradient-text mb-10 text-center"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        My Certificates
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {certificates.map((cert, index) => (
          <motion.a
            key={index}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <h3 className="text-xl font-bold text-accent-purple mb-2">{cert.title}</h3>
            <p className="text-gray-400">{cert.platform}</p>
            <p className="text-gray-500 mt-2 text-sm">{cert.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Certificates;