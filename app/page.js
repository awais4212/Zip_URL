'use client'
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [url, setUrl] = useState('')
  const [shorturl, setShorturl] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const handleShorten = async () => {
    setError('')
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, shorturl })
    })
    const data = await response.json()
    if (response.ok) {
      setResult(`${window.location.origin}/${shorturl}`)
    } else {
      setError(data.error)
    }
  }

  return (
    <div className='min-h-full bg-black flex items-center justify-center px-4'>
      <div className='w-full max-w-2xl flex flex-col items-center gap-8 text-center'>

        <div className='flex flex-col gap-3'>
          <h1 className='text-5xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'>
            ZIP <span className='text-white'>URL</span>
          </h1>
          <p className='text-gray-500 text-sm tracking-wide'>
            Paste your long URL below and get a short, clean link instantly.
          </p>
        </div>

        <div className='w-full flex flex-col gap-4'>

          <div className='w-full flex items-center border border-cyan-400/40 hover:border-cyan-400 focus-within:border-cyan-400 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.3)] rounded-md transition-all duration-300'>
            <span className='text-cyan-400 text-xs uppercase tracking-widest px-4 border-r border-cyan-400/30 whitespace-nowrap'>URL</span>
            <input
              type='url'
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder='Enter your long URL...'
              className='flex-1 bg-transparent outline-none text-white px-5 py-4 text-sm placeholder:text-gray-600'
            />
          </div>

          <div className='w-full flex items-center border border-cyan-400/40 hover:border-cyan-400 focus-within:border-cyan-400 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.3)] rounded-md transition-all duration-300'>
            <span className='text-cyan-400 text-xs uppercase tracking-widest px-4 border-r border-cyan-400/30 whitespace-nowrap'>Short URL</span>
            <input
              type='text'
              value={shorturl}
              onChange={(e) => setShorturl(e.target.value)}
              placeholder='Enter your preferred short text...'
              className='flex-1 bg-transparent outline-none text-white px-5 py-4 text-sm placeholder:text-gray-600'
            />
          </div>

          <button
            onClick={handleShorten}
            className='w-full py-4 bg-cyan-400 text-black font-bold uppercase tracking-widest text-sm hover:bg-transparent hover:text-cyan-400 hover:border-cyan-400 border border-transparent hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] rounded-md transition-all duration-300'>
            Shorten
          </button>

          {/* Error */}
          {error && (
            <p className='text-red-400 text-sm tracking-wide'>{error}</p>
          )}

          {/* Result Box */}
          {result && (
            <div className='w-full flex items-center justify-between border border-cyan-400/20 rounded-md px-5 py-4 bg-cyan-400/5'>
              <span className='text-cyan-400 text-sm tracking-wide'><Link href={result}> {result}</Link></span>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className='text-xs text-black bg-cyan-400 px-4 py-1.5 rounded font-bold uppercase tracking-widest hover:bg-cyan-300 transition-all duration-300'>
                Copy
              </button>
            </div>
          )}

        </div>

        <p className='text-gray-600 text-xs tracking-wide'>
          Free to use. No sign-up required. Links never expire.
        </p>

      </div>
    </div>
  );
}