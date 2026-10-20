import React from 'react'
import { Link } from 'react-router-dom'
import { footerlink } from './Data'
import { Instagram, Facebook, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className='bg-slate-950 pt-16 pb-8'>
      <div className='max-w-7xl mx-auto px-8'>

        {/* Main Footer Grid */}
        <div className='grid grid-cols-2 md:grid-cols-5 gap-8 mb-12'>

          {/* Footer Link Columns */}
          {footerlink.map((section, index) => (
            <div key={index}>
              <h3 className='font-black text-white text-xs uppercase tracking-[0.15em] mb-5 pb-2 border-b border-white/10'>{section.heading}</h3>
              <ul className='space-y-3'>
                {section.links.map((item, linkIndex) => (
                  <li key={linkIndex}>
                    <Link to={item.path} className="text-slate-500 hover:text-amber-400 text-sm transition-colors duration-200">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Signup */}
          <div className='col-span-2 md:col-span-1'>
            <h3 className='font-black text-white text-xs uppercase tracking-[0.15em] mb-5 pb-2 border-b border-white/10'>Stay Updated</h3>
            <p className='text-sm text-slate-500 mb-4'>
              Exclusive drops, new arrivals & more.
            </p>
            <div className='flex flex-col gap-2'>
              <input
                type="email"
                placeholder="Email address"
                className='w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl focus:outline-none focus:border-amber-400/50 text-sm text-white placeholder-slate-600 transition-colors'
              />
              <button className='w-full px-6 py-2.5 bg-amber-400 text-slate-950 rounded-xl hover:bg-amber-300 text-sm font-black uppercase tracking-wider transition-all duration-200'>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className='flex justify-center gap-6 mb-8 pt-8 border-t border-white/8'>
          <a href="#" className='text-slate-500 hover:text-amber-400 transition-colors'>
            <Instagram size={22} />
          </a>
          <a href="#" className='text-slate-500 hover:text-amber-400 transition-colors'>
            <Facebook size={22} />
          </a>
          <a href="#" className='text-slate-500 hover:text-amber-400 transition-colors'>
            <Twitter size={22} />
          </a>
        </div>

        {/* Bottom Footer */}
        <div className='flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/8'>
          <div className='text-sm text-slate-600'>
            © 2026 <span className='text-white font-bold'>MNOOW™</span>. All rights reserved.
          </div>
          <div className='flex gap-6 text-sm text-slate-600'>
            <Link to="/manage-cookies" className='hover:text-amber-400 transition-colors'>Manage Cookies</Link>
            <Link to="/privacy" className='hover:text-amber-400 transition-colors'>Privacy</Link>
            <Link to="/terms" className='hover:text-amber-400 transition-colors'>Terms</Link>
            <Link to="/payment" className='hover:text-amber-400 transition-colors'>Payment</Link>
            <Link to="/accessibility" className='hover:text-amber-400 transition-colors'>Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
