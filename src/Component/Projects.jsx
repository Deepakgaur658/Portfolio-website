import React from 'react'
import { motion } from "framer-motion";
import projects from "../ProjectData";

function Projects() {
  return (
   <motion.div
      className="p-10 text-white bg-gray-900 min-h-screen"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-teal-500/40 transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold mb-3 text-teal-400">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-4">{project.description}</p>
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
              >
                GitHub
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-teal-500 text-black font-semibold rounded-lg hover:bg-teal-600 transition"
              >
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Projects
