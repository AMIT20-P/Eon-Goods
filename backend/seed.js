import mongoose from "mongoose";
import dotenv from "dotenv";
import { Product } from "./models/product.model.js";

dotenv.config();

const products = [
    {
        id: "leather-mag-wallet",
        name: "Leather Mag Wallet",
        subheading: "MagSafe & Find My Tracking",
        price: "$79.95",
        material: "Horween Leather",
        img: "/assets/picphone.webp",
        cardImages: ["/assets/picwallet.webp", "/assets/leatherwallet.webp", "/assets/homeseccard.webp"],
        description: "Leather Mag Wallet snaps securely onto your iPhone with MagSafe and is trackable with Apple Find My so you're never left searching.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
            { colorkey: "pink" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Horween Leather",
                description: "Quality. Character. Tradition."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/wallet_phone_combo.webp",
                title: "Built for MagSafe",
                description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/leatherwallet.webp",
                title: "The Horween Leather Look ",
                description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that’s exclusively yours. Complete the look with Modern Leather Case in matching Rustic Brown Horween® leather.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/slim.webp",
                title: "Slim by Design",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            }
        ],
        category: "wallets",
        subcategory: "magsafe",
    },
    //
    {
        id: "chargekey",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/piccharger.webp",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "mag-power1",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/magpower1.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },
    {
        id: "mag-power2",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/magpower2.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },
    {
        id: "mag-power3",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/magpower3.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "mag-power4",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/magpower4.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "standone1",
        name: "standone",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/standone1.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "standone2",
        name: "standone",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/standone2.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "standone3",
        name: "standone",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/standone3.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "standone4",
        name: "standone",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/standone4.png",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "chargingcable1",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/cable1.png",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "chargingcable2",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/cable2.png",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

     {
        id: "chargingcable3",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/cable3.png",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

     {
        id: "chargingcable4",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/cable4.png",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "ruggedcable3m",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/Applecable1.webp",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "compactcable2m",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: "/assets/keypagepic2.webp",
        cardImages: ["/assets/piccharger.webp", "/assets/Applecable1.webp", "/assets/charger1.webp"],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/horween_leather.mp4",
                title: "Built for Motion",
                description: "Gear that moves with you. Designed for performance, crafted for everyday life."
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic.webp",
                title: "Data Transfer",
                description: "ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/keypagepic2.webp",
                title: "Every Detail Matters",
                description: "Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic3.webp",
            },
            {
                type: "SingleSection",
                image: "/assets/keypagepic4.webp",
            }
        ],
        category: "charging",
        subcategory: "cables",
    },

    {
        id: "sport-band",
        name: "Sport Band",
        subheading: "Waterproof",
        price: "$70.95",
        material: "Premium FKM Rubber",
        img: "/assets/picwatch.webp",
        cardImages: ["/assets/watchpagepic1.webp", "/assets/watchpagepic2.webp", "/assets/watchpagepic3.webp", "/assets/watchpagepic4.webp", "/assets/sportswatchpagepic3.webp"],
        description: "Built to handle every challenge, Sport Band's streamlined design and waterproof FKM keep your Apple Watch secure and comfortable on your wrist.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
            { colorkey: "blue" },
            { colorkey: "pink" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "sport",
    },

    {
        id: "card-wallet-plus",
        name: "Card Wallet Plus",
        subheading: "Horween Leather",
        price: "$49.95",
        material: "Premium Horween Leather",
        img: "/assets/picwallet.webp",
        cardImages: ["/assets/picwallet.webp", "/assets/leatherwallet.webp", "/assets/walletpagepic2.webp"],
        description: "Hold up to 8 cards in this sleek minimalist wallet. Crafted from premium Horween leather that ages beautifully over time.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "red" },
        ],
        pageSections: [],
        category: "wallets",
        subcategory: "slim",
    },
    {
        id: "rugged-case",
        name: "Rugged Case",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: "/assets/picphone.webp",
        cardImages: ["/assets/picphone.webp", "/assets/navbarcasepic.webp", "/assets/modernleathercase.jpg", "/assets/homesecHorween_Cases.webp"],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        variants: [],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "modern-leather-case1",
        name: "iphone 17 case red",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: "/assets/iphone17-red.png",
        cardImages: ["/assets/picphone.webp", "/assets/navbarcasepic.webp", "/assets/modernleathercase.jpg", "/assets/homesecHorween_Cases.webp"],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        variants: [],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches." },
        ],
        category: "cases",
        subcategory: "iphone",
    },
    {
        id: "modern-leather-case2",
        name: "iphone 17 case red",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: "/assets/iphone17-green.png",
        cardImages: ["/assets/picphone.webp", "/assets/navbarcasepic.webp", "/assets/modernleathercase.jpg", "/assets/homesecHorween_Cases.webp"],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        variants: [],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches." },
        ],
        category: "cases",
        subcategory: "iphone",
    },
    {
        id: "modern-leather-case3",
        name: "iphone 17 case red",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: "/assets/iphone17-special.png",
        cardImages: ["/assets/picphone.webp", "/assets/navbarcasepic.webp", "/assets/modernleathercase.jpg", "/assets/homesecHorween_Cases.webp"],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        variants: [],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches." },
        ],
        category: "cases",
        subcategory: "iphone",
    },
    {
        id: "modern-leather-case4",
        name: "iphone 17 case red",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: "/assets/picphone.webp",
        cardImages: ["/assets/picphone.webp", "/assets/navbarcasepic.webp", "/assets/modernleathercase.jpg", "/assets/homesecHorween_Cases.webp"],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        variants: [],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches." },
        ],
        category: "cases",
        subcategory: "iphone",
    },


    {
        id: "ducky-leather-case",
        name: "Modern Leather Case",
        subheading: "iPhone 17 Series | Horween",
        price: "$59.95",
        material: "Horween Leather",
        img: "/assets/ducky-leather-case.webp",
        cardImages: ["/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp"],
        description: "Modern Leather Case wraps your iPhone in genuine Horween leather, offering a slim profile with a tactile grip that improves with every use. Precision cutouts and a microfiber lining keep your phone protected inside and out.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "blue" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "Modern Leather Case keeps your iPhone slim and protected. The full-grain leather is hand-selected for character and durability." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "leather-mag-wallet-black",
        name: "Modern Leather Case",
        subheading: "iPhone 17 Series | Horween",
        price: "$59.95",
        material: "Horween Leather",
        img: "/assets/leather-mag-wallet-black.webp",
        cardImages: ["/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp", "/assets/ducky-leather-case.webp"],
        description: "Modern Leather Case wraps your iPhone in genuine Horween leather, offering a slim profile with a tactile grip that improves with every use. Precision cutouts and a microfiber lining keep your phone protected inside and out.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "blue" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Slim by Design", description: "Modern Leather Case keeps your iPhone slim and protected. The full-grain leather is hand-selected for character and durability." },
        ],
        category: "cases",
        subcategory: "iphone",
    },



    {
        id: "iphoneAirleather",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/iphoneAir-leather.webp",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "iphoneAirorange",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/iphoneAir-orange.webp",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "iphoneAirscrambled",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/iphoneAir-scrambled.webp",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    {
        id: "iphoneAirsilver",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: "/assets/iphoneAir-silver.webp",
        cardImages: ["/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg", "/assets/modernleathercase.jpg"],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Engineered Thin", description: "Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk." },
        ],
        category: "cases",
        subcategory: "iphone",
    },

    //ipad m3

    {
        id: "ipad-leather-folio1",
        name: "iPad Leather Folio",
        subheading: "M3 iPad | Horween Leather",
        price: "$89.95",
        material: "Horween Leather",
        img: "/assets/ipadM3-duckyblue.png",
        cardImages: ["/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp"],
        description: "iPad Leather Folio wraps your M3 iPad in full-grain Horween leather with a precision magnetic closure. The built-in stand offers multiple viewing angles for work and media.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Work & Play Ready", description: "The integrated stand folds to three angles perfect for typing, reading, or watching content. The magnetic closure snaps shut with satisfying precision." },
        ],
        category: "cases",
        subcategory: "ipad",
    },

    {
        id: "ipad-leather-folio2",
        name: "iPad Leather Folio",
        subheading: "M3 iPad | Horween Leather",
        price: "$89.5",
        material: "Horween Leather",
        img: "/assets/ipadM3-green.png",
        cardImages: ["/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp"],
        description: "iPad Leather Folio wraps your M3 iPad in full-grain Horween leather with a precision magnetic closure. The built-in stand offers multiple viewing angles for work and media.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Work & Play Ready", description: "The integrated stand folds to three angles perfect for typing, reading, or watching content. The magnetic closure snaps shut with satisfying precision." },
        ],
        category: "cases",
        subcategory: "ipad",
    },

    {
        id: "ipad-leather-folio3",
        name: "iPad Leather Folio",
        subheading: "M3 iPad | Horween Leather",
        price: "$89.95",
        material: "Horween Leather",
        img: "/assets/ipadM3-red.png",
        cardImages: ["/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp"],
        description: "iPad Leather Folio wraps your M3 iPad in full-grain Horween leather with a precision magnetic closure. The built-in stand offers multiple viewing angles for work and media.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Work & Play Ready", description: "The integrated stand folds to three angles perfect for typing, reading, or watching content. The magnetic closure snaps shut with satisfying precision." },
        ],
        category: "cases",
        subcategory: "ipad",
    },

    {
        id: "ipad-leather-folio4",
        name: "iPad Leather Folio",
        subheading: "M3 iPad | Horween Leather",
        price: "$89.95",
        material: "Horween Leather",
        img: "/assets/ipadM3-trident.png",
        cardImages: ["/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp", "/assets/picphone.webp"],
        description: "iPad Leather Folio wraps your M3 iPad in full-grain Horween leather with a precision magnetic closure. The built-in stand offers multiple viewing angles for work and media.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Work & Play Ready", description: "The integrated stand folds to three angles perfect for typing, reading, or watching content. The magnetic closure snaps shut with satisfying precision." },
        ],
        category: "cases",
        subcategory: "ipad",
    },


    {
        id: "airpods-leather-case",
        name: "AirPods Leather Case",
        subheading: "AirPods Pro | Horween Leather",
        price: "$34.95",
        material: "Horween Leather",
        img: "/assets/airpod-black.png",
        cardImages: ["/assets/airpod-black.png", "/assets/airpod-black.png", "/assets/airpod-black.png", "/assets/airpod-black.png"],
        description: "AirPods Leather Case protects your AirPods Pro in hand-stitched Horween leather. A precise fit with a carabiner loop keeps your AirPods accessible and protected on the go.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "red" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Carry Anywhere", description: "The integrated carabiner loop clips to bags, belt loops, or keyrings. Never lose your AirPods again." },
        ],
        category: "cases",
        subcategory: "airpods",
    },

    {
        id: "airpods-darling",
        name: "AirPods Leather Case",
        subheading: "AirPods Pro | Horween Leather",
        price: "$38.95",
        material: "Horween Leather",
        img: "/assets/airpod-darling.png",
        cardImages: ["/assets/airpod-darling.png", "/assets/airpod-darling.png", "/assets/airpod-darling.png", "/assets/airpod-darling.png"],
        description: "AirPods Leather Case protects your AirPods Pro in hand-stitched Horween leather. A precise fit with a carabiner loop keeps your AirPods accessible and protected on the go.",
        variants: [
            { colorkey: "black" },
            { colorkey: "blue" },
            { colorkey: "red" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Carry Anywhere", description: "The integrated carabiner loop clips to bags, belt loops, or keyrings. Never lose your AirPods again." },
        ],
        category: "cases",
        subcategory: "airpods",
    },

    {
        id: "airpods-Igiris",
        name: "AirPods Leather Case",
        subheading: "AirPods Pro | Horween Leather",
        price: "$34.95",
        material: "Horween Leather",
        img: "/assets/airpod-igirisred.png",
        cardImages: ["/assets/airpod-igirisred.png", "/assets/airpod-igirisred.png", "/assets/airpod-igirisred.png", "/assets/airpod-igirisred.png"],
        description: "AirPods Leather Case protects your AirPods Pro in hand-stitched Horween leather. A precise fit with a carabiner loop keeps your AirPods accessible and protected on the go.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "red" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Carry Anywhere", description: "The integrated carabiner loop clips to bags, belt loops, or keyrings. Never lose your AirPods again." },
        ],
        category: "cases",
        subcategory: "airpods",
    },

    {
        id: "airpods-Ironzap",
        name: "AirPods Leather Case",
        subheading: "AirPods Pro | Horween Leather",
        price: "$34.95",
        material: "Horween Leather",
        img: "/assets/airpod-ironzap.png",
        cardImages: ["/assets/airpod-ironzap.png", "/assets/airpod-ironzap.png", "/assets/airpod-ironzap.png", "/assets/airpod-ironzap.png"],
        description: "AirPods Leather Case protects your AirPods Pro in hand-stitched Horween leather. A precise fit with a carabiner loop keeps your AirPods accessible and protected on the go.",
        variants: [
            { colorkey: "black" },
            { colorkey: "brown" },
            { colorkey: "red" },
        ],
        pageSections: [
            { type: "productvid", vid: "/assets/horween_leather.mp4", title: "Horween Leather", description: "Quality. Character. Tradition." },
            { type: "SplitSection", layout: "left", image: "/assets/wallet_phone_combo.webp", title: "Built for MagSafe", description: "Our strongest magnets yet ensure your wallet stays attached to your iPhone." },
            { type: "SplitSection", layout: "right", image: "/assets/leatherwallet.webp", title: "The Horween Leather Look", description: "Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours." },
            { type: "SplitSection", layout: "left", image: "/assets/slim.webp", title: "Carry Anywhere", description: "The integrated carabiner loop clips to bags, belt loops, or keyrings. Never lose your AirPods again." },
        ],
        category: "cases",
        subcategory: "airpods",
    },

        {
        id: "specialwatchsec1",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/specialwatch1.png",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "party",
    },

    {
        id: "specialwatchsec2",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/specialwatch2.png",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "casual",
    },
    {
        id: "specialwatchsec3",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/specialwatch3.png",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "casual",
    },
    {
        id: "specialwatchsec4",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/specialwatch4.png",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "casual",
    },

    {
        id: "sport-band-grey",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/watchpagepic1.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "sports",
    },

        {
        id: "sport-band-fadeblue",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/watchpagepic2.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "sports",
    },

        {
        id: "sport-band-orange",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/watchpagepic3.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "sports",
    },

        {
        id: "sport-band-white",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/watchpagepic4.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "sports",
    },


    {
        id: "rugged-band-pro1",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/ruggedwatchpic1.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "rugged",
    },

        {
        id: "rugged-band-pro2",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/ruggedwatchpic2.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "Rugged-tough",
    },
        {
        id: "rugged-band-pro3",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/ruggedwatchpic3.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "rugged-tough",
    },
        {
        id: "rugged-band-pro4",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: "/assets/ruggedwatchpic4.webp",
        cardImages: ["/assets/ruggedwatchpic1.webp", "/assets/ruggedwatchpic2.webp", "/assets/ruggedwatchpic3.webp", "/assets/ruggedwatchpic4.webp"],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants: [
            { colorkey: "black" },
            { colorkey: "red" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "rugged-tough",
    },

    {
        id: "metal-band-pro1",
        name: "Metal Band",
        subheading: "Titanium | Polished Finish",
        price: "$99.95",
        material: "Titanium",
        img: "/assets/metalwatch1.webp",
        cardImages: ["/assets/metalwatch1.webp", "/assets/metalwatchpic2.webp", "/assets/metalwatchpic3.webp"],
        description: "Metal Band brings a premium, dress-ready finish to Apple Watch. Precision-machined titanium links with a butterfly clasp give you a secure, comfortable fit that looks exceptional in any setting.",
        variants: [
            { colorkey: "black" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "casual&office",
    },

    {
        id: "metal-band-pro2",
        name: "Metal Band",
        subheading: "Titanium | Polished Finish",
        price: "$99.95",
        material: "Titanium",
        img: "/assets/metalwatchpic2.webp",
        cardImages: ["/assets/metalwatch1.webp", "/assets/metalwatchpic2.webp", "/assets/metalwatchpic3.webp"],
        description: "Metal Band brings a premium, dress-ready finish to Apple Watch. Precision-machined titanium links with a butterfly clasp give you a secure, comfortable fit that looks exceptional in any setting.",
        variants: [
            { colorkey: "black" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "party",
    },

    {
        id: "metal-band-pro3",
        name: "Metal Band",
        subheading: "Titanium | Polished Finish",
        price: "$99.95",
        material: "Titanium",
        img: "/assets/metalwatchpic3.webp",
        cardImages: ["/assets/metalwatch1.webp", "/assets/metalwatchpic2.webp", "/assets/metalwatchpic3.webp"],
        description: "Metal Band brings a premium, dress-ready finish to Apple Watch. Precision-machined titanium links with a butterfly clasp give you a secure, comfortable fit that looks exceptional in any setting.",
        variants: [
            { colorkey: "black" },
        ],
        pageSections: [
            {
                type: "productvid",
                vid: "/assets/sportswatch.mp4",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic.webp",
                title: "Workout Ready",
                description: "Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic2.webp",
            },
            {
                type: "SplitSection",
                layout: "left",
                image: "/assets/sportswatchpagepic3.webp",
                title: "Pin & Tuck Closure",
                description: "Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type: "SplitSection",
                layout: "right",
                image: "/assets/sportswatchpagepic4.webp",
                title: "High Performance",
                description: "Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type: "SingleSection",
                image: "/assets/sportswatchpagepic5.webp",
            }
        ],
        category: "watches",
        subcategory: "party",
    },
];


const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅ DB connected for seeding");

        await Product.deleteMany({});
        console.log("🗑️  Old products deleted");

        const created = await Product.insertMany(products);
        console.log(`🌱 ${created.length} products seeded successfully!`);

        created.forEach(p => {
            console.log(`   → ${p.name} (ID: ${p.id})`);
        });

        await mongoose.disconnect();
        console.log("✅ DB disconnected. Seeding complete!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding failed:", error.message);
        process.exit(1);
    }
};

seedDB();
