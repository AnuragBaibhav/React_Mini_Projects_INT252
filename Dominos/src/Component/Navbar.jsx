import React, { useState } from 'react'

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center">
        <img
          src="https://www.dominos.co.in/assets/Logo@2x.png"
          alt="Domino's Logo"
          className="h-10 w-auto"
        />
      </div>

      <nav
        className={`flex-col md:flex-row md:flex gap-6 text-base font-medium text-blue-950 absolute md:static top-18 left-0 w-full md:w-auto bg-white md:bg-transparent px-6 md:px-0 py-4 md:py-0 transition-all duration-300 ease-in-out ${
          open ? 'flex' : 'hidden'
        }`}
        aria-label="main navigation"
      >
        <a href="#home" className="hover:text-red-600">OUR MENU</a>
        <a href="#stores" className="hover:text-red-600">DOMINO'S STORES</a>
        <a href="#gift" className="hover:text-red-600">GIFT CARD</a>
        <a href="#corporate" className="hover:text-red-600">CORPORATE ENQUIRY</a>
        <a href="#contact" className="hover:text-red-600">CONTACT</a>
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">
          DOWNLOAD APP
        </button>
      </nav>

      <button
        className="md:hidden text-3xl text-blue-950"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation"
      >
        {open ? '✕' : '☰'}
      </button>
    </header>
  )
}

export default Navbar