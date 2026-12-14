import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteButton } from "@/components/shared/cta-buttons";
import { Dashboard } from "@/components/mockups/dashboard";
import { HeroVideo } from "./hero-video";

const stats = [["10", "connected modules"], ["R299", "per month, indicative from"], ["Quotation", "based sales model"]];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 pt-20 text-white md:pt-28">
      <HeroVideo />
      <div className="grid-texture absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
      <div className="container">
        <p className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> Tyre business management software for South Africa
        </p>
        <h1 className="rise mt-6 max-w-4xl text-[2.5rem] font-extrabold leading-[1.02] text-white [animation-delay:.08s] sm:text-6xl lg:text-7xl">
          Run Your Tyre Business Smarter with <span className="text-brand-600 [text-shadow:0_0_40px_rgb(37_99_235/.5)] sm:text-[#6EA0FF]">TyreConnect.</span>
        </h1>
        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75 [animation-delay:.16s]">
          Your complete digital platform for managing tyre sales enquiries, inventory, customers, quotations and business operations, all in one place.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:.24s]">
          <QuoteButton size="lg" />
          <Button asChild variant="onDark" size="lg"><Link href="/platform">Explore the Platform <ArrowRight size={18} /></Link></Button>
        </div>
        <dl className="rise mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/15 pt-6 [animation-delay:.32s]">
          {stats.map(([n, l]) => (
            <div key={n}><dt className="font-display text-2xl font-bold text-white sm:text-3xl">{n}</dt><dd className="mt-1 text-xs text-white/60 sm:text-sm">{l}</dd></div>
          ))}
        </dl>
        <div className="rise relative mx-auto mt-14 max-w-5xl [animation-delay:.4s]">
          <div className="absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_30%,rgb(37_99_235/.45),transparent)]" aria-hidden="true" />
          <Dashboard className="floaty -mb-px rounded-b-none" />
        </div>
      </div>
    </section>
  );
}
