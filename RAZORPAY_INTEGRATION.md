# 💳 Razorpay Payment Gateway Integration
### React + Node.js (Express) — Test Mode Guide

---

## 📦 Prerequisites

- Node.js + Express backend
- React frontend with Redux (for cart state)
- Razorpay account → [razorpay.com](https://razorpay.com) (free)

---

## 🔑 Step 1 — Get Your API Keys

1. Login to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Go to **Settings → API Keys**
3. Make sure you're in **Test Mode** (toggle at top)
4. Click **Generate Key** → copy both keys

```
Key ID:     rzp_test_xxxxxxxxxx
Key Secret: xxxxxxxxxxxxxxxxxxxxxx
```

---

## 🛡️ Step 2 — Add Keys to `.env`

In your **backend** folder, add to `.env`:

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxx
```

> NEVER push `.env` to GitHub! Make sure `.env` is in your `.gitignore`.

---

## 📥 Step 3 — Install Razorpay Package

In your **backend** folder:

```bash
cd backend
npm install razorpay
```

---

## 🗂️ Step 4 — Create `payment.routes.js`

Create file: `backend/routes/payment.routes.js`

```js
import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config(); // Important: load .env here too (ES Module issue)

const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// API 1: Create Order
router.post("/create-order", async (req, res) => {
    try {
        const { amount } = req.body; // amount in rupees
        const options = {
            amount: amount * 100,          // Convert to paise (1 rupee = 100 paise)
            currency: "INR",
            receipt: "receipt_" + Date.now(),
        };
        const order = await razorpay.orders.create(options);
        res.status(200).json({
            success: true,
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            key: process.env.RAZORPAY_KEY_ID,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Order creation failed" });
    }
});

// API 2: Verify Payment Signature
router.post("/verify", (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");
        if (expectedSignature === razorpay_signature) {
            res.status(200).json({ success: true, message: "Payment verified!" });
        } else {
            res.status(400).json({ success: false, message: "Verification failed!" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
});

export default router;
```

---

## 🔗 Step 5 — Register Route in `index.js`

```js
import paymentRoutes from "./routes/payment.routes.js";

app.use("/api/payment", paymentRoutes);
```

---

## ⚛️ Step 6 — Add `clearCart` to Redux Slice

In `cartSlice.jsx`:

```js
clearCart: (state) => {
    state.items = [];
    localStorage.removeItem('cart');
},

// Update export:
export const { toggleCart, addItem, removeItem, clearCart } = cartSlice.actions;
```

---

## ⚛️ Step 7 — Frontend: Payment Logic

### 7a. Outside component — load Razorpay script:
```js
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
```

### 7b. Inside component — handlePayment function:
```js
const handlePayment = async () => {
  if (items.length === 0) { toast.error("Cart is empty!"); return; }

  const scriptLoaded = await loadRazorpayScript();
  if (!scriptLoaded) { toast.error("Razorpay failed to load."); return; }

  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    return sum + price * (item.quantity || 1);
  }, 0);

  const orderRes = await fetch("http://localhost:5500/api/payment/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: Math.round(total) }),
  });
  const orderData = await orderRes.json();
  if (!orderData.success) { toast.error("Could not create order."); return; }

  const options = {
    key: orderData.key,
    amount: orderData.amount,
    currency: orderData.currency,
    name: "YOUR STORE NAME",        // Change this
    description: "Order Payment",
    order_id: orderData.orderId,
    handler: async (response) => {
      const verifyRes = await fetch("http://localhost:5500/api/payment/verify", {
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
        toast.success("Payment Successful! 🎉");
        dispatch(clearCart());
        dispatch(toggleCart());
      } else {
        toast.error("Payment verification failed!");
      }
    },
    theme: { color: "#1a1a1a" }, // Change to your brand color
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
```

### 7c. Button:
```jsx
<button onClick={handlePayment}>Proceed to Pay 🔒</button>
```

---

## 🧪 Step 8 — Test with Fake Card

| Field | Value |
|---|---|
| Card Number | `4111 1111 1111 1111` |
| Expiry | Any future date (e.g. `12/26`) |
| CVV | Any 3 digits (e.g. `123`) |
| Name | Anything |

> No real money is deducted in Test Mode!

---

## 💡 Things to Change for a New Project

| What | Where | Change To |
|---|---|---|
| API Keys | `.env` | Your Razorpay test keys |
| Store name | `options.name` | Your business name |
| Theme color | `options.theme.color` | Your brand color |
| Backend URL | `fetch("http://localhost:5500/...")` | Your backend URL |
| Price format | `item.price.replace(...)` | Match your price format |

---

## 📁 Files to Copy to New Project

```
backend/
  ├── routes/payment.routes.js   copy as-is
  └── .env                       add your own keys

frontend/src/
  ├── cartSlice.jsx              add clearCart reducer
  └── CartDrawer.jsx             add loadRazorpayScript + handlePayment
```

---

## 🚀 Go Live (Production)

1. Razorpay Dashboard → Activate Account (submit business docs)
2. Generate Live Keys (`rzp_live_...`)
3. Replace test keys in `.env` with live keys
4. Deploy backend to production server

> Only use Live Keys on deployed production servers — never locally!
