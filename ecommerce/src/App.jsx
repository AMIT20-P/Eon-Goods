import './App.css'
import Navbar from './Navbar'
import Hero from './Hero'
import Essentials from './components/Essentials'
import { Route, Routes } from 'react-router-dom'
import Case from './pages/Case'
import Watches from './pages/Watches'
import Bestseller from './pages/Bestseller'
import Moregear from './pages/Moregear'
import Sale from './pages/Sale'
import Charging from './pages/Charging'
import ProductPage from './pages/ProductPage'
import CartDrawer from './CartDrawer'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'

function App() {

  return (
    <>
      <Toaster
        position='bottom-center' toastOptions={{
          style: {
            borderRadius: '50px',
            background: '#333',
            color: '#fff',
            fontSize: '14px'
          }
        }} />
      <Navbar />
      <CartDrawer />
      <Routes>
        <Route path='/' element={

          <>
            <Hero />
            <Essentials />
          </>
        } />
        <Route path='/shop/cases' element={<Case />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path='/shop/watches' element={<Watches />} />
        <Route path='/shop/bestseller' element={<Bestseller />} />
        <Route path='/shop/moregear' element={<Moregear />} />
        <Route path='/shop/sales' element={<Sale />} />
        <Route path='/shop/charging' element={<Charging />} />

      </Routes>
      <Footer />


    </>
  )
}
export default App
        
