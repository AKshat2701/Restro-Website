import React from 'react'
import Animated from './Animated'
import { quickLinks, sitemapLinks, socialLinks } from '../data/data'
import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className='px-auto relative mt-44 overflow-hidden'>

        <div className='max-w-7xl mx-auto'>

            {/* row  */}
            <div className='flex flex-wrap gap-6 justify-between pb-8'>

                {/* Column 1 - Brand And Socials  */}
                
                <div className='flex flex-col items-start text-left'>

                    <Animated>
                        <img src="/assets/logo.svg" alt="logo" />
                    </Animated>

                    <Animated delay={0.2}>

                        <p className='mt-3 text-sm/5.5 text-zinc-600 max-w-81.25'>
                            Serving freshly prepared dishes with authentic flavors, premium ingredients and exceptional hospitality every day.
                        </p>

                    </Animated>

                    <div className='flex items-center gap-1.5 mt-6'>
                        {socialLinks.map((item, index) => (
                            <Animated key={index} delay={index * 0.05}>

                                <Link to={item.href}className="size-7.5 rounded-full border border-slate-300 grid place-content-center">{item.icon}</Link>

                            </Animated>
                        ))}
                    </div>

                </div>


                {/* Column 2 - Quicks Links  */}

                <div>
                    <p className='font-medium mb-5'>Quick Links</p>

                    <div className='flex flex-col gap-2.5'>
                        {quickLinks.map((link, index) => (
                            <Animated key={link.name} delay={index * 0.05}>

                                <Link to={link.href} className='text-zinc-600 hover:text-zinc-500'>
                                {link.name}</Link>

                            </Animated>
                        ))}
                    </div>
                </div>


                {/* Column 3 - Get In Touch  */}

                <div>
                    <p className='font-medium mb-5'>
                        Get In Touch
                    </p>

                    <div>  
                        <Animated delay={0.2}>
                            <Link to="mailto:akshatsrivastava1027@gmail.com<" className='flex items-center gap-1 text-zinc-600 hover:text-zinc-500'>
                            <Mail size={16} className='shrink-0'/>
                            akshatsrivastava1027@gmail.com</Link>
                        </Animated>

                        <Animated delay={0.2}>
                            <Link to="tel:+91 987-874-8290<" className='flex items-center gap-1 text-zinc-600 hover:text-zinc-500'>
                            <Phone size={16} className='shrink-0'/>
                            +91 987-874-8290
                            </Link>
                        </Animated>
                    </div>
                </div>


                {/* Column 4 - Sitemap  */}

                <div>
                    <p className='font-medium mb-5'>
                        Sitemap
                    </p>

                    <div className='flex flex-col gap-2.5'>

                        {sitemapLinks.map((link, index)=>(
                            <Animated key={link.name} delay={index * 0.05}>

                                <Link to={link.href} className='text-zinc-600 hover:text-zinc-500'>
                                {link.name}
                                </Link>

                            </Animated>
                        ))}

                    </div>
                </div>

            </div>

            {/* bottom bar  */}
            <div>

                <div className='border-t text-zinc-500 border-slate-200 py-4.5 flex justify-between items-center'>
                    <p>© 2026. All Right Reserved.</p>
                    <p>Designed by <Link to="https.akshatsrivastava.dev">Akshat Srivastava</Link></p>
                </div>

            </div>

        </div>

        {/* WaterMark logo backdrop  */}
        <div className='absolute inset-0 text-center select-none -z-1 pointer-events-none'>
            <span className='text-[300px] tracking-wide font-urbanist font-semibold text-zinc-100/70'>Restro</span>
        </div>
        
    </footer>
  )
}

export default Footer
