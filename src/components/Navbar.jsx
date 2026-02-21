import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='bg-blue-700 text-white p-4'>
      <Link to="/">Home</Link>
      <Link to="/about" className='ml-4'>About</Link>
      <Link to="/contact" className='ml-4'>Contact</Link>
    </div>
  )
}

export default Navbar
