import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { allproducts, Mastercolour } from '../components/Data'
import { useDispatch } from 'react-redux'
import { addItem } from '../cartSlice'
import toast from 'react-hot-toast'
import { API_URL } from '../api'


const ProductPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeVariant, setActiveVariant] = useState(0);

    useEffect(() => {
        const getProduct = async () => {
            try {
                setLoading(true);

                // Fetch directly from DB by slug id
                const response = await fetch(`${API_URL}/api/products/slug/${id}`);

                if (response.ok) {
                    const dbData = await response.json();
                    // If DB has pageSections use them, else fallback to local
                    if (!dbData.pageSections || dbData.pageSections.length === 0) {
                        const localProduct = allproducts.find(item => item.id === id);
                        if (localProduct) dbData.pageSections = localProduct.pageSections;
                    }
                    setProduct(dbData);
                } else {
                    // DB not found → try local fallback
                    const localProduct = allproducts.find(item => item.id === id);
                    setProduct(localProduct || null);
                }
            } catch (err) {
                console.error("Network error:", err.message);
                const localProduct = allproducts.find(item => item.id === id);
                setProduct(localProduct || null);
            } finally {
                setLoading(false);
            }
        };

        if (id) getProduct();
    }, [id]);

    if (loading) {
        return (
            <div className='h-screen flex items-center justify-center'>
                <h1 className='text-2xl font-bold text-gray-400'>Loading...</h1>
            </div>
        );
    }

    if (!product) {
        return (
            <div className='h-screen flex items-center justify-center'>
                <h1 className='text-2xl font-bold text-gray-500'>Product Not Found!</h1>
            </div>
        );
    }


    return (
        <div className='w-full min-h-screen bg-gray-100'>
            <div className='max-w-[1440px] mx-auto px-6 md:px-16 py-10'>
                <div className='flex flex-col md:flex-row gap-10'>

                    {/* Product Image Section */}
                    <div className='w-full md:w-3/5'>
                        <div className='aspect-square rounded-2xl overflow-hidden'>
                            <img
                                src={product.img}
                                alt={product.name}
                                className='w-full h-full object-contain'
                            />
                        </div>
                    </div>

                    {/* Product Details Section */}
                    <div className='w-full md:w-2/5'>
                        <div className='md:sticky md:top-28 space-y-8'>

                            {/* Product Header */}
                            <div className="border-b border-gray-100 pb-6">
                                <p className='text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3'>
                                    In Stock & Ready to Ship
                                </p>
                                <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-2'>
                                    {product.name}
                                </h1>
                                <p className='text-xl text-gray-500 font-medium'>
                                    {product.subheading}
                                </p>
                            </div>

                            {/* Price Section */}
                            <div className='flex items-center gap-4'>
                                <span className='text-3xl font-bold'>{product.price}</span>
                                {/* Agar discount ho toh dikha sakte ho */}
                            </div>

                            {/* Description */}
                            <div className='py-4'>
                                <h3 className="font-bold text-sm uppercase tracking-wider mb-3">Overview</h3>
                                <p className='text-gray-600 leading-relaxed text-lg'>
                                    {product.description}
                                </p>
                            </div>

                            {/* Nomad Style Color Selection (Static for now) */}
                            <div className='space-y-4'>
                                <h3 className='font-bold text-sm uppercase tracking-wider'>Color</h3>
                                <div className='flex gap-4'>
                                    {(product.variants || []).map((variant, index) => {

                                        // 1. Pehle rang nikal lo (Simple variable mein)
                                        const colorCode = Mastercolour?.[variant.colorkey]?.code;

                                        return (
                                            <div
                                                key={index}
                                                onClick={() => setActiveVariant(index)}
                                                // 2. Sirf Background color yahan se set karo
                                                style={{ backgroundColor: colorCode }}
                                                // 3. Classes ko saaf rakho
                                                className={`w-12 h-12 rounded-full cursor-pointer border-2 transition-all 
                                                ${activeVariant === index ? "border-black" : "border-gray-200"}`}
                                            >
                                                
                                                <div className="w-full h-full rounded-full border border-white/20"></div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={() => {
                                    console.log('Adding product:', product);
                                    dispatch(addItem(product));
                                    toast.success('Added to your cart');
                                }}
                                className='w-full bg-black text-white py-5 rounded-full font-bold text-sm uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors shadow-lg active:scale-95'
                            >

                                Add to Cart
                            </button>

                            {/* Trust Badges / Shipping Info */}
                            <div className="pt-6 grid grid-cols-2 gap-4 border-t border-gray-100">
                                <div className="text-center">
                                    <p className="text-[10px] font-bold uppercase text-gray-400">Shipping</p>
                                    <p className="text-sm font-medium">Free over $150</p>
                                </div>
                                <div className="text-center border-l border-gray-100">
                                    <p className="text-[10px] font-bold uppercase text-gray-400">Warranty</p>
                                    <p className="text-sm font-medium">2 Year Limited</p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                <div className='mt-16'>
                    {product.pageSections?.map((section, index) => {

                        if (section.type === "productvid") {
                            return (
                                <div key={index} className='relative w-full h-[380px] md:h-[380px] overflow-hidden rounded-3xl mb-15'>
                                    <video
                                        src={section.vid}
                                        autoPlay
                                        muted
                                        loop
                                        className='w-full h-full object-cover'
                                    ></video>
                                    <div className='absolute inset-0 flex flex-col items-center justify-center text-white bg-black/20 px-6'>
                                        <p className='text-lg md:text-2xl lg:text-3xl font-medium tracking-wide mb-2 text-center max-w-4xl'>{section.discription}</p>
                                        <h2 className='text-4xl md:text-6xl lg:text-7xl font-bold text-center'>{section.title}</h2>
                                    </div>
                                </div>
                            );
                        }

                        if (section.type === "SplitSection") {
                            return (
                                <div key={index} className={`w-full py-12 ${section.bgcolor || "bg-white"}`}>
                                    <div className={`flex flex-col ${section.layout === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 max-w-[1200px] mx-auto px-6`}>
                                        <div className="w-full md:w-1/2">
                                            <img src={section.image} alt={section.title} className="w-full object-contain" />
                                        </div>

                                        <div className='w-full md:w-1/2 space-y-4'>
                                            <h2 className='text-5xl font-bold tracking-tight'>{section.title}</h2>
                                            <p className='text-xl text-gray-600 leading-relaxed'>{section.description}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        }

                        if (section.type == "SingleSection") {
                            return (
                                <div key={index} className="w-full mb-16">
                                    <div className='relative w-full overflow-hidden rounded-3xl'>
                                        <img className='w-full h-full object-cover' src={section.image} alt={section.title || ''} />
                                    </div>
                                </div>
                            )
                        }
                    })}
                </div>
            </div>
        </div >
    );
};

export default ProductPage;
