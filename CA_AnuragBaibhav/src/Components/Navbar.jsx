import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-orange-400 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center text-orange-400 font-bold">
            E
          </div>
          <span className="text-xl font-bold">Employee Task Manager</span>
        </div>
      </div>
    </nav>
  )
}
export default Navbar
