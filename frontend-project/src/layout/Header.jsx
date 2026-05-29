import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (

    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-lg">

      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6 p-5">

        <Link
          to={'/dashboard'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Dashboard
        </Link>

        <Link
          to={'/package'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Package
        </Link>

        <Link
          to={'/car'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Car
        </Link>

        <Link
          to={'/servicePackage'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Service Package
        </Link>

        <Link
          to={'/payment'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Payment
        </Link>

        <Link
          to={'/report'}
          className="text-white font-semibold hover:bg-white hover:text-purple-600 px-4 py-2 rounded-xl transition duration-300"
        >
          Report
        </Link>

      </div>

    </div>
  )
}

export default Header