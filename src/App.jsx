import React from 'react'
import Portfolio from './Component/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Component/Home'
import About from './Component/About'
import Projects from './Component/Projects'
import Contact from './Component/Contact'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer';



function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    
  )
}

export default App
