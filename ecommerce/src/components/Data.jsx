import { Currency } from "lucide-react";
const picphone = '/assets/picphone.webp'
const piccharger = '/assets/piccharger.webp'
const picwatch = '/assets/picwatch.webp'
const picwallet = '/assets/picwallet.webp'
const wallet_phone_combo = '/assets/wallet_phone_combo.webp'
const Slim = '/assets/slim.webp'
const LeatherWallet = '/assets/leatherwallet.webp'
const horween_leather = '/assets/horween_leather.mp4'
const HomesecHorween_Bands = '/assets/homesecHorween_Bands.webp'
const HomesecHorween_Cases = '/assets/homesecHorween_Cases.webp'
const HomesecHorween_Folio = '/assets/homesecHorween_Folio.webp'
const HomesecHorween_Wallet = '/assets/homesecHorween_Wallet.webp'
const keypagepic = '/assets/keypagepic.webp'
const keypagepic2 = '/assets/keypagepic2.webp'
const keypagepic3 = '/assets/keypagepic3.webp'
const keypagepic4 = '/assets/keypagepic4.webp'
const sportswatch = '/assets/sportswatch.mp4'
const sportswatchpagepic = '/assets/sportswatchpagepic.webp'
const sportswatchpagepic2 = '/assets/sportswatchpagepic2.webp'
const sportswatchpagepic3 = '/assets/sportswatchpagepic3.webp'
const sportswatchpagepic4 = '/assets/sportswatchpagepic4.webp'
const sportswatchpagepic5 = '/assets/sportswatchpagepic5.webp'
const metalwatchpic3 = '/assets/metalwatchpic3.webp'
const ruggedwatchpic3 = '/assets/ruggedwatchpic3.webp'
const specialwatch4 = '/assets/specialwatch4.png'
const navbarcasepic = '/assets/navbarcasepic.webp'
const navbarwatchpic = '/assets/navbarwatchpic.webp'
const cable4 = '/assets/cable4.png'
const standone3 = '/assets/standone3.png'
const adaptor1 = '/assets/adaptor1.png'
const vehiclecharger = '/assets/vehiclecharger.png'
const moregear = '/assets/more_gear.png'
const techaccessories = '/assets/tech_accessories.png'

export const Mastercolour={
    black:{
        id:1,
        code:"#212121",
    },
    blue:{
        id:2,
        code:"#1e3a8a",
    },
    green:{
        id:3,
        code:"#008000",
    },
    red:{
        id:4,
        code:"#FF0000",
    },
    pink:{
        id:5,
        code:"#FFC0CB",
    },
    brown:{
        id:6,
        code:"#5C4033",
    },

};

