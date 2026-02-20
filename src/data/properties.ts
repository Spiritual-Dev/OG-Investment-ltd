// ============================================================
// 🏠 PROPERTY LISTINGS — ADD, EDIT, OR REMOVE PROPERTIES HERE
// ============================================================
// To add a new property: copy one block and paste it below, change the details
// To remove a property: delete the entire object from the array
// Images: Use Unsplash URLs or replace with your own hosted images

export type Property = {
  id: string;
  slug: string;          // URL slug — keep lowercase, no spaces (use hyphens)
  title: string;
  type: string;          // e.g. "Terrace Duplex", "Apartment", "Detached"
  location: string;
  price: string;         // e.g. "₦45,000,000" or "Contact for Price"
  priceNote?: string;    // e.g. "Flexible Payment Plan Available"
  status: "available" | "sold" | "ongoing";
  featured: boolean;     // true = show on homepage
  bedrooms: number;
  bathrooms: number;
  toilets?: number;
  area?: string;         // e.g. "250 sqm"
  description: string;
  features: string[];
  images: string[];      // Array of image URLs — first image is the cover
  category: "residential" | "commercial" | "land";
  tag?: string;          // Optional badge e.g. "New Launch", "Hot Deal"
};

export const properties: Property[] = [
  // ─── PROPERTY 1 ─────────────────────────────────────────
  {
    id: "prop-001",
    slug: "4-bedroom-terrace-duplex-lekki",
    title: "4 Bedroom Terrace Duplex",
    type: "Terrace Duplex",
    location: "Lekki Phase 1, Lagos",
    price: "₦85,000,000",
    priceNote: "Flexible Payment Plan Available",
    status: "available",
    featured: true,
    bedrooms: 4,
    bathrooms: 4,
    toilets: 5,
    area: "320 sqm",
    description:
      "A stunning 4-bedroom terrace duplex nestled in the heart of Lekki Phase 1. This property features premium finishes, spacious living areas, and a boys' quarters. Perfect for families seeking luxury and comfort in a secure, gated estate.",
    features: [
      "24/7 Security & CCTV",
      "Backup Power Generator",
      "Fitted Kitchen",
      "Air Conditioning",
      "Covered Parking (2 Cars)",
      "Boys' Quarters (BQ)",
      "Swimming Pool Access",
      "Gym Access",
      "Perimeter Fencing",
      "Borehole & Treated Water",
    ],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    category: "residential",
    tag: "Featured",
  },

  // ─── PROPERTY 2 ─────────────────────────────────────────
  {
    id: "prop-002",
    slug: "3-bedroom-apartment-ajah",
    title: "3 Bedroom Apartment",
    type: "Apartment",
    location: "Ajah, Lagos",
    price: "₦35,000,000",
    priceNote: "Outright or Installment Plan",
    status: "available",
    featured: true,
    bedrooms: 3,
    bathrooms: 3,
    toilets: 4,
    area: "180 sqm",
    description:
      "A beautifully designed 3-bedroom apartment in the rapidly developing Ajah corridor. Modern interiors, top-quality finishes, and a prime location make this an excellent investment or home for a growing family.",
    features: [
      "24/7 Security",
      "Backup Power",
      "Modern Kitchen",
      "Air Conditioning",
      "Covered Parking",
      "Rooftop Lounge",
      "Borehole Water",
      "CCTV Surveillance",
    ],
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    ],
    category: "residential",
    tag: "Hot Deal",
  },

  // ─── PROPERTY 3 ─────────────────────────────────────────
  {
    id: "prop-003",
    slug: "5-bedroom-detached-ikoyi",
    title: "5 Bedroom Fully Detached with BQ",
    type: "Detached Duplex",
    location: "Ikoyi, Lagos",
    price: "₦320,000,000",
    priceNote: "Contact for Payment Terms",
    status: "available",
    featured: true,
    bedrooms: 5,
    bathrooms: 6,
    toilets: 7,
    area: "650 sqm",
    description:
      "An exquisite 5-bedroom fully detached luxury home in the prestigious Ikoyi neighborhood. Designed for the discerning buyer, this property offers unparalleled luxury, privacy, and a world-class living experience.",
    features: [
      "Smart Home Technology",
      "Private Pool",
      "Home Theater",
      "Chef's Kitchen",
      "4-Car Garage",
      "Boys' Quarters (BQ)",
      "Landscape Garden",
      "Inverter/Solar Backup",
      "24/7 Security",
      "Private Gym",
    ],
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    ],
    category: "residential",
    tag: "Luxury",
  },

  // ─── PROPERTY 4 ─────────────────────────────────────────
  {
    id: "prop-004",
    slug: "2-bedroom-apartment-ajah",
    title: "2 Bedroom Apartment",
    type: "Apartment",
    location: "Ajah, Lagos",
    price: "₦22,000,000",
    priceNote: "Flexible Payment Plan",
    status: "available",
    featured: true,
    bedrooms: 2,
    bathrooms: 2,
    toilets: 3,
    area: "120 sqm",
    description:
      "An affordable yet premium 2-bedroom apartment perfect for first-time buyers and investors. Located in the high-growth Ajah area with easy access to major roads, shopping malls, and schools.",
    features: [
      "24/7 Security",
      "Backup Power",
      "Fitted Kitchen",
      "Air Conditioning",
      "Parking Space",
      "Borehole Water",
      "CCTV",
    ],
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
    ],
    category: "residential",
    tag: "Affordable",
  },

  // ─── PROPERTY 5 ─────────────────────────────────────────
  {
    id: "prop-005",
    slug: "commercial-office-space-vi",
    title: "Premium Office Space",
    type: "Commercial",
    location: "Victoria Island, Lagos",
    price: "₦150,000,000",
    priceNote: "Purchase or Lease Available",
    status: "available",
    featured: false,
    bedrooms: 0,
    bathrooms: 4,
    area: "500 sqm",
    description:
      "A premium Grade-A office space in the commercial hub of Victoria Island. Ideal for corporate headquarters, professional firms, and multinational companies seeking a prestigious Lagos address.",
    features: [
      "Open Plan & Private Offices",
      "Conference Rooms",
      "Reception Area",
      "24/7 Power Supply",
      "High-Speed Internet Ready",
      "Elevator Access",
      "Car Park (20 Spaces)",
      "24/7 Security",
      "CCTV",
      "Generator Backup",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    ],
    category: "commercial",
    tag: "Commercial",
  },

  // ─── PROPERTY 6 ─────────────────────────────────────────
  {
    id: "prop-006",
    slug: "land-plot-epe",
    title: "Prime Land Plot (600 sqm)",
    type: "Land",
    location: "Epe, Lagos",
    price: "₦5,500,000",
    priceNote: "Title: C of O",
    status: "available",
    featured: false,
    bedrooms: 0,
    bathrooms: 0,
    area: "600 sqm",
    description:
      "A well-situated dry land plot in the fast-appreciating Epe corridor. Comes with a Certificate of Occupancy (C of O). Perfect for residential or commercial development. High ROI potential.",
    features: [
      "Certificate of Occupancy (C of O)",
      "Dry Land",
      "Good Road Access",
      "Close to Amenities",
      "Survey Plan Available",
      "Perimeter Beacons Set",
    ],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
      "https://images.unsplash.com/photo-1464820453369-31d2c0b651af?w=800&q=80",
    ],
    category: "land",
    tag: "Investment",
  },
];

