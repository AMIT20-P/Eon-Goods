import React from 'react'

const SplitSection = ({data}) => {
    const {
        image,
        title,
        description,
        layout="left",
        bgcolor="bg-white",
    }=data;

    const isReverse=layout==="right";k
  return (
    <div className={`w-full py-20 ${bgcolor}`}>
        <div className={`max-w-[1440px] mx-auto px-10 flex flex-col ${isReverse ? 'md:flex-row-reverse':'ms:flex-row'} items-center gap-16`}>
            <div>
                <img src={image} alt="title" className='w-full  object-cover rounded-2xl' />
            </div>

            <div className='w-fullmd:flex-1 space-y-6'>
                <h2 className='text-5xl font-bold tracking-tight text-gray-900'>{title}</h2>
                <p className='text-lg text-gray-600 leading-relaxed max-w-xl'>{description}</p>
            </div>
        </div>
    </div>
  )
}

export default SplitSection
