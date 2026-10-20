import React from 'react'
const banner = '/assets/wide-hero.jpg'
const pic1 = '/assets/pic1.webp'
const pic2 = '/assets/pic2.webp'
const pic3 = '/assets/pic3.webp'
const pic4 = '/assets/pic4.webp'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate = useNavigate()

    const categorycard = [
        { name: "Best Seller", image: pic1, path: "/shop/bestseller" },
        { name: "Power", image: pic2, path: "/shop/charging" },
        { name: "Accessories", image: pic3, path: "/accessories" },
        { name: "Bands", image: pic4, path: "/shop/watches" },
    ]

    return (
        <>
            <div className='relative w-full overflow-hidden px-10 py-10 bg-slate-950'>

                <img src={banner} alt="banner pic" className='w-full rounded-3xl object-cover' style={{ maxHeight: '88vh' }} />

                {/* Gradient overlay */}
                <div className='absolute inset-0 mx-10 my-10 rounded-3xl bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent' />

                <div className='absolute inset-0 flex items-center px-10 md:px-20'>

                    <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
                        <h1 className='text-[5rem] md:text-[10rem] lg:text-[15rem] xl:text-[16rem] font-black tracking-tight leading-none select-none text-white/5'>
                            STRATOS
                        </h1>
                    </div>

                    <div className='relative z-10 max-w-xl ml-6 md:ml-12'>
                        <span className='inline-block bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-5'>
                            New — 2026 Collection
                        </span>
                        <h2 className='text-3xl md:text-5xl lg:text-6xl text-white font-black leading-tight mb-6'>
                            The first ever<br />hybrid band for<br />
                            <span className='text-amber-400'>Apple Watch.</span>
                        </h2>
                        <button
                            onClick={() => navigate('/shop/watches')}
                            className='bg-white text-slate-950 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-amber-400 transition-all duration-300'
                        >
                            Shop Now
                        </button>
                    </div>
                </div>
            </div>

            <div className='pl-20 pr-20 bg-stone-50 pb-16'>
                <h2 className='flex justify-center text-5xl font-black pt-16 pb-2 text-slate-900'>Shop by Category</h2>
                <p className='text-center text-slate-400 text-sm font-medium tracking-widest uppercase mb-10'>Find your perfect gear</p>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                    {categorycard.map((item, index) => (
                        <div
                            onClick={() => navigate(item.path)}
                            key={index}
                            className='cursor-pointer h-44 rounded-2xl relative group overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300'
                        >
                            <img src={item.image} alt={item.name} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' />
                            <div className='absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent' />
                            <div className='absolute bottom-0 left-0 right-0 p-5'>
                                <h1 className='text-white text-xl font-black tracking-wide'>{item.name}</h1>
                                <span className='text-amber-400 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                                    Shop →
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Hero
