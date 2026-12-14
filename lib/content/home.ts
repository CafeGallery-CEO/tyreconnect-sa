import { BarChart3, Boxes, BookOpen, Building2, CalendarCheck, FileText, Globe, Inbox, UserCog, Users } from "lucide-react";

export const audiences = [
  { t: "Independent tyre shops", d: "Look professional online and stop losing enquiries." },
  { t: "Established retailers", d: "Bring stock, quotes and customers into one system." },
  { t: "Multi-branch businesses", d: "See every branch's activity from one dashboard." },
  { t: "Commercial and truck specialists", d: "Quote on heavy-duty ranges and repeat accounts." },
  { t: "Fleet service providers", d: "Track fleet customers, vehicles and follow-ups." },
];
export const problems = [
  "Managing stock manually without visibility",
  "Losing customer enquiries",
  "Preparing quotations through disconnected systems",
  "No professional online presence",
  "Struggling to monitor branch performance",
  "Losing track of customers and follow-ups",
];
export const features = [
  { id: "website", icon: Globe, t: "Professional Business Website", d: "A branded website showing your services, tyres and contact details." },
  { id: "catalogue", icon: BookOpen, t: "Tyre Catalogue Management", d: "Add your own brands, sizes and prices, and keep the catalogue current." },
  { id: "inventory", icon: Boxes, t: "Manual Inventory Management", d: "Record and update your own stock so you always know what you hold." },
  { id: "enquiries", icon: Inbox, t: "Customer Enquiry Management", d: "Every website enquiry lands in one inbox, ready to action." },
  { id: "quotations", icon: FileText, t: "Quotation Management", d: "Build, send and track quotations from a single screen." },
  { id: "customers", icon: Users, t: "Customer Relationship Management", d: "Keep customer details, history and follow-ups together." },
  { id: "bookings", icon: CalendarCheck, t: "Workshop Bookings", d: "Manage fitment and service bookings alongside your quotes." },
  { id: "branches", icon: Building2, t: "Multi-Branch Management", d: "Run several branches under one account, depending on your plan." },
  { id: "staff", icon: UserCog, t: "Staff Management", d: "Give team members the access they need, depending on your plan." },
  { id: "reports", icon: BarChart3, t: "Reports and Analytics", d: "Understand enquiries, quotations and stock at a glance." },
];
export const steps = [
  { t: "Subscribe to TyreConnect", d: "Choose the plan that suits your business." },
  { t: "Set up your profile and website", d: "Add your business details and branding." },
  { t: "Add products, prices and stock", d: "Load your tyre range and keep stock up to date." },
  { t: "Receive enquiries, send quotations", d: "Respond to customers from your dashboard." },
];
export const benefits = [
  "Professional online presence", "Better organisation", "Improved customer service", "Faster quotation processing",
  "Better stock visibility", "Centralised business information", "More control over operations",
];
export const plans = [
  { name: "Starter", price: "R299", setup: "R1,499", hot: false, intro: "For shops that need a professional online presence.",
    items: ["Professional branded website", "Business information and services", "Tyre catalogue", "Customer enquiry forms", "WhatsApp integration", "Basic reporting"] },
  { name: "Professional", price: "R599", setup: "R2,999", hot: true, intro: "Everything in Starter, plus:",
    items: ["Management dashboard", "Inventory management", "Quotation management", "Customer management", "Workshop bookings", "Promotions", "Enhanced reporting"] },
  { name: "Enterprise", price: "R999", setup: "R5,999", hot: false, intro: "Everything in Professional, plus:",
    items: ["Multiple branches", "Advanced inventory features", "Staff roles and permissions", "Fleet management features", "Advanced reporting", "Priority support"] },
];
