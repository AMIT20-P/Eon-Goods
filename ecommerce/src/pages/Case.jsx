import React from 'react'
const Cases_Banner = '/assets/Cases_Banner.jpg'
const duckyleathercase = '/assets/ducky-leather-case.webp'
const leathermagwalletblack = '/assets/leather-mag-wallet-black.webp'
const iphoneAirleather = '/assets/iphoneAir-leather.webp'
const iphoneAirorange = '/assets/iphoneAir-orange.webp'
const iphoneAirscrambled = '/assets/iphoneAir-scrambled.webp'
const iphoneAirsilver = '/assets/iphoneAir-silver.webp'
const ipadM3duckyblue = '/assets/ipadM3-duckyblue.png'
const ipadM3green = '/assets/ipadM3-green.png'
const ipadM3red = '/assets/ipadM3-red.png'
const ipadM3trident = '/assets/ipadM3-trident.png'
const airpodBlack = '/assets/airpod-black.png'
const airpodDarling = '/assets/airpod-darling.png'
const airpodIgirisred = '/assets/airpod-igirisred.png'
const airpodIronzap = '/assets/airpod-ironzap.png'

import Card from '../components/Card'
const HorweenLeather = '/assets/HorweenLeather.webp'



const Case = () => {
  return (
    <div className='bg-gray-50'>
      <div>
        <img src={Cases_Banner} className='' />
      </div>
      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="ducky-leather-case" picture={duckyleathercase} heading="Modern Leather Case" subheading="iPhone 17 Series | Horween" />
          <Card id="leather-mag-wallet-black" picture={leathermagwalletblack} heading="Modern Leather Case" subheading="iPhone 17 Series | Horween" />
          {/* <Card id="modern-leather-case" picture={modernleathercase} heading="Modern Leather Case" subheading="iPhone 17 Series | Horween" />
          <Card id="modern-leather-case" picture={modernleathercase} heading="Modern Leather Case" subheading="iPhone 17 Series | Horween" /> */}
        </div>
      </div>
      <div className='flex flex-col text-5xl font-bold text-center bg-gray-50'>
        <h3 >Our Slimest Cases Yet</h3>
        <h2>iPhone Air</h2>
      </div>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="iphoneAirleather" picture={iphoneAirleather}   heading="iPhone Air Case " subheading="Ultra-Thin | Horween Leather | Leather" />
          <Card id="iphoneAirsilver" picture={iphoneAirsilver}   heading="iPhone Air Case " subheading="Ultra-Thin | Horween Leather | Silver" />
          <Card id="iphoneAirorange" picture={iphoneAirorange}   heading="iPhone Air Case " subheading="Ultra-Thin | Horween Leather | Orange" />
          <Card id="iphoneAirscrambled" picture={iphoneAirscrambled} heading="iPhone Air Case " subheading="Ultra-Thin | Horween Leather | Scrambled" />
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

      <h2 className='text-center text-6xl font-bold pt-15'>M3 iPad Cases</h2>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="ipad-leather-folio1" picture={ipadM3duckyblue} heading="iPad Leather Folio" subheading="M3 iPad | Horween Leather | Duckyblue" />
          <Card id="ipad-leather-folio2" picture={ipadM3green}     heading="iPad Leather Folio" subheading="M3 iPad | Horween Leather | Green" />
          <Card id="ipad-leather-folio3" picture={ipadM3red}       heading="iPad Leather Folio" subheading="M3 iPad | Horween Leather | Red" />
          <Card id="ipad-leather-folio4" picture={ipadM3trident}   heading="iPad Leather Folio" subheading="M3 iPad | Horween Leather | Rident" />
        </div>
      </div>

      <h2 className='text-center text-6xl font-bold pt-15'>AirPods Cases</h2>

      <div className='w-full px-10 py-10 '>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 pl-10 pr-10'>
          <Card id="airpods-leather-case" picture={airpodBlack}     heading="AirPods Leather Case" subheading="AirPods Pro | Horween Leather | Black" />
          <Card id="airpods-darling" picture={airpodDarling}   heading="AirPods Leather Case" subheading="AirPods Pro | Horween Leather | Darling" />
          <Card id="airpods-Igiris" picture={airpodIgirisred} heading="AirPods Leather Case" subheading="AirPods Pro | Horween Leather | Igiris" />
          <Card id="airpods-Ironzap" picture={airpodIronzap}   heading="AirPods Leather Case" subheading="AirPods Pro | Horween Leather | Ironzap" />
        </div>
      </div>


    </div>
  )
}

export default Case
