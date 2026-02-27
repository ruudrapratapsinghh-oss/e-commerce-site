
// Theme Logic
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.classList.replace(isDark ? 'fa-moon' : 'fa-sun', isDark ? 'fa-sun' : 'fa-moon');
});

// Expanded Database with Specs
const productDatabase = [
    // mobiles
    { 
        id: 1,
        name: "Galaxy S25 Ultra", 
        price: 129999, 
        img: "https://m.media-amazon.com/images/I/41+T5ItCQtL._SY300_SX300_QL70_FMwebp_.jpg", 
        tag: "Flagship", 
        category: "mobile", 
        specs: {"Display": "6.8\" AMOLED 120Hz", "Processor": "Snapdragon 8 Gen 3", "Camera": "200MP Main"} 
    },
    { 
        id: 2, 
        name: "iPhone 15 Pro", 
        price: 134900, 
        img: "https://m.media-amazon.com/images/I/81Os1SDWpcL._SL1500_.jpg", 
        tag: "Premium", 
        category: "mobile", 
        specs: {"Display": "6.1\" OLED", "Chip": "A17 Pro", "Build": "Titanium"} 
    },
    { 
        id: 3, 
        name: "OnePlus 12", 
        price: 64999, 
        img: "https://m.media-amazon.com/images/I/717Qo4x1iNL._SL1500_.jpg", 
        tag: "Speed Leader", 
        category: "mobile", 
        specs: {"Display": "6.82\" ProXDR 120Hz", "Processor": "Snapdragon 8 Gen 3", "Camera": "50MP Sony LYT-808", "Charging": "100W SuperVOOC"} 
    },
    { 
        id: 4, 
        name: "Google Pixel 9 Pro", 
        price: 109999, 
        img: "https://m.media-amazon.com/images/I/61u9zN1HYCL._SL1500_.jpg", 
        tag: "AI Specialist", 
        category: "mobile", 
        specs: {"Display": "6.7\" Super Actua Display", "Processor": "Google Tensor G4", "Camera": "50MP Triple Pro", "Features": "Gemini AI Integrated"} 
    },
    { 
        id: 5, 
        name: "Nothing Phone (2)", 
        price: 39999, 
        img: "https://m.media-amazon.com/images/I/71Y6NInT6mL._SL1200_.jpg", 
        tag: "Design King", 
        category: "mobile", 
        specs: {"Display": "6.7\" LTPO OLED", "Processor": "Snapdragon 8+ Gen 1", "Camera": "50MP + 50MP Dual", "Interface": "Glyph Interface 2.0"} 
    },
    { 
        id: 6, 
        name: "Xiaomi 14 Ultra", 
        price: 99999, 
        img: "https://m.media-amazon.com/images/I/71f76A9u6iL._SL1500_.jpg", 
        tag: "Photography", 
        category: "mobile", 
        specs: {"Display": "6.73\" WQHD+ AMOLED", "Processor": "Snapdragon 8 Gen 3", "Camera": "Leica 1-inch Sensor", "Charging": "90W Wired, 80W Wireless"} 
    },
    { 
        id: 7, 
        name: "Samsung Galaxy Z Fold 6", 
        price: 164999, 
        img: "https://m.media-amazon.com/images/I/71f2I8C9pHL._SL1500_.jpg", 
        tag: "Foldable", 
        category: "mobile", 
        specs: {"Display": "7.6\" Main Foldable", "Processor": "Snapdragon 8 Gen 3 for Galaxy", "Camera": "50MP Triple", "Multitasking": "S-Pen Support"} 
    },
    { 
        id: 8, 
        name: "Asus ROG Phone 8 Pro", 
        price: 94999, 
        img: "https://m.media-amazon.com/images/I/61pD7XkS2-L._SL1500_.jpg", 
        tag: "Gaming", 
        category: "mobile", 
        specs: {"Display": "6.78\" LTPO AMOLED 165Hz", "Processor": "Snapdragon 8 Gen 3", "Camera": "50MP Gimbal OIS", "Battery": "5500mAh"} 
    },
    { 
        id: 9, 
        name: "Vivo X100 Pro", 
        price: 89999, 
        img: "https://m.media-amazon.com/images/I/71S8S56zTNL._SL1500_.jpg", 
        tag: "ZEISS Optics", 
        category: "mobile", 
        specs: {"Display": "6.78\" LTPO 120Hz", "Processor": "Dimensity 9300", "Camera": "50MP 1-inch ZEISS", "Chip": "V3 Imaging Chip"} 
    },
    { 
        id: 10, 
        name: "Realme GT 6", 
        price: 40999, 
        img: "https://m.media-amazon.com/images/I/71Xm3p-V9UL._SL1500_.jpg", 
        tag: "AI Flagship", 
        category: "mobile", 
        specs: {"Display": "6.78\" 6000nit Ultra Bright", "Processor": "Snapdragon 8s Gen 3", "Camera": "50MP Sony LYT-808", "Battery": "5500mAh"} 
    },
    { 
        id: 11, 
        name: "Motorola Edge 50 Ultra", 
        price: 54999, 
        img: "https://m.media-amazon.com/images/I/71pE1y8oG+L._SL1500_.jpg", 
        tag: "Wooden Finish", 
        category: "mobile", 
        specs: {"Display": "6.7\" pOLED 144Hz", "Processor": "Snapdragon 8s Gen 3", "Camera": "50MP AI Triple", "OS": "Hello UI"} 
    },
    { 
        id: 12, 
        name: "iPhone 15 Plus", 
        price: 79900, 
        img: "https://m.media-amazon.com/images/I/71v2jvh6n7L._SL1500_.jpg", 
        tag: "Best Battery", 
        category: "mobile", 
        specs: {"Display": "6.7\" Super Retina XDR", "Processor": "A16 Bionic", "Camera": "48MP Main", "Feature": "Dynamic Island"} 
    },
    { 
        id: 13, 
        name: "Samsung Galaxy S24 FE", 
        price: 59999, 
        img: "https://m.media-amazon.com/images/I/71fB8B-Hh-L._SL1500_.jpg", 
        tag: "Fan Edition", 
        category: "mobile", 
        specs: {"Display": "6.7\" Dynamic AMOLED", "Processor": "Exynos 2400e", "Camera": "50MP Pro-Grade", "AI": "Circle to Search"} 
    },
    { 
        id: 14, 
        name: "iQOO 12 5G", 
        price: 52999, 
        img: "https://m.media-amazon.com/images/I/61m6-N1I7pL._SL1200_.jpg", 
        tag: "Performance", 
        category: "mobile", 
        specs: {"Display": "6.78\" 144Hz LTPO", "Processor": "Snapdragon 8 Gen 3", "Camera": "50MP + 50MP + 64MP", "Charging": "120W FlashCharge"} 
    },
    { 
        id: 15, 
        name: "Sony Xperia 1 VI", 
        price: 115000, 
        img: "https://m.media-amazon.com/images/I/51rYw6X7zML._SL1000_.jpg", 
        tag: "Cinematic", 
        category: "mobile", 
        specs: {"Display": "6.5\" 4K HDR OLED", "Processor": "Snapdragon 8 Gen 3", "Camera": "Variable Optical Zoom", "Audio": "3.5mm Jack"} 
    },
    { 
        id: 16, 
        name: "OnePlus Nord 4", 
        price: 29999, 
        img: "https://m.media-amazon.com/images/I/61K5R2-D1cL._SL1500_.jpg", 
        tag: "Mid-range King", 
        category: "mobile", 
        specs: {"Display": "6.74\" AMOLED 120Hz", "Processor": "Snapdragon 7+ Gen 3", "Camera": "50MP Sony OIS", "Build": "Metal Unibody"} 
    },
    { 
        id: 17, 
        name: "Oppo Reno 12 Pro", 
        price: 36999, 
        img: "https://m.media-amazon.com/images/I/81xUe6Zf6XL._SL1500_.jpg", 
        tag: "Portrait Expert", 
        category: "mobile", 
        specs: {"Display": "6.7\" Infinite View", "Processor": "Dimensity 7300-Energy", "Camera": "50MP Telephoto Portrait", "Build": "Damage-proof Tough"} 
    },
    { 
        id: 18, 
        name: "Poco F6 5G", 
        price: 27999, 
        img: "https://m.media-amazon.com/images/I/71p-G8+M71L._SL1500_.jpg", 
        tag: "Value Killer", 
        category: "mobile", 
        specs: {"Display": "6.67\" 1.5K AMOLED", "Processor": "Snapdragon 8s Gen 3", "Camera": "50MP Sony IMX882", "Cooling": "LiquidCool Technology"} 
    },
    { 
        id: 19, 
        name: "Redmi Note 13 Pro+", 
        price: 31999, 
        img: "https://m.media-amazon.com/images/I/71XU8XG2E+L._SL1500_.jpg", 
        tag: "Best Seller", 
        category: "mobile", 
        specs: {"Display": "6.67\" 3D Curved AMOLED", "Processor": "Dimensity 7200-Ultra", "Camera": "200MP OIS", "Durability": "IP68 Rating"} 
    },
    { 
        id: 20, 
        name: "Infinix Zero 40 5G", 
        price: 24999, 
        img: "https://m.media-amazon.com/images/I/71S-9V0U8PL._SL1500_.jpg", 
        tag: "Vlogging", 
        category: "mobile", 
        specs: {"Display": "6.78\" 144Hz Curved", "Processor": "Dimensity 8200 Ultimate", "Camera": "108MP Main + 50MP UltraWide", "Feature": "GoPro Integration"} 
    },
    // audio
    { 
        id: 21, 
        name: "Sony WH-1000XM5", 
        price: 29990, 
        img: "https://m.media-amazon.com/images/I/51aB7hr88RL._SL1500_.jpg", 
        tag: "Best Audio", 
        category: "audio", 
        specs: {"Battery": "30 Hours", "NC": "Industry Leading Noise Cancelling", "Drivers": "30mm Precision-engineered", "Mic": "8-Mic System for Clear Calls"} 
    },
    { 
        id: 22, 
        name: "Apple AirPods Pro (2nd Gen)", 
        price: 24900, 
        img: "https://m.media-amazon.com/images/I/61SUj2W5yXL._SL1500_.jpg", 
        tag: "Best for iPhone", 
        category: "audio", 
        specs: {"Chip": "H2 Apple Silicon", "Audio": "Spatial Audio with Tracking", "Battery": "6 Hours (30 with Case)", "Case": "MagSafe with Speaker"} 
    },
    { 
        id: 23, 
        name: "Bose QuietComfort Ultra", 
        price: 35900, 
        img: "https://m.media-amazon.com/images/I/516L9y37p3L._SL1500_.jpg", 
        tag: "Ultimate Comfort", 
        category: "audio", 
        specs: {"Audio": "Immersive Audio Mode", "NC": "CustomTune Technology", "Battery": "24 Hours", "Modes": "Quiet, Aware, and Immersion"} 
    },
    { 
        id: 24, 
        name: "Sennheiser Momentum 4", 
        price: 29990, 
        img: "https://m.media-amazon.com/images/I/71r9Wv7m8fL._SL1500_.jpg", 
        tag: "Audiophile Choice", 
        category: "audio", 
        specs: {"Battery": "60-Hour Massive Battery", "Sound": "42mm Transducer System", "App": "Smart Control EQ", "Codecs": "aptX Adaptive Support"} 
    },
    { 
        id: 25, 
        name: "Marshall Emberton II", 
        price: 14999, 
        img: "https://m.media-amazon.com/images/I/71Yv0-4iO1L._SL1500_.jpg", 
        tag: "Portable Speaker", 
        category: "audio", 
        specs: {"Sound": "True Stereophonic 360°", "Battery": "30+ Hours", "Durability": "IP67 Dust & Water Resistant", "Mode": "Stack Mode Support"} 
    },
    { 
        id: 26, 
        name: "Samsung Galaxy Buds3 Pro", 
        price: 19999, 
        img: "https://m.media-amazon.com/images/I/61f95vXfVXL._SL1500_.jpg", 
        tag: "AI Audio", 
        category: "audio", 
        specs: {"AI": "Interpreter & Voice Control", "Sound": "Dual Amp & 2-Way Speaker", "NC": "Adaptive Noise Control", "Design": "Blade Lights Design"} 
    },
    { 
        id: 27, 
        name: "JBL Boombox 3", 
        price: 39999, 
        img: "https://m.media-amazon.com/images/I/71XmU9uX9HL._SL1500_.jpg", 
        tag: "Party Beast", 
        category: "audio", 
        specs: {"Output": "180W RMS (AC Mode)", "Battery": "24 Hours", "Bass": "Massive JBL Original Pro", "Feature": "PartyBoost Pairing"} 
    },
    { 
        id: 28, 
        name: "Beats Studio Pro", 
        price: 32900, 
        img: "https://m.media-amazon.com/images/I/51X7W7Y7zGL._SL1500_.jpg", 
        tag: "Iconic Sound", 
        category: "audio", 
        specs: {"Audio": "Lossless Audio via USB-C", "Compatibility": "Apple & Android Pair", "Battery": "40 Hours", "NC": "Fully Adaptive ANC"} 
    },
    { 
        id: 29, 
        name: "Nothing Ear (a)", 
        price: 7999, 
        img: "https://m.media-amazon.com/images/I/615f-n5vTFL._SL1500_.jpg", 
        tag: "Fresh Design", 
        category: "audio", 
        specs: {"Sound": "Hi-Res Audio Certified", "NC": "45dB Smart ANC", "Design": "Transparent Yellow", "Battery": "9.5 Hours per Charge"} 
    },
    { 
        id: 30, 
        name: "Sony SRS-XG300", 
        price: 24990, 
        img: "https://m.media-amazon.com/images/I/71+2S-H6uQL._SL1500_.jpg", 
        tag: "Heavy Bass", 
        category: "audio", 
        specs: {"Drivers": "X-Balanced Speaker Unit", "Battery": "25 Hours + Fast Charge", "Feature": "Retractable Handle", "Illumination": "Ambient Lighting"} 
    },
    { 
        id: 31, 
        name: "Boat Nirvana 751 ANC", 
        price: 3999, 
        img: "https://m.media-amazon.com/images/I/61S9A-x-f9L._SL1500_.jpg", 
        tag: "Budget Premium", 
        category: "audio", 
        specs: {"NC": "33dB Active Noise Cancellation", "Battery": "65 Hours Total", "Drivers": "40mm Drivers", "Feature": "ASAP Charge Technology"} 
    },
    { 
        id: 32, 
        name: "Logitech G733 Wireless", 
        price: 13495, 
        img: "https://m.media-amazon.com/images/I/71v7l6E+B1L._SL1500_.jpg", 
        tag: "Gaming Headset", 
        category: "audio", 
        specs: {"Audio": "DTS Headphone:X 2.0", "Wireless": "Lightspeed Technology", "Weight": "278g Ultra Lightweight", "Lighting": "Lightsync RGB"} 
    },
    { 
        id: 33, 
        name: "Harman Kardon Onyx 8", 
        price: 22999, 
        img: "https://m.media-amazon.com/images/I/71O1r-u3bYL._SL1500_.jpg", 
        tag: "Designer Speaker", 
        category: "audio", 
        specs: {"Material": "Eco-friendly Fabric", "Calibration": "Self-Tuning Audio", "Battery": "8 Hours", "Mic": "Dual Mics for Conferencing"} 
    },
    { 
        id: 34, 
        name: "OnePlus Buds Pro 3", 
        price: 11999, 
        img: "https://m.media-amazon.com/images/I/51w7p4qI3cL._SL1500_.jpg", 
        tag: "Dual Drivers", 
        category: "audio", 
        specs: {"Drivers": "Dual Woofers & Tweeters", "NC": "50dB Adaptive ANC", "Sound": "Dynaudio Master Tuning", "Charging": "Wireless Support"} 
    },
    { 
        id: 35, 
        name: "Shure AONIC 50", 
        price: 28500, 
        img: "https://m.media-amazon.com/images/I/61NfIeH1fRL._SL1500_.jpg", 
        tag: "Studio Quality", 
        category: "audio", 
        specs: {"Sound": "Adjustable Studio Sound", "Battery": "20 Hours", "Build": "Professional Grade", "Feature": "Environment Mode"} 
    },
    { 
        id: 36, 
        name: "Skullcandy Crusher ANC 2", 
        price: 19999, 
        img: "https://m.media-amazon.com/images/I/71ZpT-wXQFL._SL1500_.jpg", 
        tag: "Sensory Bass", 
        category: "audio", 
        specs: {"Bass": "Adjustable Sensory Bass", "NC": "4-Mic Active Noise Cancelling", "Voice": "Skull-iQ Smart Tech", "Battery": "50 Hours"} 
    },
    { 
        id: 37, 
        name: "Audio-Technica M50xBT2", 
        price: 18500, 
        img: "https://m.media-amazon.com/images/I/71N2T65F65L._SL1500_.jpg", 
        tag: "Monitor Sound", 
        category: "audio", 
        specs: {"Drivers": "45mm Large Aperture", "Latency": "Low Latency Mode", "Battery": "50 Hours", "DAC": "Premium AK4331 DAC"} 
    },
    { 
        id: 38, 
        name: "Sonos Roam 2", 
        price: 19999, 
        img: "https://m.media-amazon.com/images/I/61S-r5+H5RL._SL1500_.jpg", 
        tag: "Smart Speaker", 
        category: "audio", 
        specs: {"Connect": "WiFi & Bluetooth Auto", "Audio": "Automatic Trueplay", "Durability": "IP67 Waterproof", "Battery": "10 Hours"} 
    },
    { 
        id: 39, 
        name: "Jabra Elite 10 Gen 2", 
        price: 21999, 
        img: "https://m.media-amazon.com/images/I/61B+9Fm4GTL._SL1500_.jpg", 
        tag: "Comfort Fit", 
        category: "audio", 
        specs: {"Audio": "Dolby Atmos with Tracking", "NC": "Advanced Jabra ANC", "Call": "6-Mic Call Technology", "Battery": "6 Hours (27 with Case)"} 
    },
    { 
        id: 40, 
        name: "V-MODA Crossfade 3", 
        price: 26999, 
        img: "https://m.media-amazon.com/images/I/61S-tV3u3PL._SL1200_.jpg", 
        tag: "DJ Choice", 
        category: "audio", 
        specs: {"Sound": "Club-like Club Sound", "Battery": "30 Hours", "Build": "SteelFlex Headband", "Custom": "Shield Customization"} 
    },
    // accessories
    { 
        id: 41, 
        name: "NoiseFit Halo", 
        price: 3999, 
        img: "https://www.gonoise.com/cdn/shop/files/ChatGPT_Image_Jan_14__2026__11_40_11_AM-removebg-preview.png", 
        tag: "Trending", 
        category: "accessory", 
        specs: {"Screen": "1.43\" AMOLED", "Health": "Heart & SpO2 Monitoring", "Battery": "7 Days Typical Use", "Build": "Premium Metallic Finish"} 
    },
    { 
        id: 42, 
        name: "Samsung Galaxy Watch Ultra", 
        price: 59999, 
        img: "https://m.media-amazon.com/images/I/61f6vN7v0DL._SL1500_.jpg", 
        tag: "Rugged Wearable", 
        category: "accessory", 
        specs: {"Durability": "Titanium Build & IP68", "Battery": "Up to 100 Hours", "AI": "Galaxy AI Health Insights", "GPS": "Dual-Frequency Precision"} 
    },
    { 
        id: 43, 
        name: "Apple Watch Series 10", 
        price: 46900, 
        img: "https://m.media-amazon.com/images/I/71atv69Y-vL._SL1500_.jpg", 
        tag: "Iconic Wearable", 
        category: "accessory", 
        specs: {"Display": "Always-On Retina OLED", "Health": "ECG & Sleep Apnea Alerts", "Charging": "Fast Charge to 80% in 30min", "Chip": "S10 SiP"} 
    },
    { 
        id: 44, 
        name: "Cmf by Nothing Watch Pro 2", 
        price: 4999, 
        img: "https://m.media-amazon.com/images/I/61N8S-Fp37L._SL1500_.jpg", 
        tag: "Minimalist", 
        category: "accessory", 
        specs: {"Screen": "1.32\" AMOLED Auto-Brightness", "Design": "Interchangeable Bezels", "GPS": "Built-in Multi-system", "Calls": "AI Noise Reduction"} 
    },
    { 
        id: 45, 
        name: "Sony WF-1000XM5 TWS", 
        price: 23990, 
        img: "https://m.media-amazon.com/images/I/51S9u8y6pVL._SL1500_.jpg", 
        tag: "Best TWS", 
        category: "accessory", 
        specs: {"Audio": "Integrated Processor V2", "NC": "Dual Feedback Mics", "Battery": "8 Hours (24 with Case)", "Feature": "Head Tracking Spatial Audio"} 
    },
    { 
        id: 46, 
        name: "Boat Lunar Orbit", 
        price: 2499, 
        img: "https://m.media-amazon.com/images/I/61S-r5+H5RL._SL1500_.jpg", 
        tag: "Budget Style", 
        category: "accessory", 
        specs: {"Screen": "1.32\" HD Display", "Calling": "Advanced BT Calling", "Sports": "100+ Sports Modes", "Design": "Circular Luxe Finish"} 
    },
    { 
        id: 47, 
        name: "Anker 737 Power Bank", 
        price: 12999, 
        img: "https://m.media-amazon.com/images/I/61H-E-nU08L._SL1500_.jpg", 
        tag: "Power Accessory", 
        category: "accessory", 
        specs: {"Capacity": "24,000mAh", "Output": "140W Two-Way Charging", "Display": "Smart Digital Monitoring", "Ports": "2x USB-C, 1x USB-A"} 
    },
    { 
        id: 48, 
        name: "Logitech MX Master 3S", 
        price: 9495, 
        img: "https://m.media-amazon.com/images/I/61ni3t1ryQL._SL1500_.jpg", 
        tag: "Productivity", 
        category: "accessory", 
        specs: {"Sensor": "8K DPI Track-on-Glass", "Clicks": "Quiet Click Technology", "Scroll": "MagSpeed Electromagnetic", "Battery": "70 Days per Charge"} 
    },
    { 
        id: 49, 
        name: "Belkin MagSafe Wireless Charger", 
        price: 4499, 
        img: "https://m.media-amazon.com/images/I/51X7W7Y7zGL._SL1500_.jpg", 
        tag: "Essentials", 
        category: "accessory", 
        specs: {"Speed": "15W Fast Wireless", "Feature": "Official MagSafe Connection", "Stand": "Pop-up Kickstand", "Cord": "2M Braided Cable"} 
    },
    { 
        id: 50, 
        name: "Samsung Galaxy SmartTag2", 
        price: 2799, 
        img: "https://m.media-amazon.com/images/I/51f95vXfVXL._SL1500_.jpg", 
        tag: "Utility", 
        category: "accessory", 
        specs: {"Battery": "Up to 500 Days", "Tech": "Compass View & UWB", "Rating": "IP67 Water Resistant", "Network": "Galaxy Find Network"} 
    },
    { 
        id: 51, 
        name: "Razer BlackWidow V4 Pro", 
        price: 22999, 
        img: "https://m.media-amazon.com/images/I/71v7l6E+B1L._SL1500_.jpg", 
        tag: "Gaming Accessory", 
        category: "accessory", 
        specs: {"Keys": "Mechanical Green Switches", "RGB": "Underglow Per-Key Lighting", "Control": "8 Dedicated Macro Keys", "Polling": "8000Hz Rate"} 
    },
    { 
        id: 52, 
        name: "Seagate Expansion 2TB HDD", 
        price: 5999, 
        img: "https://m.media-amazon.com/images/I/81tjLksKkBL._SL1500_.jpg", 
        tag: "Storage", 
        category: "accessory", 
        specs: {"Capacity": "2TB External Drive", "Interface": "USB 3.0 High Speed", "Compatibility": "Windows & Mac Ready", "Warranty": "3 Year Rescue Services"} 
    },
    { 
        id: 53, 
        name: "HyperX SoloCast Mic", 
        price: 4290, 
        img: "https://m.media-amazon.com/images/I/61m6-N1I7pL._SL1200_.jpg", 
        tag: "Streaming", 
        category: "accessory", 
        specs: {"Audio": "Plug N Play Cardioid", "Feature": "Tap-to-Mute with LED", "Mount": "Flexible Adjustable Stand", "Format": "24-bit/96kHz Hi-Res"} 
    },
    { 
        id: 54, 
        name: "SanDisk Extreme Pro 128GB", 
        price: 1899, 
        img: "https://m.media-amazon.com/images/I/71K5R2-D1cL._SL1500_.jpg", 
        tag: "High Speed", 
        category: "accessory", 
        specs: {"Read Speed": "Up to 200MB/s", "Standard": "V30 for 4K Video", "A2": "Faster App Performance", "Durability": "Shock & X-ray Proof"} 
    },
    { 
        id: 55, 
        name: "EvoFox Gamepad", 
        price: 1599, 
        img: "https://m.media-amazon.com/images/I/61pD7XkS2-L._SL1500_.jpg", 
        tag: "Gaming", 
        category: "accessory", 
        specs: {"Connectivity": "Wireless Bluetooth 5.0", "Battery": "8 Hours Playtime", "Vibration": "Dual Rumble Motors", "Support": "Android & Windows"} 
    },
    { 
        id: 56, 
        name: "Spigen Liquid Air Case (iPhone)", 
        price: 1299, 
        img: "https://m.media-amazon.com/images/I/71Os1ndA5DL._SL1500_.jpg", 
        tag: "Protection", 
        category: "accessory", 
        specs: {"Material": "TPU Matte Finish", "Tech": "Air Cushion Drop Protection", "Design": "Geometric Modern Pattern", "Fit": "Slim & Pocket Friendly"} 
    },
    { 
        id: 57, 
        name: "Amazon Basics Laptop Sleeve", 
        price: 899, 
        img: "https://m.media-amazon.com/images/I/81xUe6Zf6XL._SL1500_.jpg", 
        tag: "Essentials", 
        category: "accessory", 
        specs: {"Size": "Up to 15.6 inch", "Material": "Neoprene Padding", "Pocket": "Small Accessory Pouch", "Weight": "Ultra Lightweight"} 
    },
    { 
        id: 58, 
        name: "OnePlus 100W Dual Port Charger", 
        price: 3999, 
        img: "https://m.media-amazon.com/images/I/51w7p4qI3cL._SL1500_.jpg", 
        tag: "SuperVOOC", 
        category: "accessory", 
        specs: {"Port": "USB-C & USB-A Dual", "Tech": "GaN Fast Charging", "Safety": "11 Levels Protection", "Power": "Charge Laptop & Phone"} 
    },
    { 
        id: 59, 
        name: "Fitbit Charge 6", 
        price: 14999, 
        img: "https://m.media-amazon.com/images/I/71p-G8+M71L._SL1500_.jpg", 
        tag: "Fitness Tracker", 
        category: "accessory", 
        specs: {"Heart": "Most Accurate Fitbit Sensor", "GPS": "Built-in Run Tracking", "Google": "Maps & Wallet Integrated", "Battery": "7 Days Life"} 
    },
    { 
        id: 60, 
        name: "TP-Link Nano USB Bluetooth", 
        price: 599, 
        img: "https://m.media-amazon.com/images/I/51rYw6X7zML._SL1000_.jpg", 
        tag: "Connectivity", 
        category: "accessory", 
        specs: {"Standard": "Bluetooth 5.0 High Speed", "Design": "Miniature Plug-and-forget", "OS": "Win 11/10/8.1/7 Ready", "Range": "Up to 20m Stable"} 
    },
    // laptops
    { 
        id: 61, 
        name: "Alienware M18 R2", 
        price: 350000, 
        img: "https://m.media-amazon.com/images/I/71VfI6VCi2L._SL1500_.jpg", 
        tag: "Gaming Beast", 
        category: "laptop", 
        specs: {"Graphics": "NVIDIA RTX 4090 16GB", "RAM": "32GB DDR5", "Display": "18\" QHD+ 480Hz", "Processor": "Intel Core i9-14900HX"} 
    },
    { 
        id: 62, 
        name: "MacBook Pro M3 Max", 
        price: 349900, 
        img: "https://m.media-amazon.com/images/I/616vPrSIn6L._SL1500_.jpg", 
        tag: "Pro Workstation", 
        category: "laptop", 
        specs: {"Chip": "Apple M3 Max (14-core CPU)", "RAM": "36GB Unified Memory", "Display": "16.2\" Liquid Retina XDR", "Battery": "Up to 22 Hours"} 
    },
    { 
        id: 63, 
        name: "ROG Zephyrus G14", 
        price: 174990, 
        img: "https://m.media-amazon.com/images/I/719f9v-m8fL._SL1500_.jpg", 
        tag: "Compact Power", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4070 8GB", "Processor": "Ryzen 9 8945HS", "Display": "14\" 3K OLED 120Hz", "Weight": "1.50 Kg"} 
    },
    { 
        id: 64, 
        name: "Dell XPS 13 9340", 
        price: 139990, 
        img: "https://m.media-amazon.com/images/I/61j8S+vXFPL._SL1500_.jpg", 
        tag: "Ultraportable", 
        category: "laptop", 
        specs: {"Processor": "Intel Core Ultra 7", "RAM": "16GB LPDDR5x", "Display": "13.4\" FHD+ Touch", "Design": "CNC Aluminum Body"} 
    },
    { 
        id: 65, 
        name: "HP Victus 15", 
        price: 62990, 
        img: "https://m.media-amazon.com/images/I/71f2I8C9pHL._SL1500_.jpg", 
        tag: "Mid-Range Gaming", 
        category: "laptop", 
        specs: {"Graphics": "RTX 3050 4GB", "Processor": "Intel Core i5-13420H", "RAM": "16GB DDR4", "Display": "15.6\" 144Hz"} 
    },
    { 
        id: 66, 
        name: "Lenovo Legion Slim 5", 
        price: 124990, 
        img: "https://m.media-amazon.com/images/I/61m6-N1I7pL._SL1200_.jpg", 
        tag: "Versatile Gaming", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4060 8GB", "Processor": "Ryzen 7 7840HS", "Display": "16\" WQXGA 165Hz", "Cooling": "Legion Coldfront 5.0"} 
    },
    { 
        id: 67, 
        name: "MacBook Air M2", 
        price: 94900, 
        img: "https://m.media-amazon.com/images/I/71v2jvh6n7L._SL1500_.jpg", 
        tag: "Student Choice", 
        category: "laptop", 
        specs: {"Chip": "Apple M2 Chip", "RAM": "8GB Unified Memory", "Display": "13.6\" Liquid Retina", "Design": "Fanless Silent Design"} 
    },
    { 
        id: 68, 
        name: "ASUS Vivobook S 16 OLED", 
        price: 89990, 
        img: "https://m.media-amazon.com/images/I/71fB8B-Hh-L._SL1500_.jpg", 
        tag: "OLED Master", 
        category: "laptop", 
        specs: {"Processor": "Intel Core Ultra 5", "Display": "16\" 3.2K OLED 120Hz", "RAM": "16GB LPDDR5x", "Feature": "RGB Backlit Keyboard"} 
    },
    { 
        id: 69, 
        name: "Acer Predator Helios Neo 16", 
        price: 119990, 
        img: "https://m.media-amazon.com/images/I/71Xm3p-V9UL._SL1500_.jpg", 
        tag: "Performance King", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4060 8GB", "Processor": "Intel Core i7-13700HX", "RAM": "16GB DDR5", "Display": "16\" WUXGA 165Hz"} 
    },
    { 
        id: 70, 
        name: "Microsoft Surface Laptop 7", 
        price: 116990, 
        img: "https://m.media-amazon.com/images/I/61u9zN1HYCL._SL1500_.jpg", 
        tag: "AI PC", 
        category: "laptop", 
        specs: {"Processor": "Snapdragon X Elite", "NPU": "45 TOPS for AI", "Display": "13.8\" PixelSense Flow", "Battery": "Up to 20 Hours"} 
    },
    { 
        id: 71, 
        name: "MSI Katana 17", 
        price: 98990, 
        img: "https://m.media-amazon.com/images/I/61pD7XkS2-L._SL1500_.jpg", 
        tag: "Large Gaming", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4050 6GB", "Processor": "Intel Core i7-13620H", "Display": "17.3\" FHD 144Hz", "Keyboard": "4-Zone RGB"} 
    },
    { 
        id: 72, 
        name: "Samsung Galaxy Book4 Pro", 
        price: 145990, 
        img: "https://m.media-amazon.com/images/I/71f2I8C9pHL._SL1500_.jpg", 
        tag: "Premium Eco", 
        category: "laptop", 
        specs: {"Display": "14\" Dynamic AMOLED 2X", "Processor": "Intel Core Ultra 7", "Feature": "Touch Screen & S-Pen", "Integration": "Galaxy Ecosystem"} 
    },
    { 
        id: 73, 
        name: "Acer Swift Go 14", 
        price: 59990, 
        img: "https://m.media-amazon.com/images/I/71pE1y8oG+L._SL1500_.jpg", 
        tag: "Value Pro", 
        category: "laptop", 
        specs: {"Display": "14\" OLED 2.8K 90Hz", "Processor": "Intel Core i5-13500H", "RAM": "16GB LPDDR5", "Weight": "1.25 Kg"} 
    },
    { 
        id: 74, 
        name: "Razer Blade 16", 
        price: 389990, 
        img: "https://m.media-amazon.com/images/I/71VfI6VCi2L._SL1500_.jpg", 
        tag: "Ultimate Gaming", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4090 16GB", "Display": "16\" Dual-Mode Mini-LED", "Processor": "Intel Core i9-14900HX", "Build": "Anodized Aluminum"} 
    },
    { 
        id: 75, 
        name: "Lenovo Yoga Slim 7i", 
        price: 104990, 
        img: "https://m.media-amazon.com/images/I/61ni3t1ryQL._SL1500_.jpg", 
        tag: "Premium Ultrabook", 
        category: "laptop", 
        specs: {"Processor": "Intel Core Ultra 7", "Display": "14\" 2.8K PureSight OLED", "Battery": "65Wh Fast Charge", "Audio": "Dolby Atmos 4-Speaker"} 
    },
    { 
        id: 76, 
        name: "ASUS TUF Gaming F15", 
        price: 74990, 
        img: "https://m.media-amazon.com/images/I/71K5R2-D1cL._SL1500_.jpg", 
        tag: "Durability", 
        category: "laptop", 
        specs: {"Graphics": "RTX 3050 4GB", "Processor": "Intel Core i7-12700H", "Durability": "Military-Grade MIL-STD-810H", "RAM": "16GB DDR4"} 
    },
    { 
        id: 77, 
        name: "HP Pavilion Plus 14", 
        price: 79990, 
        img: "https://m.media-amazon.com/images/I/81xUe6Zf6XL._SL1500_.jpg", 
        tag: "All-Rounder", 
        category: "laptop", 
        specs: {"Processor": "Intel Core i7-1355U", "Display": "14\" 2.8K OLED 120Hz", "Camera": "5MP IR Camera", "RAM": "16GB LPDDR5x"} 
    },
    { 
        id: 78, 
        name: "Gigabyte G5 KF", 
        price: 84990, 
        img: "https://m.media-amazon.com/images/I/71p-G8+M71L._SL1500_.jpg", 
        tag: "Budget Performance", 
        category: "laptop", 
        specs: {"Graphics": "RTX 4060 8GB", "Processor": "Intel Core i5-12500H", "Display": "15.6\" 144Hz", "Weight": "1.9 Kg"} 
    },
    { 
        id: 79, 
        name: "ASUS Zenbook S 13 OLED", 
        price: 129990, 
        img: "https://m.media-amazon.com/images/I/51rYw6X7zML._SL1000_.jpg", 
        tag: "Thinnest Laptop", 
        category: "laptop", 
        specs: {"Display": "13.3\" 2.8K OLED", "Thickness": "1cm Ultra-Thin", "Weight": "1 Kg", "Sustainability": "Recycled Materials Build"} 
    },
    { 
        id: 80, 
        name: "Acer Aspire 5", 
        price: 49990, 
        img: "https://m.media-amazon.com/images/I/71XU8XG2E+L._SL1500_.jpg", 
        tag: "Budget Daily", 
        category: "laptop", 
        specs: {"Processor": "Intel Core i5-1335U", "RAM": "16GB DDR4", "Storage": "512GB SSD", "Display": "15.6\" FHD IPS"} 
    }
    
];
const grid = document.getElementById('gallery-grid');
const detailsModal = new bootstrap.Modal(document.getElementById('detailsModal'));

