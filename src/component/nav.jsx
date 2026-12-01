import React from 'react'
import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="flex justify-between  items-center px-4 py-6 border-b border-gray-200 bg-white ml-200 ">
  <ul className="flex items-center gap-8 text-sm font-medium text-gray-700 sm:text-base justify-between">
    <li><Link to="/" className="transition-colors hover:text-gray-900 ">Headphones</Link></li>
    <li><Link to="/wristwatch" className="transition-colors hover:text-gray-900 mx-7">Wristwatch</Link></li>
    <li><Link to="/bag" className="transition-colors hover:text-gray-900 ">Bags</Link></li>
  </ul>
</nav>
    </div>
  )
}

export default Nav     