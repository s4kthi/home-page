import React from 'react'
import logo from '../assets/logo.jpg'

const Navbar = () => {
  return (
    <header className='bg-white w-full fixed shadow-md z-10'>
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
            
             {/* Logo */}
            <div className='flex space-x-2'>
                 <img
                 src={logo}
                    alt="Logo"
                    className="h-14 w-14"
                    />
            </div>

            {/* Nav link */}
            <nav className='text-[#003366] hidden md:flex space-x-6 font-medium'>
                <a href="#features" className="hover:text-[#0073E6]">Features</a>
                <a href="#Pricing" className="hover:text-[#0073E6]">Pricing</a>
                <a href="#Resources" className="hover:text-[#0073E6]">Resources</a>
                <a href="#About" className="hover:text-[#0073E6]">About</a>
               
            </nav>

            {/* Buttons */}
            <div className="flex space-x-3">
            <button className="px-4 py-2 rounded border border-[#0073E6] text-[#0073E6] hover:bg-[#0073E6] hover:text-white transition">
                Login
            </button>
            <button className="px-4 py-2 rounded bg-[#0073E6] text-white hover:bg-[#005bb5] transition">
                Get a Demo
            </button>
         </div>
        </div>
    </header>
  )
}

export default Navbar