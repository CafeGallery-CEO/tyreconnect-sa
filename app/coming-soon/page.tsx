import type { Metadata } from "next";
import { QuoteButton } from "@/components/shared/cta-buttons";

export const metadata: Metadata = { title: "Login coming soon", robots: { index: false } };

export default function ComingSoon() {
  return (
    <section className="section">
      <div className="container max-w-xl text-center">
        <h1 className="text-3xl">The customer login is not live yet</h1>
        <p className="mt-4 text-muted-strong">Subscribers will sign in to their dashboard here. Contact us to find out when your business can get started.</p>
        <div className="mt-8 flex justify-center"><QuoteButton /></div>
      </div>
    </section>
  );
}
