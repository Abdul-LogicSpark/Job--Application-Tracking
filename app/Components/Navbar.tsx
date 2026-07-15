import React from 'react'
import { FaRegCircleUser } from "react-icons/fa6";

const Navbar = () => {
  return (
    <nav className='bg-gray-600 text-white flex justify-between px-8 py-3 font-bold' >
      <div>
        <p className='font-thin text-lg'>Job Tracker</p>
        </div>
      <div className='flex gap-8'>
        <p className='hover:text-gray-200 cursor-pointer'>Dashboard</p>
        <p className='hover:text-gray-200 cursor-pointer'>Application</p>
      </div>
      <div>
        <p className='flex gap-2 justify-center '>
         <FaRegCircleUser/> Abdul
        </p>
      </div> 
    </nav>
  )
}

export default Navbar
