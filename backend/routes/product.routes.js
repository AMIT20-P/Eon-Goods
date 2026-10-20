import express from "express";
import { Product } from "../models/product.model.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});


// SEARCH products by name/subheading/category
router.get("/search", async (req, res) => {
    try {
        const query = req.query.q || "";
        if (!query.trim()) return res.json([]);
        const results = await Product.find({
            $or: [
                { name: { $regex: query, $options: "i" } },
                { subheading: { $regex: query, $options: "i" } },
                { category: { $regex: query, $options: "i" } },
                { description: { $regex: query, $options: "i" } },
            ],
        }).limit(10);
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: "Search error", error: error.message });
    }
});

// GET single product by ID (MongoDB _id)

router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Invalid ID or server error", error: error.message });
    }
});

// GET single product by string Slug ID (e.g. "leather-mag-wallet")
router.get("/slug/:id", async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.id });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

export default router;
