import React from 'react'

const Videosec = ({section}) => {
    return (
        <div className='relative w-full h-[380px] md:h-[380px] overflow-hidden rounded-3xl mb-8'>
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
    )
}

export default Videosec;
