import React from 'react'
import {NavLink} from 'react-router-dom'

function Navbar() {
  return (
      <nav className="flex justify-between items-center p-6 bg-gray-950 text-white">
      <h1 className="text-2xl font-bold">MyPortfolio</h1>
      <div className="flex gap-6">
        <NavLink to="/" className="hover:text-teal-400 cursor-hover">Home</NavLink>
        <NavLink to="/about" className="hover:text-teal-400 cursor-hover">About</NavLink>
        <NavLink to="/projects" className="hover:text-teal-400 cursor-hover">Projects</NavLink>
        <NavLink to="/contact" className="hover:text-teal-400 cursor-hover">Contact</NavLink> 
       
      </div>
    </nav>  
  )
}   

export default Navbar
