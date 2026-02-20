import React from 'react'
import Link from 'next/link'


const Navbar = () => {
    const navLinks = [
        {
            name: "Home",
            href: '/'
        },
        {
            name: 'About',
            href: '/about'
        },
        {
            name: 'Contact',
            href: '/contact'
        }
    ]
  return (
    <nav className='flex justify-around items-center px-8 py-4 bg-black border-b border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]'>
      
      {/* Logo */}
      <Link href='/'>
      <span className='text-2xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'>
        ZIP <span className='text-white'>URL</span>
      </span>
      </Link>

      {/* Nav Links */}
      <ul className='flex gap-8'>
        {navLinks.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className='text-gray-300 hover:text-cyan-400 hover:drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] transition-all duration-300 tracking-wide text-sm uppercase font-medium'
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

    </nav>
  )
}

export default Navbar