import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Audience, Benefits, Features, FinalCta, HowItWorks, PricingPreview, ProblemSolution } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Tyre Shop Management Software for South Africa",
  description: "Manage tyre enquiries, inventory, customers and quotations in one platform, with a branded website for your tyre business.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (<><Hero /><Audience /><ProblemSolution /><Features /><HowItWorks /><Benefits /><PricingPreview /><FinalCta /></>);
}
