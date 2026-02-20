import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className='min-h-full bg-black text-white py-16 px-4'>

      <div className='max-w-4xl mx-auto flex flex-col gap-16'>

        {/* Hero Section */}
        <div className='flex flex-col gap-4 text-center'>
          <h1 className='text-5xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'>
            About <span className='text-white'>ZIP URL</span>
          </h1>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed'>
            ZIP URL is a fast, free, and simple URL shortener built to make sharing links easier than ever.
          </p>
        </div>

        {/* Divider */}
        <div className='w-full h-px bg-cyan-400/20' />

        {/* Mission Section */}
        <div className='flex flex-col gap-4'>
          <h2 className='text-2xl font-bold text-cyan-400 tracking-widest uppercase'>
            Our Mission
          </h2>
          <p className='text-gray-400 leading-relaxed'>
            We believe sharing links should be simple, clean, and fast. ZIP URL was built to strip away the complexity and give you a powerful tool that just works — no sign-up required, no hidden fees, no clutter.
          </p>
        </div>

        {/* Stats Section */}
        <div className='grid grid-cols-3 gap-6'>
          {[
            { stat: '10K+', label: 'Links Shortened' },
            { stat: '99.9%', label: 'Uptime' },
            { stat: '100%', label: 'Free Forever' },
          ].map((item) => (
            <div
              key={item.label}
              className='flex flex-col items-center gap-2 border border-cyan-400/30 rounded-md py-8 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300'
            >
              <span className='text-4xl font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'>
                {item.stat}
              </span>
              <span className='text-gray-500 text-sm uppercase tracking-widest'>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className='w-full h-px bg-cyan-400/20' />

        {/* Features Section */}
        <div className='flex flex-col gap-6'>
          <h2 className='text-2xl font-bold text-cyan-400 tracking-widest uppercase'>
            Why ZIP URL?
          </h2>
          <div className='grid grid-cols-2 gap-6'>
            {[
              { title: '⚡ Lightning Fast', desc: 'Shorten and redirect URLs in milliseconds.' },
              { title: '🔒 Secure', desc: 'All links are safe and monitored for malicious activity.' },
              { title: '🆓 Free Forever', desc: 'No hidden costs, no premium tiers. Always free.' },
              { title: '📊 Simple', desc: 'Clean interface with no unnecessary complexity.' },
            ].map((item) => (
              <div
                key={item.title}
                className='flex flex-col gap-2 border border-cyan-400/20 rounded-md p-6 hover:border-cyan-400/60 hover:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all duration-300'
              >
                <h3 className='text-white font-semibold tracking-wide'>{item.title}</h3>
                <p className='text-gray-500 text-sm leading-relaxed'>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className='w-full h-px bg-cyan-400/20' />

        {/* CTA */}
        <div className='flex flex-col items-center gap-6 text-center'>
          <h2 className='text-3xl font-bold text-white tracking-wide'>
            Ready to shorten your first link?
          </h2>
          <Link
            href='/'
            className='px-8 py-3 bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-md hover:bg-transparent hover:text-cyan-400 border border-transparent hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all duration-300'
          >
            Get Started
          </Link>
        </div>

      </div>
    </div>
  )
}

export default page