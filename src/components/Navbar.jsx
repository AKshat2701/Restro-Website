import React from 'react'
import { Link } from "react-router-dom"
import { navLinks } from "../data/data"
import { MenuIcon } from 'lucide-react'


const Navbar = () => {
  return (
    <>
        <nav className='fixed top-0 z-20 px-auto w-full transition-all duration-300 bg-transparent'>
            
        <div className='flex items-center justify-between font-medium py-4 mx-auto'>

            {/* Logo*/}
            <Link to="/">
                <img src="/assets/logo.svg" alt="Website logo" />
            </Link>

            {/* Desktop Navigation link  */}
            <div className='hidden md:flex items-center gap-10'>
                {navLinks.map((link) => (
                <Link key={link.name} to={link.href} className='rounded-full  hover:text-zinc-600 hover:scale-110 transition-transform duration-300'>
                    {link.name}
                </Link>
            ))}

            </div>

            <Link to="#booking-process" className='hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition'>
                Book a table
            </Link>


            <button className='md:hidden bg-zinc-800 text-white p-2 rounded-md aspect-square'>
                <MenuIcon/>
            </button>
            
        </div>
        </nav>
    </>
  )
}

export default Navbar
