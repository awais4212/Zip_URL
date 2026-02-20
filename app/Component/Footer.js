import React from 'react'
import Link from 'next/link'

const navLinks = [
  { name: "Home", href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
]

const Footer = () => {
  return (
    <footer className='bg-black border-t border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] px-8 py-10'>
      
      <div className='flex justify-around items-start'>

        {/* Logo & Tagline */}
        <div className='flex flex-col gap-2'>
          <Link href='/' className='text-2xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'>
            ZIP <span className='text-white'>URL</span>
          </Link>
          <p className='text-gray-500 text-sm max-w-xs'>
            Shorten your links, amplify your reach. Fast, simple, and free.
          </p>
        </div>

        {/* Nav Links */}
        <div className='flex flex-col gap-3'>
          <h3 className='text-cyan-400 font-semibold uppercase tracking-widest text-sm'>
            Navigation
          </h3>
          <ul className='flex flex-col gap-2'>
            {navLinks.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className='text-gray-400 hover:text-cyan-400 hover:drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] transition-all duration-300 text-sm uppercase tracking-wide'
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div className='flex flex-col gap-3'>
          <h3 className='text-cyan-400 font-semibold uppercase tracking-widest text-sm'>
            Follow Us
          </h3>
          <Link
            href='https://github.com/awais4212'
            target='_blank'
            className='text-gray-400 hover:text-cyan-400 hover:drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] transition-all duration-300 text-sm uppercase tracking-wide'
          >
            GitHub
          </Link>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className='mt-10 border-t border-cyan-400/20 pt-4 text-center text-gray-600 text-xs tracking-wide'>
        © {new Date().getFullYear()} ZIP URL. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer