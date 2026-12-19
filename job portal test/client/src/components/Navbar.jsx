import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='px-3 py-4 flex items-center justify-between'>
     
      Job portal

     <div className='flex gap-3 text-sm'>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
     </div>

    </div>
  )
}

export default Navbar
