import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
    },
    subheading: {
        type: String,
        default: "",
    },
    price: {
        type: String,
        required: true,
    },
    material: {
        type: String,
        default: "",
    },
    description: {
        type: String,
        default: "",
    },
    img: {
        type: String,
        default: "",
    },
    cardImages: [
        { type: String }
    ],
    variants: [
        {
            colorkey: { type: String },
        }
    ],
    pageSections: [
        {
            type: { type: String },
            layout: { type: String },
            image: { type: String },
            vid: { type: String },
            title: { type: String },
            description: { type: String },
            bgcolor: { type: String }
        }
    ],
    category: {
        type: String,
        default: "",
    },
    subcategory: {
        type: String,
        default: "",
    },
}, { timestamps: true });

export const Product = mongoose.model("Product", productSchema);
