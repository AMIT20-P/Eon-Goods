import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config(); // .env keys yahan load karo — index.js se pehle bhi

const router = express.Router();

// ── Razorpay instance banao using .env keys ──
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ────────────────────────────────────────────
// API 1: POST /api/payment/create-order
// Frontend is bolta hai: "ek order banao Razorpay pe"
// ────────────────────────────────────────────
router.post("/create-order", async (req, res) => {
    try {
        const { amount } = req.body; // Frontend total cart amount bhejta hai (in rupees)

        const options = {
            amount: amount * 100,   // Razorpay PAISE mein maangta hai (1 rupee = 100 paise)
            currency: "INR",
            receipt: `receipt_${Date.now()}`, // Unique receipt ID
        };

        // Razorpay pe order create karo
        const order = await razorpay.orders.create(options);

        // Order ID frontend ko wapas bhejo
        res.status(200).json({
            success: true,
            orderId: order.id,          // e.g. "order_xyz123"
            amount: order.amount,
            currency: order.currency,
            key: process.env.RAZORPAY_KEY_ID, // Frontend ko key chahiye popup ke liye
        });

    } catch (error) {
        console.error("Order creation failed:", error);
        res.status(500).json({ success: false, message: "Order creation failed" });
    }
});

// ────────────────────────────────────────────
// API 2: POST /api/payment/verify
// Payment hone ke baad Razorpay 3 cheezein deta hai:
//   razorpay_order_id, razorpay_payment_id, razorpay_signature
// Hum signature check karte hain — ye confirm karta hai payment genuine hai
// ────────────────────────────────────────────
router.post("/verify", (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        // Signature banane ka formula (Razorpay ka rule):
        // HMAC-SHA256(order_id + "|" + payment_id, secret_key)
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        // Jo Razorpay ne bheja vs jo humne calculate kiya — match karo
        if (expectedSignature === razorpay_signature) {
            // ✅ Payment genuine hai!
            res.status(200).json({ success: true, message: "Payment verified successfully!" });
        } else {
            // ❌ Signature match nahi — fake/tampered payment
            res.status(400).json({ success: false, message: "Payment verification failed!" });
        }

    } catch (error) {
        console.error("Verification error:", error);
        res.status(500).json({ success: false, message: "Server error during verification" });
    }
});

export default router;
