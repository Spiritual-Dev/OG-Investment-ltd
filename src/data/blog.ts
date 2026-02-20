// ============================================================
// 📝 BLOG POSTS — ADD, EDIT, OR REMOVE ARTICLES HERE
// ============================================================

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole?: string;
  date: string;           // Format: "January 15, 2025"
  readTime: string;       // e.g. "5 min read"
  category: string;
  image: string;
  featured: boolean;
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    id: "blog-001",
    slug: "top-reasons-to-invest-in-lagos-real-estate-2025",
    title: "Top 5 Reasons to Invest in Lagos Real Estate in 2025",
    excerpt:
      "Lagos continues to be one of Africa's hottest real estate markets. Here's why savvy investors are pouring capital into the Lagos property market right now.",
    content: `Lagos remains Africa's commercial capital and one of the fastest-growing mega-cities in the world. With a population exceeding 20 million and continuous infrastructure development, the demand for quality housing and commercial real estate continues to outpace supply significantly.

**1. Population Growth Drives Demand**
Lagos adds thousands of new residents every month. This consistent population influx creates sustained demand for residential properties, making real estate one of the most reliable investments in Nigeria.

**2. Infrastructure Development**
The completion of major projects like the Lekki Deep Sea Port, the 4th Mainland Bridge, and continuous expansion of road networks are transforming previously underdeveloped areas into premium real estate corridors.

**3. Currency Hedge**
Real estate in Lagos provides an excellent hedge against naira devaluation. Property values tend to appreciate in dollar terms even as the naira fluctuates, protecting investors' wealth.

**4. High Rental Yields**
Lagos offers some of the highest rental yields in Africa, particularly in the Lekki-Ajah axis, Victoria Island, and Ikoyi. Investors can expect rental yields of 8–12% per annum on well-located properties.

**5. Government Policy Support**
Recent government policies aimed at improving the ease of doing business in Lagos, alongside land title reforms, are making it easier for investors to secure clean title documents and conduct transparent transactions.`,
    author: "Osekpolo Investment Team",
    authorRole: "Research & Advisory",
    date: "January 15, 2025",
    readTime: "5 min read",
    category: "Investment Tips",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    featured: true,
    tags: ["Lagos", "Investment", "Real Estate", "2025"],
  },
  {
    id: "blog-002",
    slug: "buyers-guide-property-documents-nigeria",
    title: "A Complete Buyer's Guide to Property Documents in Nigeria",
    excerpt:
      "Navigating property titles and legal documents in Nigeria can be complex. This guide breaks down everything you need to know before purchasing any property.",
    content: `Understanding property documentation is one of the most critical aspects of buying real estate in Nigeria. This guide will walk you through the essential documents every buyer must verify.

**Certificate of Occupancy (C of O)**
The C of O is the gold standard of land title in Nigeria. Issued by state governments, it grants a 99-year leasehold title to the holder. Always verify the authenticity of a C of O with the relevant state lands bureau.

**Deed of Assignment**
When a property is sold, a Deed of Assignment is used to transfer ownership from seller to buyer. This document must be registered with the state lands registry to be legally effective.

**Survey Plan**
A survey plan shows the exact dimensions and coordinates of the land. Always ensure the survey plan matches the physical property boundaries and is signed by a registered surveyor.

**Governor's Consent**
In Lagos State, when a property with a C of O is sold, the buyer must obtain Governor's Consent to complete the legal transfer of the leasehold interest. This is a critical step often overlooked by buyers.

**Building Approval Plans**
For developed properties, verify that the building was constructed with approved plans from the local planning authority. Unapproved structures can be demolished by the government.`,
    author: "Legal Advisory Team",
    authorRole: "Property Law Specialists",
    date: "February 3, 2025",
    readTime: "7 min read",
    category: "Buyer's Guide",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    featured: true,
    tags: ["Documentation", "Legal", "Buyer's Guide", "Nigeria"],
  },
  {
    id: "blog-003",
    slug: "lekki-ajah-corridor-real-estate-hotspot",
    title: "Why the Lekki-Ajah Corridor is Lagos's Hottest Real Estate Zone",
    excerpt:
      "The Lekki-Ajah axis has transformed dramatically over the past decade. We explore what's driving this growth and which areas offer the best investment value today.",
    content: `The Lekki-Ajah corridor stretches from the Lekki Phase 1 axis all the way to Abraham Adesanya roundabout and beyond into the Ibeju-Lekki area. Over the past decade, this corridor has seen extraordinary infrastructure investment and population growth.

**Key Drivers of Growth**
The Lekki Free Trade Zone, Dangote Refinery, Lekki Deep Sea Port, and the Pan-Atlantic University have all established major anchors that continue to attract businesses and residents alike.

**Price Appreciation**
Properties purchased in the Ajah area five years ago have in many cases tripled in value, outperforming most other asset classes in Nigeria over the same period.

**Affordability Window**
While Lekki Phase 1 prices have matured, areas like Abraham Adesanya, Sangotedo, Ogombo, and Eleko still offer entry-level pricing with significant appreciation potential as infrastructure catches up.

**Our Recommendation**
For investors with a 3–5 year horizon, the Ajah-Ibeju corridor offers the best risk-adjusted returns in Lagos real estate today.`,
    author: "Market Research Team",
    authorRole: "Real Estate Analysts",
    date: "March 10, 2025",
    readTime: "6 min read",
    category: "Market Insights",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    featured: false,
    tags: ["Lekki", "Ajah", "Market Insights", "Investment"],
  },
];
