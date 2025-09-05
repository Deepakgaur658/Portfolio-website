import React from "react";
import { motion } from "framer-motion";

function Contact() {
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
        Contact Me
      </motion.h2>

      {/* Contact Details */}
      <motion.p
        className="text-gray-300 text-lg mb-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        📧 Email:{" "}
        <a
          href="mailto:deepakgaur8527@gmail.com"
          className="text-teal-400 underline"
        >
          deepakgaur8527@gmail.com
        </a>
      </motion.p>

     {/* LinkedIn */}
      <motion.p
        className="text-gray-300 text-lg"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        🔗 LinkedIn:{" "}
        <a
          href="https://www.linkedin.com/in/deepak-gaur-895378382/"
          target="_blank"
          rel="noreferrer"
          className="text-teal-400 underline"
        >
          linkedin.com/in/deepak-gaur
        </a>
      </motion.p>

      {/* Github */}
      
      <motion.p
        className="text-gray-300 text-lg mt-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
       🐙 Github:{" "}
        <a
          href="https://github.com/Deepakgaur658"
          target="_blank"
          rel="noreferrer"
          className="text-teal-400 underline"
        >
          https://github.com/Deepakgaur658
        </a>
      </motion.p>

      {/* Mobile */}
       <motion.p
        className="text-gray-300 text-lg mb-4 mt-4"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        📱 Mobile:{" "}
        <a
          href="mailto:deepakgaur8527@gmail.com"
          className="text-teal-400 underline"
        >
          8527047502
        </a>
      </motion.p>

      {/* CV */}
      <motion.a
      href="Deepak gaur.pdf.pdf" 
      download
      className="mt-6 px-6 py-3 bg-teal-500 text-black font-semibold rounded-xl shadow-lg hover:bg-teal-600 transition"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      >
      📄 Download Resume
     </motion.a>


    </motion.div>
  );
}

export default Contact;