export const allproducts = [
    {
        id: "leather-mag-wallet",
        name: "Leather Mag Wallet",
        subheading: "MagSafe & Find My Tracking",
        price: "$79.95",
        material: "Horween Leather",
        img: picphone,
        images: [picphone, piccharger],
        description: "Leather Mag Wallet snaps securely onto your iPhone with MagSafe and is trackable with Apple Find My so you're never left searching.",

        variants:[
        {colorkey:"black"},
        {colorkey:"blue"},
        {colorkey:"pink"},
        ],
        
        
        
        pageSections:[

            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."

            },

            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
                
            },

            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look ",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that’s exclusively yours. Complete the look with Modern Leather Case in matching Rustic Brown Horween® leather.",
                
            },

            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Slim by Design",
                description:"Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
               
            },
        ],
    },
    
    
    {
        id: "chargekey",
        name: "ChargeKey",
        subheading: "USB-C to USB-C",
        price: "$34.95",
        material: "Durable Aluminum",
        img: piccharger,
        images: [piccharger],
        description: "The world's most portable charging cable. ChargeKey fits on your keyring and is always ready when you need it.",
        variants:[
        {colorkey:"black"},
        {colorkey:"blue"},
        ],

        pageSections:[

            {
                type:"productvid",
                vid:horween_leather,
                title:"Built for Motion",
                discription:"Gear that moves with you. Designed for performance, crafted for everyday life."


            },

            {
                type:"SplitSection",
                layout:"left",
                image:keypagepic,
                title:"Data Transfer",
                description:"ChargeKey supports blazing 10Gbps data transfer speeds (USB 3.1), making it ideal for shooting pro video on your iPhone, editing directly from an external SSD, or instantly transferring high-resolution photos and videos from your camera.",
            },

            {
                type:"SplitSection",
                layout:"left",
                image:keypagepic2,
                title:"Every Detail Matters",
                description:"Leather Mag Wallet packs powerful tracking tech into a remarkably slim design. Built for everyday carry, it securely holds anywhere from 1 to 4 cards without adding unnecessary bulk to your iPhone.",
               
            },
            {
                type:"SingleSection",
                image:keypagepic3,
            },
            {
                type:"SingleSection",
                image:keypagepic4,
                
            },


        ],
    },

    {
        id: "sport-band",
        name: "Sport Band",
        subheading: "Waterproof",
        price: "$7.95",
        material: "Premium FKM Rubber",
        img: picwatch,
        images: [picwatch],
        description: "Built to handle every challenge, Sport Band's streamlined design and waterproof FKM keep your Apple Watch secure and comfortable on your wrist.",

        variants:[
        {colorkey:"black"},
        {colorkey:"red"},
        {colorkey:"blue"},
        {colorkey:"pink"},
        ],

        pageSections:[
            {
                type:"productvid",
                vid:sportswatch,
                
            },
            {
                type:"SplitSection",
                layout:"right",
                image:sportswatchpagepic,
                title:"Workout Ready",
                description:"Sport Band keeps weight low and ventilation high. Channels in the bottom of the band and full-length adjustment holes offer remarkable breathability and flexibility.",
            },
            {
                type:"SingleSection",
                image:sportswatchpagepic2,
                
            },
            {
                type:"SplitSection",
                layout:"left",
                image:sportswatchpagepic3,
                title:"Pin & Tuck Closure",
                description:"Sport Band is finished with a pin-and-tuck closure mechanism that is both slim and secure. The aluminum pin latches through the band while the tail end tucks neatly against your wrist.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:sportswatchpagepic4,
                title:"High Performance",
                description:"Built with lightweight FKM for optimal comfort and durability, Sport Band seamlessly contours to your wrist. Its innovative design, featuring ventilation channels and full-length adjustable holes, makes it the ultimate sport companion.",
            },
            {
                type:"SingleSection",
                image:sportswatchpagepic5,
                
            },
            
            
        ]
    },
    {
        id: "card-wallet-plus",
        name: "Card Wallet Plus",
        subheading: "Horween Leather",
        price: "$49.95",
        material: "Premium Horween Leather",
        img: picwallet,
        images: [picwallet],
        description: "Hold up to 8 cards in this sleek minimalist wallet. Crafted from premium Horween leather that ages beautifully over time.",

        variants:[
        {colorkey:"black"},
        {colorkey:"brown"},
        {colorkey:"red"},
        ],

        
    },
    {
        id: "rugged-case",
        name: "Rugged Case",
        subheading: "Maximum Protection",
        price: "$40.95",
        material: "Polycarbonate & TPU",
        img: picphone,
        images: [picphone],
        description: "Our most protective case, Rugged Case combines a durable polycarbonate frame with fortified corner bumpers to protect your iPhone from all angles.",
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Slim by Design",
                description:"A slim, protective profile that fits perfectly in your pocket while keeping your iPhone safe from drops and scratches.",
            },
        ],
    },

    // ── Cases Page Products ──
    {
        id: "modern-leather-case",
        name: "Modern Leather Case",
        subheading: "iPhone 17 Series | Horween",
        price: "$59.95",
        material: "Horween Leather",
        img: picphone,
        images: [picphone],
        description: "Modern Leather Case wraps your iPhone in genuine Horween leather, offering a slim profile with a tactile grip that improves with every use. Precision cutouts and a microfiber lining keep your phone protected inside and out.",
        variants:[
            {colorkey:"black"},
            {colorkey:"brown"},
            {colorkey:"blue"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Slim by Design",
                description:"Modern Leather Case keeps your iPhone slim and protected. The full-grain leather is hand-selected for character and durability.",
            },
        ],
    },
    {
        id: "iphone-air-case",
        name: "iPhone Air Case",
        subheading: "Ultra-Thin | Horween Leather",
        price: "$54.95",
        material: "Horween Leather",
        img: picphone,
        images: [picphone],
        description: "Designed exclusively for the ultra-thin iPhone Air, this case maintains Apple's slim form factor while adding genuine Horween leather protection. The thinnest leather case we've ever made.",
        variants:[
            {colorkey:"black"},
            {colorkey:"brown"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Engineered Thin",
                description:"Our thinnest case yet — engineered to complement the iPhone Air's revolutionary slim design without adding unnecessary bulk.",
            },
        ],
    },
    {
        id: "ipad-leather-folio",
        name: "iPad Leather Folio",
        subheading: "M3 iPad | Horween Leather",
        price: "$89.95",
        material: "Horween Leather",
        img: picphone,
        images: [picphone],
        description: "iPad Leather Folio wraps your M3 iPad in full-grain Horween leather with a precision magnetic closure. The built-in stand offers multiple viewing angles for work and media.",
        variants:[
            {colorkey:"black"},
            {colorkey:"brown"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Work & Play Ready",
                description:"The integrated stand folds to three angles perfect for typing, reading, or watching content. The magnetic closure snaps shut with satisfying precision.",
            },
        ],
    },
    {
        id: "airpods-leather-case",
        name: "AirPods Leather Case",
        subheading: "AirPods Pro | Horween Leather",
        price: "$34.95",
        material: "Horween Leather",
        img: picphone,
        images: [picphone],
        description: "AirPods Leather Case protects your AirPods Pro in hand-stitched Horween leather. A precise fit with a carabiner loop keeps your AirPods accessible and protected on the go.",
        variants:[
            {colorkey:"black"},
            {colorkey:"brown"},
            {colorkey:"red"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Carry Anywhere",
                description:"The integrated carabiner loop clips to bags, belt loops, or keyrings. Never lose your AirPods again.",
            },
        ],
    },

    // ── Watches Page Products ──
    {
        id: "rugged-band",
        name: "Rugged Band",
        subheading: "Extreme Durability | FKM Rubber",
        price: "$49.95",
        material: "FKM Rubber",
        img: picwatch,
        images: [picwatch],
        description: "Rugged Band is built for those who push limits. Military-grade FKM rubber, reinforced lugs, and a secure pin-and-tuck closure make this the most durable Apple Watch band we've ever made.",
        variants:[
            {colorkey:"black"},
            {colorkey:"red"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Indestructible by Design",
                description:"Tested to military standards, Rugged Band withstands extreme temperatures, UV exposure, and heavy impact — so you can focus on the adventure ahead.",
            },
        ],
    },
    {
        id: "metal-band",
        name: "Metal Band",
        subheading: "Titanium | Polished Finish",
        price: "$99.95",
        material: "Titanium",
        img: picwatch,
        images: [picwatch],
        description: "Metal Band brings a premium, dress-ready finish to Apple Watch. Precision-machined titanium links with a butterfly clasp give you a secure, comfortable fit that looks exceptional in any setting.",
        variants:[
            {colorkey:"black"},
        ],
        pageSections:[
            {
                type:"productvid",
                vid:horween_leather,
                title:"Horween Leather",
                discription:"Quality. Character. Tradition."
            },
            {
                type:"SplitSection",
                layout:"left",
                image:wallet_phone_combo,
                title:"Built for MagSafe",
                description:"Our strongest magnets yet ensure your wallet stays attached to your iPhone.",
            },
            {
                type:"SplitSection",
                layout:"right",
                image:LeatherWallet,
                title:"The Horween Leather Look",
                description:"Over time, your leather will naturally buff out marks and scratches, creating a rich patina that's exclusively yours.",
            },
            {
                type:"SplitSection",
                layout:"left",
                image:Slim,
                title:"Dressed to Impress",
                description:"The polished titanium finish catches the light perfectly. Secure the butterfly clasp in seconds and wear your Apple Watch like a true timepiece.",
            },
        ],
    },
]


