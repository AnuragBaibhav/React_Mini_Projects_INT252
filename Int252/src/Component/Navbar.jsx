// import React, { useState } from 'react'

// const Navbar = () => {
//   const [open, setOpen] = useState(false)

//   return (
//     <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-50">
//       <div className="flex items-center">
//         <img
//           src="https://www.lpu.in/lpu-assets/images/logo/logo.svg"
//           alt="Logo"
//           className="h-20 w-auto"
//         />
//       </div>

//       <nav
//         className={`flex-col md:flex-row md:flex gap-6 text-base font-medium text-black-600 absolute md:static top-18 left-0 w-full md:w-auto bg-white md:bg-transparent px-6 md:px-0 py-4 md:py-0 transition-all duration-300 ease-in-out ${
//           open ? 'flex' : 'hidden'
//         }`}
//         aria-label="main navigation"
//       >
//         <a href="#home" className="hover:text-red-600">About</a>
//         <a href="#stores" className="hover:text-red-600">Admissions</a>
//         <a href="#gift" className="hover:text-red-600">Academics</a>
//         <a href="#corporate" className="hover:text-red-600">Campus Life</a>
//         <a href="#contact" className="hover:text-red-600">CONTACT</a>
//         <button className="bg-orange-400 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
//           Apply Now
//         </button>
//       </nav>
//         {console.log("hlo")}
//       <button
//         className="md:hidden text-3xl text-black-950 "
//         aria-expanded={open}
//         onClick={() => setOpen((v) => !v)}
//         aria-label="Toggle navigation"
//       >
//         {open ? '✕' : '☰'}
//       </button>
//     </header>
//       )
// }

// export default Navbar