function createCard(item) {
    return `
        <div class="gallery-card shadow-sm">
            <div class="prod-img-area"><img src="${item.img}" alt="${item.name}"></div>
            <div class="p-4">
                <span class="badge rounded-pill bg-light text-dark border mb-2" style="font-size: 0.7rem;">${item.tag}</span>
                <h6 class="fw-bold mb-1">${item.name}</h6>
                <p class="text-primary fw-bold mb-3">${item.price}</p>
                <button class="btn btn-primary w-100 rounded-pill fw-bold" onclick="showDetails(${item.id})">View Details</button>
            </div>
        </div>
    `;
}

// SHOW DETAILS FUNCTIONALITY
window.showDetails = (id) => {
    const product = productDatabase.find(p => p.id === id);
    document.getElementById('modalTitle').innerText = product.name;
    document.getElementById('modalImg').src = product.img;
    let specsHtml = '';
    for (let [key, value] of Object.entries(product.specs)) {
        specsHtml += `<div class="spec-item"><strong>${key}</strong> <span class="text-muted">${value}</span></div>`;
    }
    document.getElementById('modalSpecs').innerHTML = specsHtml;
    detailsModal.show();
};

function filterGallery(category, btnElement) {
    document.querySelectorAll('.btn-category').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    grid.innerHTML = "";
    const filtered = category === 'all' ? productDatabase : productDatabase.filter(p => p.category === category);
    filtered.forEach(product => grid.insertAdjacentHTML('beforeend', createCard(product)));
}

window.onload = () => filterGallery('all', document.querySelector('.btn-category'));
