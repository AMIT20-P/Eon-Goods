import React from 'react'
import Card from '../components/Card'

const moregearBanner = '/assets/moregearbanner.jpg'
const picwallet = '/assets/picwallet.webp'
const leatherwallet = '/assets/leatherwallet.webp'
const homeseccard = '/assets/homeseccard.webp'
const keypagepic = '/assets/keypagepic.webp'
const keypagepic2 = '/assets/keypagepic2.webp'
const keypagepic3 = '/assets/keypagepic3.webp'
const slim = '/assets/slim.webp'
const walletphonecombo = '/assets/wallet_phone_combo.webp'
const HorweenLeather = '/assets/HorweenLeather.webp'

const Moregear = () => {
  return (
    <div className='bg-gray-50'>

      {/* ── Hero Banner ── */}
      <div className='relative w-full overflow-hidden'>
        <img
          src={moregearBanner}
          alt="More Gear — Everyday Carry"
          className='w-full h-[70vh] object-cover object-center'
        />
        <div className='absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6'>
          <p className='text-white/70 uppercase tracking-widest text-sm font-medium mb-3'>Nomad Everyday Carry</p>
          <h1 className='text-white text-6xl font-bold leading-tight max-w-2xl'>
            Carry Less. <br /> Carry Better.
          </h1>
          <p className='text-white/80 text-lg mt-4 max-w-xl leading-relaxed'>
            Wallets, key accessories, and everyday essentials crafted in premium Horween leather — designed to age beautifully with you.
          </p>
        </div>
      </div>

      {/* ── Wallets Section ── */}
      <div className='py-16 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-10'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2'>Horween Leather</p>
            <h2 className='text-5xl font-bold text-gray-900'>Wallets</h2>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            <Card
              id="leather-mag-wallet"
              picture={picwallet}
              heading="Card Wallet Plus"
              subheading="Horween Leather | Up to 8 Cards"
            />
            <Card
              id="leather-mag-wallet"
              picture={leatherwallet}
              heading="Slim Wallet"
              subheading="Horween Leather | Up to 5 Cards"
            />
            <Card
              id="leather-mag-wallet"
              picture={walletphonecombo}
              heading="Leather Mag Wallet"
              subheading="MagSafe | Find My Tracking"
            />
            <Card
              id="leather-mag-wallet"
              picture={slim}
              heading="Bifold Wallet"
              subheading="Horween Leather | ID Window"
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
          <div className='h-80 md:h-auto'>
            <img
              src={homeseccard}
              alt="Horween leather craftsmanship"
              className='w-full h-full object-cover'
            />
          </div>
          <div className='flex flex-col justify-center p-14'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4'>The Nomad Difference</p>
            <h2 className='text-5xl font-bold mb-6 text-gray-900 leading-tight'>
              Leather That<br />Tells a Story
            </h2>
            <p className='text-base text-gray-600 leading-relaxed'>
              Horween leather is sourced directly from Chicago's oldest tannery. Each hide is hand-selected for its grain and character, then vegetable-tanned for a rich, natural finish. Your wallet will look better at year one than day one.
            </p>
            <button className='mt-8 self-start bg-black text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors'>
              Shop Wallets
            </button>
          </div>
        </div>
      </div>

      {/* ── Key Accessories Section ── */}
      <div className='py-8 px-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-10'>
            <p className='text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2'>On Your Keys</p>
            <h2 className='text-5xl font-bold text-gray-900'>Key Accessories</h2>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            <Card
              id="chargekey"
              picture={keypagepic}
              heading="ChargeKey"
              subheading="USB-C | Keyring Cable"
            />
            <Card
              id="chargekey"
              picture={keypagepic2}
              heading="Key Clip"
              subheading="Titanium | Carabiner Style"
            />
            <Card
              id="chargekey"
              picture={keypagepic3}
              heading="Key Organizer"
              subheading="Horween Leather | 4 Keys"
            />
            <Card
              id="leather-mag-wallet"
              picture={HorweenLeather}
              heading="Leather Pouch"
              subheading="Horween Leather | AirTag Ready"
            />
          </div>
        </div>
      </div>

      <div className='h-20' />
    </div>
  )
}

export default Moregear
