import React from 'react'

const Splitcard = ({section}) => {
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

export default Splitcard
