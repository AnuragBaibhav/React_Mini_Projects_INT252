// import React, { useState } from 'react'
// import './Navbar.css'
// import logo from '../assets/react.svg'

// const Navbar = () => {
//   const [open, setOpen] = useState(false)

//   return (
//     <header className="navbar">
//       <div className="logo">
//         <img src={logo} alt="logo" />
//         <span>AB</span>
//       </div>

//       <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="main navigation">
//         <a href="#home">Home</a>
//         <a href="#about">About Us</a>
//         <a href="#contact">Contact</a>
//         <div className="search">
//           <input type="search" placeholder="Search..." aria-label="Search site" />
//         </div>
//       </nav>

//       <button className="hamburger" aria-expanded={open} onClick={() => setOpen(v => !v)} aria-label="Toggle navigation">
//         {open ? '✕' : '☰'}
//       </button>
//     </header>
//   )
// }

// export default Navbar

import { useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => setDark((d) => !d);

  return (
    <div
      className={`max-w-md mx-auto mt-8 p-6 rounded-xl shadow-lg transition-colors ${
        dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <h2 className="text-xl font-semibold mb-2">Theme Switcher</h2>
      <p className="mb-4">Current theme: <span className="font-bold">{dark ? "Dark" : "Light"}</span></p>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
      >
        Switch Theme
      </button>
    </div>
  );
}
