import React from 'react'
import Card from '../components/Card'
const bsellerbanner = '/assets/Best_Sellers.jpg'
const iphone17red = '/assets/iphone17-red.png'
const iphone17green = '/assets/iphone17-green.png'
const iphone17special = '/assets/iphone17-special.png'
const obsessionbanner = '/assets/obsessionbanner.jpg'
const standone1 = '/assets/standone1.png'
const standone2 = '/assets/standone2.png'
const standone3 = '/assets/standone3.png'
const standone4 = '/assets/standone4.png'
const metalwatch1 = '/assets/metalwatch1.webp'
const metalwatch3 = '/assets/metalwatchpic3.webp'
const watchpagepic2 = '/assets/watchpagepic2.webp'
const ruggedwatchpic3 = '/assets/ruggedwatchpic3.webp'
const picphone = '/assets/picphone.webp'
const cable1 = '/assets/cable1.png'
const cable2 = '/assets/cable2.png'
const cable3 = '/assets/cable3.png'
const cable4 = '/assets/cable4.png'

const Bestseller = () => {
  return (
    <>
      <div className='relative w-full overflow-hidden'>
        <img className='w-full' src={bsellerbanner} alt="bestseller banner" />
        <div className='absolute inset-0 flex items-center justify-center px-10 md:px-20'>
          <div className='absolute inset-0 flex items-center justify-center flex-col'>
            <h1 className='text-white tracking-tight text-7xl font-bold'>
              Best Sellers
            </h1>
            <p className='text-4xl text-yellow-400 font-bold tracking-tight'>Now Featuring iphone 17 Cases</p>
          </div>
        </div>
      </div>

      <div className='w-full px-10 py-10 bg-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 p-20'>
          <Card id="modern-leather-case1" picture={iphone17red} heading="Modern Leather Case" subheading="iPhone 17 Series | Red" />
          <Card id="modern-leather-case2" picture={iphone17green} heading="Modern Leather Case" subheading="iPhone 17 Series | Green" />
          <Card id="modern-leather-case3" picture={iphone17special} heading="Modern Leather Case" subheading="iPhone 17 Series | Special" />
          <Card id="modern-leather-case4" picture={picphone} heading="Modern Leather Case" subheading="iPhone 17 Series | classic Brown" />
        </div>

      </div>

      <div className='max-w-5xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm '>
        <div className='grid grid-cols-1 md:grid-cols-2'>
          <div className='flex items-center justify-center bg-gray-100 h-110px'>
            <img className='w-full h-full object-cover' src={obsessionbanner} alt="Detail Obsessed" />
          </div>
          <div className='flex flex-col justify-center p-12'>
            <h2 className='text-4xl font-bold mb-6'>Detail Obsessed</h2>
            <p className='text-base text-gray-700 leading-relaxed'>
              Our design process is all about iteration. We spend countless hours considering every detail to create the finest possible case. Whether it's refining the fit of a bumper or dialing in the perfect shade, we sweat the small stuff so you don't have to.
            </p>
          </div>
        </div>
      </div>

      <div className='w-full mt-10 bg-gray-50'>
        <h2 className='flex text-6xl font-bold justify-center pt-10'>Wireless Charging</h2>
      </div>

      <div className='w-full px-10 py-10 bg-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 p-20'>
          <Card id="standone1" picture={standone1} heading="Stand One" subheading="2-in-1 Charging Hub (5th gen)" />
          <Card id="standone2" picture={standone2} heading="Stand One" subheading="2-in-1 Charging Hub (5th gen)" />
          <Card id="standone3" picture={standone3} heading="Stand One" subheading="2-in-1 Charging Hub (5th gen)" />
          <Card id="standone4" picture={standone4} heading="Stand One" subheading="2-in-1 Charging Hub (5th gen)" />
        </div>
      </div>

      <div className='w-full mt-10 bg-gray-50'>
        <h2 className='flex text-6xl font-bold justify-center pt-10'>Exciting Watches</h2>
      </div>

      <div className='w-full px-10 py-10 bg-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 p-20'>
          <Card id="metal-band-pro1" picture={metalwatch1} heading="Metal Band" subheading="Titanium | Polished Finish" />
          <Card id="rugged-band-pro3" picture={ruggedwatchpic3} heading="Rugged Band" subheading="Extreme Durability | FKM Rubber" />
          <Card id="sport-band-fadeblue" picture={watchpagepic2} heading="Sport Band" subheading="Waterproof | FKM Rubber" />
          <Card id="metal-band-pro3" picture={metalwatch3} heading="Metal Band" subheading="Titanium | Polished Finish" />
        </div>
      </div>

      <div className='w-full mt-10 bg-gray-50'>
        <h2 className='flex text-6xl font-bold justify-center pt-10'>Exciting Charging Cables</h2>
      </div>

      <div className='w-full px-10 py-10 bg-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 p-20'>
          <Card id="chargingcable1" picture={cable1} heading="Universal Cable-GREY" subheading="100W USB-C | Cable" />
          <Card id="chargingcable2" picture={cable2} heading="Universal Cable-BLACK" subheading="100W USB-C | Cable" />
          <Card id="chargingcable3" picture={cable3} heading="Universal Cable-ARMY BEIGE" subheading="100W USB-C | Cable" />
          <Card id="chargingcable4" picture={cable4} heading="Universal Cable-PURPLE" subheading="100W USB-C | Cable" />
        </div>
      </div>
    </>
  )
}
export default Bestseller