export const shopeveryleather = [
    {
        image: HomesecHorween_Cases,
        title: "iPhone Cases"
    },
    {
        image: HomesecHorween_Bands,
        title: "Apple Watch Bands"
    },
    {
        image: HomesecHorween_Folio,
        title: "iPhone Folio"
    },
    {
        image: HomesecHorween_Wallet,
        title: "Wallets"
    },
]

export const megaMenuData={
    "Cases":[
        {
            title:"iPhone Cases",
            items:[
                { name: "Modern Leather Case", path: "/product/ducky-leather-case" },
                { name: "iPhone Air Case", path: "/product/iphoneAirleather" },
                { name: "Rugged Case", path: "/product/rugged-case" },
                { name: "All iPhone Cases", path: "/shop/cases" },
            ],
            pic:picphone,
        },

        {
            title:"AirPods Cases",
            items:[
                { name: "AirPods Leather Case", path: "/product/airpods-leather-case" },
                { name: "AirPods Darling", path: "/product/airpods-darling" },
                { name: "AirPods Ironzap", path: "/product/airpods-Ironzap" },
                { name: "All AirPods Cases", path: "/shop/cases" },
            ],
            pic:navbarcasepic,
        },

        {
            title:"Watch Bands",
            items:[
                { name: "Sport Band", path: "/product/sport-band" },
                { name: "Rugged Band", path: "/product/rugged-band-pro1" },
                { name: "Metal Band", path: "/product/metal-band-pro1" },
                { name: "All Watch Bands", path: "/shop/watches" },
            ],
            pic:navbarwatchpic,
        },

        {
            title:"Wallets",
            items:[
                { name: "Leather Mag Wallet", path: "/product/leather-mag-wallet" },
                { name: "Card Wallet Plus", path: "/product/card-wallet-plus" },
                { name: "iPad Leather Folio", path: "/product/ipad-leather-folio" },
                { name: "All Wallets", path: "/shop/cases" },
            ],
            pic:navbarcasepic,
        },
    ], 

    "Watches":[
        {
            title:"Leather Bands",
            items:[
                { name: "Modern Leather Watch", path: "/product/specialwatchsec1" },
                { name: "Classic Leather", path: "/product/specialwatchsec2" },
                { name: "Heritage Band", path: "/product/specialwatchsec3" },
                { name: "All Leather Bands", path: "/shop/watches" },
            ],
            pic:specialwatch4,
        },

        {
            title:"Metal Bands",
            items:[
                { name: "Metal Band Pro", path: "/product/metal-band-pro1" },
                { name: "Metal Band Silver", path: "/product/metal-band-pro2" },
                { name: "Metal Band Gold", path: "/product/metal-band-pro3" },
                { name: "All Metal Bands", path: "/shop/watches" },
            ],
            pic:metalwatchpic3,
        },

        {
            title:"Rugged Bands",
            items:[
                { name: "Rugged Band Pro", path: "/product/rugged-band-pro1" },
                { name: "Rugged Band Stealth", path: "/product/rugged-band-pro2" },
                { name: "Rugged Band Elite", path: "/product/rugged-band-pro3" },
                { name: "All Rugged Bands", path: "/shop/watches" },
            ],
            pic:ruggedwatchpic3,
        },

        {
            title:"Sport Bands",
            items:[
                { name: "Sport Band Grey", path: "/product/sport-band-grey" },
                { name: "Sport Band Blue", path: "/product/sport-band-fadeblue" },
                { name: "Sport Band Orange", path: "/product/sport-band-orange" },
                { name: "All Sport Bands", path: "/shop/watches" },
            ],
            pic:sportswatchpagepic2,
        },
    ],

    "Charging":[
        {
            title:"Cables",
            items:[
                { name: "ChargeKey USB-C", path: "/product/standone1" },
                { name: "Rugged Cable 3m", path: "/product/ruggedcable3m" },
                { name: "Compact Cable 2m", path: "/product/compactcable2m" },
                { name: "All Cables", path: "/shop/charging" },
            ],
            pic:cable4,
        },

        {
            title:"Power Adaptor",
            items:[
                { name: "ChargeKey Standard", path: "/product/chargekey" },
                { name: "GaN Charger 65W", path: "/shop/charging" },
                { name: "Dual Port Adaptor", path: "/shop/charging" },
                { name: "All Adaptors", path: "/shop/charging" },
            ],
            pic:adaptor1,
        },

        {
            title:"Wireless Charging",
            items:[
                { name: "Mag Power 1", path: "/product/mag-power1" },
                { name: "Mag Power 2", path: "/product/mag-power2" },
                { name: "Mag Power 3", path: "/product/mag-power3" },
                { name: "All Wireless", path: "/shop/charging" },
            ],
            pic:standone3,
        },

        {
            title:"Vehicle Charging",
            items:[
                { name: "Car Charger Pro", path: "/shop/charging" },
                { name: "Mag Car Mount", path: "/shop/charging" },
                { name: "Dual USB Car", path: "/shop/charging" },
                { name: "All Vehicle", path: "/shop/charging" },
            ],
            pic:vehiclecharger,
        },
    ],
    "More Gears":[
        {
            title:"Lifestyle Gear",
            items:[
                { name: "Premium Wallets", path: "/product/leather-mag-wallet" },
                { name: "Card Holders", path: "/product/card-wallet-plus" },
                { name: "Key Accessories", path: "/shop/moregear" },
                { name: "All Lifestyle", path: "/shop/moregear" },

            ],
            pic:moregear,
        },

        {
            title:"Tech Accessories",
            items:[
                { name: "Screen Protectors", path: "/shop/moregear" },
                { name: "Camera Lenses", path: "/shop/moregear" },
                { name: "MagSafe Mounts", path: "/shop/moregear" },
                { name: "All Tech", path: "/shop/moregear" },
            ],
            pic:techaccessories,
        },
    ]
}



