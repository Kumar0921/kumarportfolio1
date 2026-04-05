import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "RAG-based Knowledge Extraction System",
    description: "Document-based AI question answering system using Retrieval-Augmented Generation.",
    points: [
      "Implemented semantic search using ChromaDB for retrieving relevant document content",
      "Used Google Gemini API to generate accurate context-based answers",
      "Developed FastAPI backend with interactive Gradio user interface"
    ],
    link: "https://github.com/Kumar0921/KnowBase_AI",
  },
  {
    title: "VoiceBridge – Real-Time Voice Translator",
    description: "Real-time speech-to-speech multilingual translation system.",
    points: [
      "Converted voice input into text using speech recognition",
      "Translated text into multiple languages using translation APIs",
      "Generated speech output using text-to-speech for real-time communication"
    ],
    link: "#",
  },
  {
    title: "DeepFake Detection using EfficientNet-B7",
    description: "Deep learning model for detecting fake videos.",
    points: [
      "Extracted frames from videos for deep learning model training",
      "Applied transfer learning using EfficientNet-B7 for improved accuracy",
      "Used majority voting to classify videos as real or fake"
    ],
    link: "https://www.kaggle.com/code/kumarjallipalli/deepfake-detection",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-800 text-slate-200 px-6 md:px-20">
      <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-12 text-center">
        My Projects
      </h2>

      <div className="flex flex-col gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-900 p-8 rounded-xl shadow-lg cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px 5px rgba(139,92,246,0.5)",
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-accent-purple mb-2">
              {index + 1}. {project.title}
            </h3>

            <p className="text-gray-400 mb-3">{project.description}</p>

            <ul className="text-gray-400 mb-4 list-disc list-inside">
              {project.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <a
              href={project.link}
              className="inline-block btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;