// ============================================================
// 🏗️ PROJECTS — DELIVERED & ONGOING
// ============================================================

export type Project = {
  id: string;
  title: string;
  location: string;
  year: string;
  type: string;
  units: string;
  description: string;
  image: string;
  status: "delivered" | "ongoing";
  completionDate?: string; // For ongoing projects
  percentComplete?: number; // For ongoing projects (0–100)
};

export const projects: Project[] = [
  // ─── DELIVERED PROJECTS ──────────────────────────────────
  {
    id: "proj-001",
    title: "Osekpolo Gardens Phase 1",
    location: "Ajah, Lagos",
    year: "2022",
    type: "Residential Estate",
    units: "50 Units",
    description:
      "A gated residential estate of 50 terrace duplexes delivered ahead of schedule. All units fully occupied with 100% client satisfaction.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    status: "delivered",
  },
  {
    id: "proj-002",
    title: "Global Heights Apartments",
    location: "Lekki, Lagos",
    year: "2021",
    type: "Apartment Complex",
    units: "32 Units",
    description:
      "A premium 7-storey apartment complex featuring modern amenities, rooftop lounge, and secured underground parking.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    status: "delivered",
  },
  {
    id: "proj-003",
    title: "Investment Plaza",
    location: "Victoria Island, Lagos",
    year: "2023",
    type: "Commercial Complex",
    units: "12 Office Suites",
    description:
      "A Grade-A commercial complex housing premium office suites, retail spaces, and a business lounge.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    status: "delivered",
  },

  // ─── ONGOING PROJECTS ────────────────────────────────────
  {
    id: "proj-004",
    title: "Osekpolo Gardens Phase 2",
    location: "Ajah, Lagos",
    year: "2024",
    type: "Residential Estate",
    units: "80 Units",
    description:
      "The highly anticipated Phase 2 of our flagship estate. Pre-selling now — secure your unit at foundation price.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    status: "ongoing",
    completionDate: "Q4 2025",
    percentComplete: 65,
  },
  {
    id: "proj-005",
    title: "Pinnacle Towers",
    location: "Ikoyi, Lagos",
    year: "2024",
    type: "Luxury Apartments",
    units: "24 Units",
    description:
      "Our most prestigious development yet — a 10-storey luxury tower in Ikoyi with panoramic Lagos Lagoon views.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80",
    status: "ongoing",
    completionDate: "Q2 2026",
    percentComplete: 40,
  },
];

