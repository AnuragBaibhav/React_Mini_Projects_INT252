import { useState } from 'react'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Contact from './Components/Contact'
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom' 

const App = () => {
  return (
    <>
    <BrowserRouter>

    <Navbar />
    <Routes>
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
