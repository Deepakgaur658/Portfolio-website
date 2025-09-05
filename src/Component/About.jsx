import React from 'react'
import { motion } from "framer-motion";

function About() {
  return (
    <motion.div
      className="p-10 text-white bg-gray-900 min-h-screen flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold mb-6 text-teal-400"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        About Me
      </motion.h2>

      {/* Paragraph */}
      <motion.p
        className="text-gray-300 text-lg max-w-2xl text-center leading-relaxed"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        Hi, I’m <span className="text-teal-400 font-semibold">Deepak</span>, 
        a passionate <span className="text-teal-400 font-semibold">Frontend Developer</span> from Delhi. 
        I specialize in building modern, responsive, and user-friendly web applications 
        using <span className="text-teal-400 font-semibold">React.js</span>,{" "}
        <span className="text-teal-400 font-semibold">Tailwind CSS</span>, and{" "}
        <span className="text-teal-400 font-semibold">JavaScript</span>. 
        <br /><br />
        I’ve worked on projects like an{" "}
        <a href="https://ecommerce-store-deepak.netlify.app/" target="_blank" rel="noreferrer" className="text-teal-400 underline">
          E-Commerce Store
        </a>{" "}
        and a{" "}
        <a href="https://weather-nova.netlify.app/" target="_blank" rel="noreferrer" className="text-teal-400 underline">
          Real-Time Weather App
        </a>, 
        focusing on clean UI, performance, and responsive design. 
        <br /><br />
        I have completed my <span className="text-teal-400 font-semibold">Graduation from Delhi University</span> 
        <br /><br />
        Alongside my technical skills, I bring{" "}
        <span className="text-teal-400 font-semibold">problem-solving</span>,{" "}
        <span className="text-teal-400 font-semibold">leadership</span>, and{" "}
        <span className="text-teal-400 font-semibold">communication</span> qualities 
        that help me collaborate effectively and keep learning new technologies.
      </motion.p>

      {/* Call to Action */}
      <motion.a
        href="/projects"
        className="mt-8 px-6 py-3 bg-teal-500 text-black font-semibold rounded-xl shadow-lg hover:bg-teal-600 transition"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        View My Projects
      </motion.a>
    </motion.div>
  )
}

export default About
