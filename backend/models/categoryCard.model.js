import mongoose from "mongoose";

const categoryCardSchema = new mongoose.Schema({
    page: { type: String, required: true },   // "cases" / "watches" / "charging"
    section: { type: String, default: "" },   // "iphone" / "ipad" / "airpods" etc.
    img: { type: String, required: true },    // image shown on category page card
    name: { type: String, required: true },   // card heading
    subheading: { type: String, default: "" },
    productId: { type: String, required: true }, // which product to open on click
}, { timestamps: true });

export const CategoryCard = mongoose.model("CategoryCard", categoryCardSchema);
