import { ShoppingCart, User, Search } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import React, { useState } from 'react'
import { toggleCart } from './cartSlice'
import { useDispatch } from 'react-redux'
import { megaMenuData } from './components/Data'
import Auth from './components/Auth'
import SearchModal from './components/SearchModal'



const Navbar = () => {
    const navlinks = [
        { name: "Best Seller", color: "text-amber-400", path: "/shop/bestseller" },
        { name: "Cases", path: "/shop/cases" },
        { name: "Watches", path: "/shop/watches" },
        { name: "Charging", path: "/shop/charging" },
        { name: "More Gears", path: "/shop/moregear" },
        { name: "Sale", color: "text-rose-400", path: "/shop/sales" },
    ]
    const dispatch = useDispatch()
    const [activeMenu, setactiveMenu] = useState(null)
    const [isAuthOpen, setIsAuthOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)


    return (
        <nav className='flex items-center px-10 py-4 bg-slate-950 sticky top-0 z-50 shadow-lg shadow-black/20' onMouseLeave={() => setactiveMenu(null)}>

            <Link to="/" className='text-3xl font-black tracking-wide cursor-pointer mr-12 text-white'>
                AZcrafts
            </Link>

            <ul className='flex items-center gap-10 flex-1 ml-50'>
                {navlinks.map((item, index) => (
                    <li key={index} onMouseEnter={() => setactiveMenu(item.name)}>
                        <NavLink to={item.path} className={({ isActive }) =>
                            `cursor-pointer font-semibold text-[15px] uppercase tracking-widest transition-all duration-200
                            ${item.color ? item.color : isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`
                        }>
                            {item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <div className='flex items-center gap-5 text-slate-400'>


                <User className='cursor-pointer hover:text-white transition-colors' onClick={() => setIsAuthOpen(true)} />
                {isAuthOpen && <Auth onClose={() => setIsAuthOpen(false)} />}

                <Search className='cursor-pointer hover:text-white transition-colors' onClick={() => setIsSearchOpen(true)} />
                {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} />}

                <button onClick={() => dispatch(toggleCart())} className='flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer'>
                    <ShoppingCart className='w-4 h-4' />
                    Cart
                </button>
            </div>

            {activeMenu && megaMenuData[activeMenu] && (
                <>
                    <div className='fixed inset-0 top-[72px] bg-black/50 backdrop-blur-[2px] z-30 transition-opacity pointer-events-none' />
                    <div className='absolute top-full left-1/2 -translate-x-1/2 w-[75%] bg-white shadow-2xl rounded-b-3xl z-40 transition-all duration-200 ease-in-out border-t-4 border-amber-400'>
                        <div className='max-w-[1400px] mx-auto px-12 py-8'>
                            <div className='grid grid-cols-4 gap-8'>
                                {megaMenuData[activeMenu].map((col, index) => (
                                    <div key={index} className='space-y-4'>
                                        <div className='rounded-xl overflow-hidden h-40 bg-stone-100'>
                                            <img
                                                src={col.pic}
                                                alt={col.title}
                                                className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                                            />
                                        </div>
                                        <h3 className='font-bold text-sm uppercase tracking-[0.15em] text-slate-900 border-b border-stone-200 pb-2'>{col.title}</h3>
                                        <ul className='space-y-1.5'>
                                            {col.items.map((item, i) => (
                                                <li key={i}>
                                                    <Link
                                                        to={item.path}
                                                        onClick={() => setactiveMenu(null)}
                                                        className='text-slate-500 hover:text-slate-900 text-base font-normal transition-colors cursor-pointer inline-block relative after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full'
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </nav>
    )
}

export default Navbar
