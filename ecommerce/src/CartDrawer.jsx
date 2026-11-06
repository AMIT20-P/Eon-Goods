import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart, removeItem, clearCart } from './cartSlice.jsx';
import toast from 'react-hot-toast';
import { API_URL } from './api';

// ── Razorpay script dynamically load karne ka helper ──
// Razorpay ka checkout.js CDN se load karna padta hai — npm package nahi hota
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);   // Script load ho gaya
    script.onerror = () => resolve(false); // Script load fail
    document.body.appendChild(script);
  });
};

const CartDrawer = () => {
  const { items, isOpen } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // ── Cart ka total calculate karo ──
  // item.price = "$59.95" → parseFloat("59.95") = 59.95
  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, "")); // "$" hata ke number banao
    return sum + price * (item.quantity || 1);
  }, 0);

  // ────────────────────────────────────────────
  // STEP 5: handlePayment function
  // "Proceed to Pay" click hone pe ye run hoga
  // ────────────────────────────────────────────
  const handlePayment = async () => {

    if (items.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    // 1. Razorpay script load karo
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      toast.error("Razorpay failed to load. Check your internet.");
      return;
    }

    // 2. Backend se Order ID maango
    const orderRes = await fetch(`${API_URL}/api/payment/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: Math.round(total) }), // amount in rupees
    });

    const orderData = await orderRes.json();

    if (!orderData.success) {
      toast.error("Could not create order. Try again.");
      return;
    }

    // 3. Razorpay Checkout Popup options
    const options = {
      key: orderData.key,           // Key ID from backend
      amount: orderData.amount,     // Amount in paise (already × 100)
      currency: orderData.currency, // "INR"
      name: "MNOOW",                // Company name in popup
      description: "Premium Accessories",
      order_id: orderData.orderId,  // Order ID from Razorpay

      // ────────────────────────────────────────────
      // STEP 6: handler — payment hone ke baad chalega
      // Razorpay 3 values deta hai: order_id, payment_id, signature
      // ────────────────────────────────────────────
      handler: async (response) => {
        const verifyRes = await fetch(`${API_URL}/api/payment/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });

        const verifyData = await verifyRes.json();

        if (verifyData.success) {
          // ✅ Payment verified!
          toast.success("Payment Successful! 🎉 Order Confirmed!");
          dispatch(clearCart());     // Cart khali karo
          dispatch(toggleCart());    // Drawer band karo
        } else {
          // ❌ Signature mismatch — fake payment
          toast.error("Payment verification failed!");
        }
      },

      prefill: {
        name: "",    // User ka naam (optional)
        email: "",   // User ka email (optional)
      },

      theme: {
        color: "#1a1a1a", // Popup ka theme color
      },
    };

    // 4. Popup open karo
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100 z-[9998]' : 'opacity-0 pointer-events-none -z-10'}`}
        onClick={() => dispatch(toggleCart())}
      ></div>

      {/* Cart Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[400px] bg-white shadow-2xl transition-transform duration-500 ease-in-out z-[9999] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        <div className="p-6 h-full flex flex-col">

          {/* Header */}
          <div className="flex justify-between items-center border-b border-stone-100 pb-4 mb-2">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-wider text-slate-900">Your Cart</h2>
              <p className='text-xs text-slate-400 font-medium mt-0.5'>{items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>
            <button onClick={() => dispatch(toggleCart())} className="text-3xl font-light text-slate-400 hover:text-slate-900 transition-colors">×</button>
          </div>

          {/* Cart Items */}
          <div className="flex-grow overflow-y-auto py-4 space-y-3">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3">
                <div className='w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-2xl'>🛒</div>
                <p className="text-slate-400 text-sm font-medium">Your cart is empty.</p>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex gap-4 p-3 bg-stone-50 rounded-2xl border border-stone-100">
                  <img src={item.img} className="w-20 h-20 object-cover rounded-xl bg-white" alt="" />
                  <div className="flex-grow">
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-amber-600 font-semibold">{item.price}</p>
                    <p className="text-xs text-slate-400">Qty: {item.quantity}</p>
                    <button onClick={() => {
                      dispatch(removeItem(item.id));
                      toast.error('Removed from your cart');
                    }}
                      className="text-xs text-red-400 hover:text-red-600 font-semibold mt-1 transition-colors">Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer — Total + Pay Button */}
          <div className="border-t border-stone-100 pt-4">
            {items.length > 0 && (
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-500 font-medium">Total</span>
                <span className="text-slate-900 font-black text-lg">₹{total.toFixed(2)}</span>
              </div>
            )}
            <button
              onClick={handlePayment}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-amber-400 hover:text-slate-950 transition-all duration-300 text-sm">
              {items.length === 0 ? "Cart is Empty" : "Proceed to Pay 🔒"}
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default CartDrawer;
