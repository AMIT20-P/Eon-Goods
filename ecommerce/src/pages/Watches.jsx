import React from 'react'
const Cases_Banner = '/assets/Cases_Banner.jpg'
const modernleathercase = '/assets/modernleathercase.jpg'
const specialwatch1 = '/assets/specialwatch1.png'
const specialwatch2 = '/assets/specialwatch2.png'
const specialwatch3 = '/assets/specialwatch3.png'
const specialwatch4 = '/assets/specialwatch4.png'
const Watches_Banner = '/assets/watches_banner.png'
import Card from '../components/Card'
const HorweenLeather = '/assets/HorweenLeather.webp'
const AirpodsCase1 = '/assets/AirPodsCase1.webp'
const watchpagepic1 = '/assets/watchpagepic1.webp'
const watchpagepic2 = '/assets/watchpagepic2.webp'
const watchpagepic3 = '/assets/watchpagepic3.webp'
const watchpagepic4 = '/assets/watchpagepic4.webp'
const ruggedwatchpic1 = '/assets/ruggedwatchpic1.webp'
const ruggedwatchpic2 = '/assets/ruggedwatchpic2.webp'
const ruggedwatchpic3 = '/assets/ruggedwatchpic3.webp'
const ruggedwatchpic4 = '/assets/ruggedwatchpic4.webp'
const metalwatchpic2 = '/assets/metalwatchpic2.webp'
const metalwatchpic3 = '/assets/metalwatchpic3.webp'
const metalwatch1 = '/assets/metalwatch1.webp'
const Case = () => {
  const buttons = [
    {
      name: "tampo"
    },
    {
      name: "sports-bands"
    },
    {
      name: "rugged-bands"
    },
    {
      name: "metal-bands"
    },
    {
      name: "leather-bands"
    },
  ]
  return (
    <div className='bg-gray-50'>

      {/* Banner with HTML text overlay */}
      <div className='relative w-full h-[495px] overflow-hidden'>
        <img src={Watches_Banner} className='w-full h-full object-cover object-center' alt="Watch Bands Banner" />
        {/* Text overlay on the left */}
        <div className='absolute inset-0 flex flex-col justify-center pl-20'>
          <p className='text-white/60 text-sm font-semibold tracking-[0.25em] uppercase mb-3'>The MNOOW Collection</p>
          <h1 className='text-white text-6xl font-bold leading-tight mb-4'>Premium<br />Watch Bands</h1>
          <p className='text-white/80 text-lg font-light max-w-sm'>Engineered for Motion.<br />Crafted for Life.</p>
        </div>
      </div>

      <h1 className='text-center text-7xl font-bold'>Have a Look at
      </h1>
      <h1 className='text-center text-6xl font-bold'>Our Exciting Watch Bands</h1>
      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="specialwatchsec1" picture={specialwatch1} heading="Modern Leather watch" subheading="| Horween | Silver" />
          <Card id="specialwatchsec2" picture={specialwatch2} heading="Modern Leather Case" subheading="| Horween | Blue" />
          <Card id="specialwatchsec3" picture={specialwatch3} heading="Modern Leather Case" subheading="| Horween | Green" />
          <Card id="specialwatchsec4" picture={specialwatch4} heading="Modern Leather Case" subheading="| Horween | OG" />
        </div>
      </div>
      <div className='w-full flex justify-center items-center gap-20'>
        {buttons.map((items, index) => (
          <div key={index} className='items-center'>
            <button className='px-4 py-2 bg-black text-white rounded-3xl font-semibold'>{items.name}</button>
          </div>
        ))}
      </div>
      <div className='flex flex-col text-8xl font-bold text-center mt-25 bg-gray-50'>
        <h3 >Sports-Band</h3>
      </div>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="sport-band-grey" picture={watchpagepic1} heading="Sport Band" subheading="Waterproof | FKM Rubber | Light Grey" />
          <Card id="sport-band-fadeblue" picture={watchpagepic2} heading="Sport Band" subheading="Waterproof | FKM Rubber | Light Blue" />
          <Card id="sport-band-orange" picture={watchpagepic3} heading="Sport Band" subheading="Waterproof | FKM Rubber | Orange" />
          <Card id="sport-band-white" picture={watchpagepic4} heading="Sport Band" subheading="Waterproof | FKM Rubber | Silver" />
        </div>
      </div>

      <div className='flex flex-col text-8xl font-bold text-center mt-25 bg-gray-50'>
        <h3 >rugged-Band</h3>
      </div>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="rugged-band-pro1" picture={ruggedwatchpic1} heading="Rugged Band" subheading="Extreme Durability | FKM Rubber | Black" />
          <Card id="rugged-band-pro2" picture={ruggedwatchpic2} heading="Rugged Band" subheading="Extreme Durability | FKM Rubber | Orange" />
          <Card id="rugged-band-pro3" picture={ruggedwatchpic3} heading="Rugged Band" subheading="Extreme Durability | FKM Rubber | Yellow" />
          <Card id="rugged-band-pro4" picture={ruggedwatchpic4} heading="Rugged Band" subheading="Extreme Durability | FKM Rubber | Beige" />
        </div>
      </div>

      
      <div className='flex flex-col text-8xl font-bold text-center mt-25 bg-gray-50'>
        <h3 >Metal Band</h3>
      </div>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="metal-band-pro1" picture={metalwatch1} heading="Metal Band" subheading="Titanium | Polished Finish | Classic Black" />
          <Card id="metal-band-pro2" picture={metalwatchpic2} heading="Metal Band" subheading="Titanium | Polished Finish | Classic Silver" />
          <Card id="metal-band-pro3" picture={metalwatchpic3} heading="Metal Band" subheading="Titanium | Polished Finish | Classic Silver" />
        </div>
      </div>

      <div className='max-w-5xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm '>
        <div className='grid grid-cols-1 md:grid-cols-2'>

          <div className='flex flex-col justify-center p-12'>
            <h2 className='text-5xl font-bold mb-6'>Detail Obsessed</h2>
            <p className='text-base text-gray-700 leading-relaxed'>
              Our design process is all about iteration. We spend countless hours considering every detail to create the finest possible case. Whether it's refining the fit of a bumper or dialing in the perfect shade, we sweat the small stuff so you don't have to.
            </p>
          </div>
          <div className='flex items-center justify-center bg-gray-100 h-110px'>
            <img className='w-full h-full object-cover' src={HorweenLeather} alt="Detail Obsessed" />
          </div>
        </div>
      </div>
    </div>
  )
}
export default Case
