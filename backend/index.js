import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

dotenv.config();
const app = express();
const port = 5500;

// CORS must come FIRST before all other middleware
app.use(cors({
  origin: ["http://localhost:5173","http://localhost:5174", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/payment", paymentRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("DB connect successfully")).catch((err) => console.log("DB connection failed",err.message));

app.listen(port,()=>{
    console.log("server is running succesfully")
});