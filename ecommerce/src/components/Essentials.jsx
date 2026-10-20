import React from 'react'
import { allproducts, shopeveryleather } from './Data'
import Card from './Card'
import Videosec from './Videosec'
const Homeseccard = '/assets/homeseccard.webp'
import { Link } from 'lucide-react'
import { useNavigate } from 'react-router'

const Essentials = () => {
    const navigate = useNavigate();
    const essentialsProducts = allproducts.slice(0, 4);

    //the shop by category part is there in the hero.jsx component

    // Get the featured product and its video sections
    const featuredproduct = allproducts.find(p => p.id === "leather-mag-wallet");
    const videoSections = featuredproduct?.pageSections?.filter(s => s.type === "productvid") || [];

    return (
        <div className='w-full bg-stone-50'>

            {/* ── Everyday Essentials ── */}
            <div className='px-20 md:px-30 pt-20 pb-16'>
                <div className='mb-10'>
                    <p className='text-amber-500 text-xs font-black uppercase tracking-[0.25em] mb-2'>Curated Picks</p>
                    <h2 className='text-5xl font-black text-slate-900'>Everyday Essentials</h2>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-10'>
                    {essentialsProducts.map((item) => (
                        <Card
                            key={item.id}
                            id={item.id}
                            picture={item.img}
                            heading={item.name}
                            subheading={item.subheading}
                        />
                    ))}
                </div>
            </div>

            {/* ── Video Section ── */}
            {videoSections.map((section, index) => (
                <div key={index} className="px-20 md:px-30 pb-20">
                    <Videosec section={section} />
                </div>
            ))}

            {/* ── Feature Split Card ── */}
            <div className='px-20 md:px-30 pb-20'>
                <div className="w-full max-w-[1200px] mx-auto min-h-[500px] flex flex-col md:flex-row bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">

                    {/* Left Part: Text Section */}
                    <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-10 text-center space-y-4">
                        <p className="text-amber-400 text-xs font-black uppercase tracking-widest">Never lose it again</p>
                        <p className="text-lg md:text-xl font-bold text-white">
                            Lost Wallet? Never Again.
                        </p>
                        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
                            Tracking <span className='text-amber-400'>Card</span>
                        </h2>
                        <button
                            className="mt-6 bg-amber-400 text-slate-950 px-8 py-3 rounded-full font-black text-sm uppercase tracking-wider hover:bg-amber-300 transition-all duration-200"
                            onClick={() => navigate(`/product/leather-mag-wallet`)}
                        >
                            Shop Now
                        </button>
                    </div>

                    {/* Right Part: Image Section */}
                    <div className="w-full md:w-1/2 h-[300px] md:h-auto">
                        <img
                            src={Homeseccard}
                            alt="Tracking Card"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* ── Mission Statement ── */}
            <div className='bg-slate-950 py-16 px-10'>
                <h3 className='text-lg md:text-xl tracking-wide font-light text-slate-400 p-10 text-center max-w-4xl mx-auto leading-relaxed'>
                    We create products to keep the modern nomad <span className='text-amber-400 font-semibold'>charged</span>, <span className='text-amber-400 font-semibold'>protected</span>, and <span className='text-amber-400 font-semibold'>organized</span> on the go. Purposeful design and the requisite materials are at the core of everything we do.
                </h3>
            </div>

            {/* ── Shop Every Leather ── */}
            <div className='px-20 md:px-30 py-20 bg-stone-50'>
                <div className='mb-10'>
                    <p className='text-amber-500 text-xs font-black uppercase tracking-[0.25em] mb-2'>Premium Materials</p>
                    <h2 className='text-5xl font-black text-slate-900'>Shop Horween Leather</h2>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-10'>
                    {shopeveryleather.map((item, index) => (
                        <div key={index} className='group flex flex-col items-center relative cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
                            <img src={item.image} alt={item.title} className='w-full h-auto rounded-2xl group-hover:scale-105 transition-transform duration-500' />
                            <div className='absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent rounded-2xl' />
                            <div className='absolute bottom-0 left-0 right-0 p-4'>
                                <h2 className='text-white font-bold text-lg'>{item.title}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Essentials
