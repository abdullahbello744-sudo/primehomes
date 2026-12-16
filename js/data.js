// =====================================================
// PRIMEHOMES — PROPERTY DATA (ALL 20 HOUSES + 5 INTERIORS EACH)
// =====================================================

const properties = [
  {
    id: 1,
    title: "Luxury 4-Bedroom Detached Duplex",
    type: "sale",
    price: 180000000,
    priceUSD: 220000,
    location: "Lekki Phase 1, Lagos",
    bedrooms: 4,
    bathrooms: 5,
    area: "450 sqm",
    image: "images/house1.jpg",
    interiors: [
      "images/hero11.jpg", "images/hero12.jpg", "images/hero13.jpg", "images/hero14.jpg", "images/hero15.jpg"
    ],
    description: "A stunning contemporary duplex in the heart of Lekki Phase 1. Features a spacious open-plan living area, modern kitchen, private swimming pool, and 24/7 security."
  },
  {
    id: 2,
    title: "Modern 3-Bedroom Apartment",
    type: "rent",
    price: 4500000,
    priceUSD: 5500,
    location: "Ikoyi, Lagos",
    bedrooms: 3,
    bathrooms: 3,
    area: "180 sqm",
    image: "images/house2.jpg",
    interiors: [
      "images/hero21.jpg", "images/hero22.jpg", "images/hero23.jpg", "images/hero24.jpg", "images/hero25.jpg"
    ],
    description: "Fully serviced 3-bedroom apartment with panoramic city views. Includes gym access, swimming pool, and dedicated parking."
  },
  {
    id: 3,
    title: "5-Bedroom Mansion with Garden",
    type: "sale",
    price: 450000000,
    priceUSD: 550000,
    location: "Maitama, Abuja",
    bedrooms: 5,
    bathrooms: 6,
    area: "800 sqm",
    image: "images/house3.jpg",
    interiors: [
      "images/hero31.jpg", "images/hero32.jpg", "images/hero33.jpg", "images/hero34.jpg", "images/hero35.jpg"
    ],
    description: "An exquisite mansion in Maitama with manicured gardens, a grand entrance, home cinema, and staff quarters."
  },
  {
    id: 4,
    title: "2-Bedroom Flat for Rent",
    type: "rent",
    price: 1800000,
    priceUSD: 2200,
    location: "Yaba, Lagos",
    bedrooms: 2,
    bathrooms: 2,
    area: "95 sqm",
    image: "images/house4.jpg",
    interiors: [
      "images/hero41.jpg", "images/hero42.jpg", "images/hero43.jpg", "images/hero44.jpg", "images/hero45.jpg"
    ],
    description: "Affordable and well-maintained 2-bedroom flat close to universities and business hubs. Ideal for young professionals."
  },
  {
    id: 5,
    title: "4-Bedroom Semi-Detached Duplex",
    type: "sale",
    price: 95000000,
    priceUSD: 115000,
    location: "Gwarinpa, Abuja",
    bedrooms: 4,
    bathrooms: 4,
    area: "320 sqm",
    image: "images/house5.jpg",
    interiors: [
      "images/hero51.jpg", "images/hero52.jpg", "images/hero53.jpg", "images/hero54.jpg", "images/hero55.jpg"
    ],
    description: "Beautiful semi-detached duplex in a serene Gwarinpa estate with fitted kitchen and private backyard."
  },
  {
    id: 6,
    title: "Penthouse Apartment with Ocean View",
    type: "rent",
    price: 12000000,
    priceUSD: 14500,
    location: "Victoria Island, Lagos",
    bedrooms: 4,
    bathrooms: 4,
    area: "300 sqm",
    image: "images/house6.jpg",
    interiors: [
      "images/hero61.jpg", "images/hero62.jpg", "images/hero63.jpg", "images/hero64.jpg", "images/hero65.jpg"
    ],
    description: "Luxury penthouse with breathtaking ocean views, private terrace, and concierge service."
  },
  {
    id: 7,
    title: "3-Bedroom Bungalow",
    type: "sale",
    price: 45000000,
    priceUSD: 55000,
    location: "Port Harcourt, Rivers",
    bedrooms: 3,
    bathrooms: 2,
    area: "200 sqm",
    image: "images/house7.jpg",
    interiors: [
      "images/hero71.jpg", "images/hero72.jpg", "images/hero73.jpg", "images/hero74.jpg", "images/hero75.jpg"
    ],
    description: "Cozy 3-bedroom bungalow in a quiet neighborhood with spacious compound and parking for 3 cars."
  },
  {
    id: 8,
    title: "6-Bedroom Luxury Villa",
    type: "sale",
    price: 600000000,
    priceUSD: 730000,
    location: "Banana Island, Lagos",
    bedrooms: 6,
    bathrooms: 7,
    area: "1000 sqm",
    image: "images/house8.jpg",
    interiors: [
      "images/hero81.jpg", "images/hero82.jpg", "images/hero83.jpg", "images/hero84.jpg", "images/hero85.jpg"
    ],
    description: "Ultra-luxury villa on Banana Island with private jetty, infinity pool, smart home system, and 24/7 security."
  },
  {
    id: 9,
    title: "1-Bedroom Studio Apartment",
    type: "rent",
    price: 900000,
    priceUSD: 1100,
    location: "Surulere, Lagos",
    bedrooms: 1,
    bathrooms: 1,
    area: "55 sqm",
    image: "images/house9.jpg",
    interiors: [
      "images/hero91.jpg", "images/hero92.jpg", "images/hero93.jpg", "images/hero94.jpg", "images/hero95.jpg"
    ],
    description: "Compact and modern studio apartment, perfect for singles or students. Close to transport and shopping."
  },
  {
    id: 10,
    title: "4-Bedroom Terrace Duplex",
    type: "sale",
    price: 75000000,
    priceUSD: 92000,
    location: "Ibadan, Oyo",
    bedrooms: 4,
    bathrooms: 4,
    area: "280 sqm",
    image: "images/house10.jpg",
    interiors: [
      "images/hero101.jpg", "images/hero102.jpg", "images/hero103.jpg", "images/hero104.jpg", "images/hero105.jpg"
    ],
    description: "Newly built terrace duplex in a gated estate with modern finishes and ample parking."
  },
  {
    id: 11,
    title: "3-Bedroom Apartment for Rent",
    type: "rent",
    price: 3000000,
    priceUSD: 3600,
    location: "Wuse 2, Abuja",
    bedrooms: 3,
    bathrooms: 3,
    area: "160 sqm",
    image: "images/house11.jpg",
    interiors: [
      "images/hero111.jpg", "images/hero112.jpg", "images/hero113.jpg", "images/hero114.jpg", "images/hero115.jpg"
    ],
    description: "Serviced 3-bedroom apartment in Wuse 2 with 24/7 power supply and security."
  },
  {
    id: 12,
    title: "5-Bedroom Detached House",
    type: "sale",
    price: 150000000,
    priceUSD: 183000,
    location: "Ajah, Lagos",
    bedrooms: 5,
    bathrooms: 5,
    area: "400 sqm",
    image: "images/house12.jpg",
    interiors: [
      "images/hero121.jpg", "images/hero122.jpg", "images/hero123.jpg", "images/hero124.jpg", "images/hero125.jpg"
    ],
    description: "Spacious detached house in a rapidly developing area with modern kitchen and boys' quarters."
  },
  {
    id: 13,
    title: "2-Bedroom Apartment for Rent",
    type: "rent",
    price: 1500000,
    priceUSD: 1800,
    location: "Port Harcourt, Rivers",
    bedrooms: 2,
    bathrooms: 2,
    area: "100 sqm",
    image: "images/house13.jpg",
    interiors: [
      "images/hero131.jpg", "images/hero132.jpg", "images/hero133.jpg", "images/hero134.jpg", "images/hero135.jpg"
    ],
    description: "Clean and affordable 2-bedroom apartment in a secure compound close to schools and markets."
  },
  {
    id: 14,
    title: "7-Bedroom Presidential Villa",
    type: "sale",
    price: 1200000000,
    priceUSD: 1460000,
    location: "Asokoro, Abuja",
    bedrooms: 7,
    bathrooms: 8,
    area: "1500 sqm",
    image: "images/house14.jpg",
    interiors: [
      "images/hero141.jpg", "images/hero142.jpg", "images/hero143.jpg", "images/hero144.jpg", "images/hero145.jpg"
    ],
    description: "A magnificent presidential villa with grand architecture, landscaped gardens, swimming pool, and gym."
  },
  {
    id: 15,
    title: "3-Bedroom Flat for Rent",
    type: "rent",
    price: 2400000,
    priceUSD: 2900,
    location: "Lekki, Lagos",
    bedrooms: 3,
    bathrooms: 3,
    area: "140 sqm",
    image: "images/house15.jpg",
    interiors: [
      "images/hero151.jpg", "images/hero152.jpg", "images/hero153.jpg", "images/hero154.jpg", "images/hero155.jpg"
    ],
    description: "Modern 3-bedroom flat in Lekki with fitted kitchen, spacious balcony, and secure estate."
  },
  {
    id: 16,
    title: "Luxury 4-Bedroom Townhouse",
    type: "sale",
    price: 110000000,
    priceUSD: 135000,
    location: "Ikeja GRA, Lagos",
    bedrooms: 4,
    bathrooms: 4,
    area: "340 sqm",
    image: "images/house16.jpg",
    interiors: [
      "images/hero161.jpg", "images/hero162.jpg", "images/hero163.jpg", "images/hero164.jpg", "images/hero165.jpg"
    ],
    description: "Elegant townhouse in Ikeja GRA featuring smart home technology, ample parking, and a private garden."
  },
  {
    id: 17,
    title: "2-Bedroom Serviced Apartment",
    type: "rent",
    price: 3600000,
    priceUSD: 4400,
    location: "Jabi, Abuja",
    bedrooms: 2,
    bathrooms: 2,
    area: "120 sqm",
    image: "images/house17.jpg",
    interiors: [
      "images/hero171.jpg", "images/hero172.jpg", "images/hero173.jpg", "images/hero174.jpg", "images/hero175.jpg"
    ],
    description: "Fully serviced apartment in Jabi with constant power, water, gym, and tight security."
  },
  {
    id: 18,
    title: "4-Bedroom Contemporary Duplex",
    type: "sale",
    price: 130000000,
    priceUSD: 158000,
    location: "Gbagada, Lagos",
    bedrooms: 4,
    bathrooms: 4,
    area: "350 sqm",
    image: "images/house18.jpg",
    interiors: [
      "images/hero181.jpg", "images/hero182.jpg", "images/hero183.jpg", "images/hero184.jpg", "images/hero185.jpg"
    ],
    description: "Beautifully finished duplex in Gbagada with spacious rooms, modern fittings, and easy access to the expressway."
  },
  {
    id: 19,
    title: "3-Bedroom Penthouse for Rent",
    type: "rent",
    price: 6500000,
    priceUSD: 7900,
    location: "Maitama, Abuja",
    bedrooms: 3,
    bathrooms: 3,
    area: "210 sqm",
    image: "images/house19.jpg",
    interiors: [
      "images/hero191.jpg", "images/hero192.jpg", "images/hero193.jpg", "images/hero194.jpg", "images/hero195.jpg"
    ],
    description: "High-end penthouse apartment with scenic city views, elevator access, and premium security."
  },
  {
    id: 20,
    title: "8-Bedroom Grand Estate Mansion",
    type: "sale",
    price: 1500000000,
    priceUSD: 1830000,
    location: "Ikoyi, Lagos",
    bedrooms: 8,
    bathrooms: 9,
    area: "1800 sqm",
    image: "images/house20.jpg",
    interiors: [
      "images/hero201.jpg", "images/hero202.jpg", "images/hero203.jpg", "images/hero204.jpg", "images/hero205.jpg"
    ],
    description: "A palatial estate mansion in Ikoyi featuring a private cinema, swimming pool, gym, and staff quarters."
  }
];

const WHATSAPP_NUMBER = "2347072368170";

function formatNaira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function formatUSD(amount) {
  return "$" + amount.toLocaleString("en-US");
}