export const footerlink=[
    {
        heading:"Support",
        links:[
            {
                name:"Help Center",path:"/support/help",
            },
            {
                name:"Shipping",path:"/support/shipping",
            },
            {
                name:"Returns",path:"/support/returns",
            },
            {
                name:"Report Fraud",path:"/support/report-fraud",
            },
            {
                name:"Contact Us",path:"/support/contact",
            }  
        ]
    },
    {
        heading:"About",
        links:[
            {
                name:"About Us",path:"/about/us",
            },
            {
                name:"Sustainability",path:"/about/sustainability",
            },
            {
                name:"Horween Leather",path:"/about/horween-leather",
            },
            {
                name:"Careers",path:"/about/careers",
            }  
        ]
    },
    {
        heading:"Sales",
        links:[
            {
                name:"Press & Affiliates",path:"/sales/press",
            },
            {
                name:"Where We're Sold",path:"/sales/where-sold",
            },
            {
                name:"Wholesale",path:"/sales/wholesale",
            },
            {
                name:"Discounted Gear",path:"/sales/discounted",
            }  
        ]
    },
    {
        heading:"Explore",
        links:[
            {
                name:"Become an Ambassador",path:"/explore/ambassador",
            },
            {
                name:"The Nomadic Blog",path:"/explore/blog",
            },
            {
                name:"Wallpapers",path:"/explore/wallpapers",
            },
            {
                name:"Limited Edition",path:"/explore/limited",
            }  
        ]
    }
]