// ============================================================
// 💬 TESTIMONIALS — ADD, EDIT, OR REMOVE CLIENT REVIEWS HERE
// ============================================================

export const testimonials = [
  {
    id: "t1",
    name: "Mr. Adewale Johnson",
    title: "Property Owner",
    quote:
      "Osekpolo Global transformed my real estate investment journey. Their professionalism, transparency, and dedication are second to none. I've recommended them to all my friends and family.",
    rating: 5,
    location: "Lagos, Nigeria",
  },
  {
    id: "t2",
    name: "Mrs. Chioma Obi",
    title: "Happy Homeowner",
    quote:
      "From site inspection to key collection, the entire experience was seamless. The property exceeded our expectations and the team was incredibly helpful throughout.",
    rating: 5,
    location: "Lagos, Nigeria",
  },
  {
    id: "t3",
    name: "Dr. Emeka Nwosu",
    title: "Real Estate Investor",
    quote:
      "I've invested in three properties through Osekpolo Global and each one has delivered exceptional returns. Their market knowledge and integrity make them the best in the business.",
    rating: 5,
    location: "Abuja, Nigeria",
  },
  {
    id: "t4",
    name: "Mr. & Mrs. Adeleke",
    title: "Family Homeowners",
    quote:
      "Finding our dream home felt impossible until we contacted Osekpolo Global. Within weeks, we had our perfect family home at an amazing price. We couldn't be happier!",
    rating: 5,
    location: "Lagos, Nigeria",
  },
];

// ============================================================
// ❓ FAQs — ADD, EDIT, OR REMOVE QUESTIONS AS NEEDED
// ============================================================

export const faqs = [
  {
    question: "What documents do I need to buy a property?",
    answer:
      "You will need a valid government-issued ID (NIN, International Passport, or Driver's License), proof of income or bank statement, two passport photographs, and a completed application form. Our team will guide you through the entire documentation process.",
  },
  {
    question: "Do you offer flexible payment plans?",
    answer:
      "Yes! We offer a variety of payment plans including outright purchase, installment plans (up to 24 months), and mortgage financing partnerships. Contact our sales team to find the plan that works best for you.",
  },
  {
    question: "What title documents do your properties come with?",
    answer:
      "Our properties come with verifiable title documents including Certificate of Occupancy (C of O), Deed of Assignment, Survey Plans, and Governor's Consent where applicable. We ensure every transaction is legally sound.",
  },
  {
    question: "How do I schedule a site inspection?",
    answer:
      "Simply click the 'Schedule a Consultation' button on our website, fill in your details, and our team will contact you within 24 hours to arrange a convenient site visit.",
  },
  {
    question: "Can I invest in your properties from abroad (Diaspora)?",
    answer:
      "Absolutely! We work with many Diaspora investors. We offer virtual tours, digital documentation, and a dedicated diaspora investment support team to make the process smooth wherever you are.",
  },
  {
    question: "How do I become a Metro/Osekpolo Realtor?",
    answer:
      "If you're interested in partnering with us as a registered realtor, click on 'Become a Realtor' in the Forms menu. Complete the KYC form and our partnerships team will get in touch with the next steps.",
  },
];
