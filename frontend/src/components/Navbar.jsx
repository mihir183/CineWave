import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-morphism shadow-xl py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link className="text-3xl font-bold text-gradient tracking-tighter" to="/">
          CineWave
        </Link>

        <div className="flex items-center space-x-6">
          <Link className="text-slate-300 hover:text-white transition-colors font-medium" to="/">
            Home
          </Link>
          <Link
            className="premium-btn px-6 py-2 rounded-full font-semibold text-white shadow-lg"
            to="/add"
          >
            + Add Film
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
