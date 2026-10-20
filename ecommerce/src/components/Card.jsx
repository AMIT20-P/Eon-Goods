import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({ id, picture, heading, subheading }) => {
  return (
    <Link to={`/product/${id}`} className='group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-amber-100/60 transition-all duration-300 hover:-translate-y-1 border border-stone-100'>
      <div className='bg-stone-50 rounded-t-2xl mb-0 flex items-center justify-center overflow-hidden aspect-[3/4]'>
        <img
          src={picture}
          alt={heading}
          className='w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500'
        />
      </div>
      <div className='p-4 border-t border-stone-100'>
        <h2 className='font-bold text-base mb-1 text-slate-900 group-hover:text-amber-600 transition-colors duration-200'>{heading}</h2>
        <p className='text-sm text-slate-400 font-medium'>{subheading}</p>
      </div>
    </Link>
  );
};

export default Card
