import React from 'react'
import Card from '../components/Card'

const chargingBanner = '/assets/chargingBanner.jpg'
const charger1 = '/assets/charger1.webp'
const applecable = '/assets/Applecable1.webp'
const magpower1 = '/assets/mag-power1.png'
const magpower2 = '/assets/mag-power2.png'
const magpower3 = '/assets/mag-power3.png'
const magpower4 = '/assets/mag-power4.png'
const piccharger = '/assets/piccharger.webp'
const keypagepic2 = '/assets/keypagepic2.webp'
const HorweenLeather = '/assets/HorweenLeather.webp'

const Charging = () => {
  return (
    <div className='bg-gray-50'>

      {/* ── Hero Banner ── */}
      <div className='relative w-full overflow-hidden'>
        <img
          src={chargingBanner}
          alt="Charging accessories banner"
          className='w-full h-[70vh] object-cover object-center'
        />
        <div className='absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-6'>
          <p className='text-white/70 uppercase tracking-widest text-sm font-medium mb-3'>Charging</p>
          <h1 className='text-white text-6xl font-bold leading-tight max-w-2xl'>
            Power. <br /> Perfected.
          </h1>
          <p className='text-white/80 text-lg mt-4 max-w-xl leading-relaxed'>
            Premium charging cables and accessories built for everyday life. Durable, portable, and always reliable.
          </p>
        </div>
      </div>

      {/* ── USB-C Cables Section ── */}
      <div className='py-16 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-10'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2'>New Arrivals</p>
            <h2 className='text-5xl font-bold text-gray-900'>USB-C Cables</h2>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            <Card
              id="standone1"
              picture={charger1}
              heading="ChargeKey USB-C"
              subheading="USB-C to USB-C | Keyring"
            />
            <Card
              id="ruggedcable3m"
              picture={applecable}
              heading="Rugged Cable 3m"
              subheading="USB-C to USB-C | Braided"
            />
            <Card
              id="chargekey"
              picture={piccharger}
              heading="Sport Cable 2m"
              subheading="USB-C to Lightning | MFi"
            />
            <Card
              id="compactcable2m"
              picture={keypagepic2}
              heading="Compact Charger"
              subheading="30W | GaN Technology"
            />
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className='max-w-7xl mx-auto px-6'>
        <hr className='border-gray-200' />
      </div>

      {/* ── Editorial Split Banner ── */}
      <div className='max-w-7xl mx-auto my-16 px-6'>
        <div className='bg-white rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2'>
          <div className='flex flex-col justify-center p-14'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4'>Built Differently</p>
            <h2 className='text-5xl font-bold mb-6 text-gray-900 leading-tight'>
              Engineered for<br />Durability
            </h2>
            <p className='text-base text-gray-600 leading-relaxed'>
              Every Nomad cable is reinforced with braided nylon, strain-relief ends, and precision-tested connectors. These aren't disposable cables — they're built to last years, not months.
            </p>
            <button className='mt-8 self-start bg-black text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors'>
              Shop Cables
            </button>
          </div>
          <div className='h-80 md:h-auto'>
            <img
              src={HorweenLeather}
              alt="Durability craftsmanship"
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>

      {/* ── Wall Chargers Section ── */}
      <div className='py-8 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-10'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2'>Fast Charge</p>
            <h2 className='text-5xl font-bold text-gray-900'>Wall Chargers</h2>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            <Card
              id="magpower1"
              picture={magpower1}
              heading="Magnetic Power Bank"
              subheading="MagSafe | Multi-Device | Dark Grey"
            />
            <Card
              id="magpower2"
              picture={magpower2}
              heading="Wireless Pad"
              subheading="Magnetic Power Bank| Green"
            />
            <Card
              id="magpower3"
              picture={magpower3}
              heading="Magnetic Power Bank"
              subheading="65W | Dual Port GaN| Orange"
            />
            <Card
              id="magpower4"
              picture={magpower4}
              heading="Magnetic Power Bank"
              subheading="100W | USB-C PD | Custom Grizzed"
            />
          </div>
        </div>
      </div>
      <div className='h-20' />
    </div>
  )
}
export default Charging
