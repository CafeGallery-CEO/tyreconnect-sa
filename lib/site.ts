// Single source of truth for navigation, links and editable company details.
export const site = {
  name: "TyreConnect SA",
  url: "https://tyreconnect.co.za",
  description:
    "TyreConnect SA is an all-in-one digital platform for South African tyre businesses: branded website, inventory, enquiries, quotations and customer management.",
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL || "/coming-soon",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  // EDIT: replace with confirmed details. Empty values render as "To be confirmed".
  contact: { email: "", phone: "", address: "" },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

export const platformLinks = [
  { label: "Business website", href: "/platform#website" },
  { label: "Inventory", href: "/platform#inventory" },
  { label: "Quotations", href: "/platform#quotations" },
  { label: "Customers", href: "/platform#customers" },
  { label: "Reports", href: "/platform#reports" },
] as const;

export const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "POPIA Privacy Notice", href: "/popia-notice" },
] as const;

export const cta = {
  quote: { label: "Request a Quote", href: "/contact?type=quote" },
  demo: { label: "Book a Demo", href: "/contact?type=demo" },
} as const;
