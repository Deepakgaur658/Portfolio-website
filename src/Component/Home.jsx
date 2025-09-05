import React from 'react'
import { motion } from "framer-motion";


function Home() {
  return (
  <motion.div
  className="flex flex-col md:flex-row items-center justify-center h-screen bg-gray-900 text-white gap-10"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -30 }}
  transition={{ duration: 0.6 }}
>
  {/* Profile Image */}
  <motion.img
    src="image.jpeg" 
    alt="Deepak Gaur"
    className="w-40 h-20 md:w-66 md:h-76 rounded-full border-4 border-teal-400 shadow-lg"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.2 }}
  />

  {/* Text Section */}
  <div className="text-center md:text-left">
    <h1 className="text-5xl font-bold text-teal-400">Hi, I’m Deepak 👋</h1>
    <p className="mt-4 text-lg text-gray-300">
      Web Developer | React | Javascript
    </p>
  </div>
</motion.div>

  )
}

export default Home
