import express from "express";
import { CategoryCard } from "../models/categoryCard.model.js";

const router = express.Router();

// GET /api/category-cards?page=cases
// GET /api/category-cards?page=watches&section=sport
router.get("/", async (req, res) => {
    try {
        const { page, section } = req.query;
        const filter = {};
        if (page) filter.page = page;
        if (section) filter.section = section;

        const cards = await CategoryCard.find(filter).sort({ createdAt: 1 });
        res.json(cards);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch category cards" });
    }
});

export default router;
