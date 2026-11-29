import React from 'react'
import { navLinks } from '../data'
import { a } from 'motion/react-client'
import { MenuIcon } from 'lucide-react'

const Navbar = () => {
  return (
    <>
        <nav className='fixed top-0 z-20 px-auto transition-all duration-30 w-full 0 bg-transparent'>

            <div className='flex items-center justify-between font-medium py-4 mx-auto max-w-7xl'>
                
                {/* Restro logo  */}
                <a href="/">
                    <img src="/assets/logo.svg" alt="Restro Logo" />
                </a>

                {/* desktop navigation links  */}
                <div className='hidden md:flex items-center gap-10'>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className='hover:text-zinc-600'>
                            {link.name}
                        </a>
                    ))}
                </div>


                {/* Book a table button  */}
                <a href="#booking-process" className='hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition'>
                    Book a Table
                </a>


                <button className='md:hidden bg-zinc-800 text-white p-2 rounded-md aspect-square'>
                    <MenuIcon/>
                </button>
            </div>
        </nav>

        {/* Mobile Navigation Drawer  */}
        <div>
            <div className='flex flex-col items-center space-y-6 font-medium'>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className='text-2xl text-zinc-800 hover:text-orange-500 transition'>
                            {link.name}
                        </a>
                    ))}
            </div>
        </div>
    </>
  )
}

export default Navbar
