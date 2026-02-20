// ============================================================
// 🧭 NAVIGATION — EDIT MENU STRUCTURE HERE
// ============================================================

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Delivered Projects", href: "/projects/delivered" },
      { label: "Ongoing Projects", href: "/projects/ongoing" },
    ],
  },
  { label: "Listings", href: "/listings" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  {
    label: "Forms",
    href: "#",
    children: [
      { label: "Schedule a Consultation", href: "/consultation" },
      { label: "Become a Realtor", href: "/become-a-realtor" },
      { label: "e-Application Form", href: "/apply" },
    ],
  },
  {
    label: "Portal",
    href: "#",
    children: [
      { label: "Customer Portal", href: "/portal", external: true },
      { label: "Investor Login", href: "/investor-login", external: true },
      { label: "Investor Register", href: "/investor-register" },
    ],
  },
];
