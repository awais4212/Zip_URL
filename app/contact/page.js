import React from 'react'

const page = () => {
  return (
    <div className='min-h-full flex items-center justify-center py-16 px-4 bg-black'>
      
      <div className='w-full max-w-lg'>

        {/* Heading */}
        <h1 className='text-4xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] mb-2'>
          Contact <span className='text-white'>Us</span>
        </h1>
        <p className='text-gray-500 text-sm mb-8 tracking-wide'>
          Have a question or feedback? We'd love to hear from you.
        </p>

        {/* Form */}
        <div className='flex flex-col gap-5'>

          {/* Name */}
          <div className='flex flex-col gap-1'>
            <label className='text-cyan-400 text-xs uppercase tracking-widest'>Name</label>
            <input
              type='text'
              placeholder='John Doe'
              className='bg-transparent border border-cyan-400/40 focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.3)] outline-none text-white px-4 py-3 rounded-md text-sm transition-all duration-300 placeholder:text-gray-600'
            />
          </div>

          {/* Email */}
          <div className='flex flex-col gap-1'>
            <label className='text-cyan-400 text-xs uppercase tracking-widest'>Email</label>
            <input
              type='email'
              placeholder='john@example.com'
              className='bg-transparent border border-cyan-400/40 focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.3)] outline-none text-white px-4 py-3 rounded-md text-sm transition-all duration-300 placeholder:text-gray-600'
            />
          </div>

          {/* Subject */}
          <div className='flex flex-col gap-1'>
            <label className='text-cyan-400 text-xs uppercase tracking-widest'>Subject</label>
            <input
              type='text'
              placeholder='How can we help?'
              className='bg-transparent border border-cyan-400/40 focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.3)] outline-none text-white px-4 py-3 rounded-md text-sm transition-all duration-300 placeholder:text-gray-600'
            />
          </div>

          {/* Message */}
          <div className='flex flex-col gap-1'>
            <label className='text-cyan-400 text-xs uppercase tracking-widest'>Message</label>
            <textarea
              rows={5}
              placeholder='Write your message here...'
              className='bg-transparent border border-cyan-400/40 focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.3)] outline-none text-white px-4 py-3 rounded-md text-sm transition-all duration-300 placeholder:text-gray-600 resize-none'
            />
          </div>

          {/* Submit Button */}
          <button className='w-full py-3 bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-md hover:bg-transparent hover:text-cyan-400 hover:border-cyan-400 border border-transparent hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all duration-300'>
            Send Message
          </button>

        </div>
      </div>

    </div>
  )
}

export default page