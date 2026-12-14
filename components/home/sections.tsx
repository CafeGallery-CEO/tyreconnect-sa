import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { audiences, benefits, features, plans, problems, steps } from "@/lib/content/home";
import { DemoButton, QuoteButton } from "@/components/shared/cta-buttons";
import { Dashboard } from "@/components/mockups/dashboard";
import { cn } from "@/lib/utils";

function Head({ title, text, dark, center }: { title: string; text?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <h2 className={cn("text-3xl md:text-4xl", dark && "text-white")}>{title}</h2>
      {text && <p className={cn("mt-4 text-lg", dark ? "text-white/70" : "text-muted-strong")}>{text}</p>}
    </div>
  );
}

export function Audience() {
  return (
    <section className="section" aria-labelledby="aud">
      <div className="container">
        <Head title="Built for the Modern Tyre Industry." text="From a single workshop to a multi-branch group, TyreConnect adapts to how your tyre business operates." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {audiences.map((a, i) => (
            <li key={a.t} className="bg-white p-6 transition-colors hover:bg-surface">
              <span className="tabular font-display text-sm font-bold text-accent-text">0{i + 1}</span>
              <h3 className="mt-3 text-base">{a.t}</h3>
              <p className="mt-2 text-sm text-muted-strong">{a.d}</p>
            </li>
          ))}
        </ul>
        <Link href="/solutions" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">See solutions <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

export function ProblemSolution() {
  return (
    <section className="section bg-surface">
      <div className="container">
        <Head title="Running a Tyre Business Shouldn't Be Complicated." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-7">
            <h3 className="text-sm uppercase tracking-wider text-muted-strong">Without a connected system</h3>
            <ul className="mt-5 space-y-3.5">
              {problems.map((p) => (<li key={p} className="flex gap-3"><X size={18} className="mt-0.5 shrink-0 text-accent-text" /><span>{p}</span></li>))}
            </ul>
          </div>
          <div className="rounded-lg bg-navy-900 p-7 text-white">
            <h3 className="text-sm uppercase tracking-wider text-white/60">With TyreConnect</h3>
            <p className="mt-5 font-display text-2xl font-bold leading-snug text-white">Stock, enquiries, quotations, customers, branches and reports in one connected platform.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Website", "Enquiries", "Quotations", "Inventory", "Customers", "Reports"].map((t) => (
                <span key={t} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm text-white/85">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <Head title="One platform. Ten ways it runs your business." text="Each module works on its own and connects to the rest." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map(({ id, icon: Icon, t, d }) => (
            <li key={id} className="group rounded-lg border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-600/40 hover:shadow-raised">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Icon size={22} /></span>
              <h3 className="mt-5 text-base">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-strong">{d}</p>
              <Link href={`/platform#${id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section bg-surface">
      <div className="container">
        <Head title="Up and running in four steps." center />
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-line md:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.t} className="relative">
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display font-bold text-white">{i + 1}</span>
              <h3 className="mt-5 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-strong">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="section overflow-hidden bg-navy-900 text-white">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Head dark title="Everything Your Tyre Business Needs. One Connected Platform." />
          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {benefits.map((b) => (<li key={b} className="flex gap-3 text-white/85"><Check size={18} className="mt-0.5 shrink-0 text-[#6EA0FF]" />{b}</li>))}
          </ul>
        </div>
        <Dashboard className="lg:translate-x-8" />
      </div>
    </section>
  );
}

export function PricingPreview() {
  return (
    <section className="section bg-surface" id="pricing-preview">
      <div className="container">
        <Head title="Simple subscription plans." text="Indicative launch pricing, subject to confirmation. Prices are in South African rand." center />
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className={cn("flex flex-col rounded-lg border p-7", p.hot ? "border-navy-900 bg-navy-900 text-white shadow-raised lg:-my-4" : "border-line bg-white")}>
              {p.hot && <span className="mb-3 w-fit rounded-full bg-accent-500 px-3 py-0.5 text-xs font-bold text-navy-900">Recommended</span>}
              <h3 className={cn("text-xl", p.hot && "text-white")}>{p.name}</h3>
              <p className={cn("mt-1 text-sm", p.hot ? "text-white/70" : "text-muted-strong")}>{p.intro}</p>
              <p className="mt-5"><span className="tabular font-display text-4xl font-extrabold">{p.price}</span><span className={p.hot ? "text-white/60" : "text-muted-strong"}> per month</span></p>
              <p className={cn("text-sm", p.hot ? "text-white/70" : "text-muted-strong")}>Setup fee: {p.setup}</p>
              <ul className="my-6 flex-1 space-y-2.5 text-sm">
                {p.items.map((i) => (<li key={i} className="flex gap-2.5"><Check size={16} className={cn("mt-0.5 shrink-0", p.hot ? "text-[#6EA0FF]" : "text-brand-600")} />{i}</li>))}
              </ul>
              <QuoteButton className="w-full" />
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-muted-strong">Need something tailored to your business? Contact us for a customised quotation. <Link href="/pricing" className="font-semibold text-brand-600 hover:underline">Compare plans in detail</Link></p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-brand-700 py-20 text-white md:py-28">
      <div className="grid-texture absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container relative max-w-3xl text-center">
        <h2 className="text-3xl text-white md:text-5xl">Ready to Connect Your Tyre Business to the Future?</h2>
        <p className="mt-5 text-lg text-white/75">Let TyreConnect SA help you simplify your operations, improve customer engagement and grow your tyre business.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><QuoteButton size="lg" /><DemoButton size="lg" onDark /></div>
      </div>
    </section>
  );
}
