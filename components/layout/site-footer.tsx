import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { legal, nav, platformLinks, site } from "@/lib/site";

const tbc = (v: string) => v || "To be confirmed";

export function SiteFooter() {
  const col = "text-sm text-white/70 transition-colors hover:text-white";
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            A digital platform that helps South African tyre businesses manage enquiries, stock, customers and quotations in one place.
          </p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold text-white">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((l) => (<li key={l.href}><Link href={l.href} className={col}>{l.label}</Link></li>))}
          </ul>
        </nav>
        <nav aria-label="Platform">
          <h2 className="font-display text-sm font-semibold text-white">Platform</h2>
          <ul className="mt-4 space-y-2.5">
            {platformLinks.map((l) => (<li key={l.href}><Link href={l.href} className={col}>{l.label}</Link></li>))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>Email: {tbc(site.contact.email)}</li>
            <li>Phone: {tbc(site.contact.phone)}</li>
            <li>{site.contact.address || "South Africa"}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} TyreConnect SA. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (<li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
