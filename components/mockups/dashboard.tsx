import { BarChart3, Boxes, FileText, Inbox, LayoutDashboard, Users } from "lucide-react";

const kpis = [["Total enquiries", "128", "+12%"], ["Pending quotations", "17", "5 due today"], ["Stock items", "642", "3 low"], ["Quoted this month", "R184,300", "+8%"]];
const stock = [["205/55R16", "Low: 4"], ["195/65R15", "26"], ["265/65R17", "18"], ["225/45R17", "Low: 3"]];
const activity = [["New enquiry", "Fitment for 205/55R16", "2 min"], ["Quote sent", "QT-1042 · R6,480", "1 h"], ["Booking", "Wheel alignment, Thu", "3 h"]];

export function Dashboard({ className = "" }: { className?: string }) {
  const nav = [LayoutDashboard, Inbox, FileText, Boxes, Users, BarChart3];
  return (
    <div className={`overflow-hidden rounded-lg border border-white/10 bg-white text-ink shadow-raised ${className}`} role="img" aria-label="Illustrative preview of the TyreConnect dashboard">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-3 rounded border border-line bg-white px-3 py-0.5 text-[11px] text-muted-strong">app.tyreconnect.co.za/dashboard</span>
      </div>
      <div className="grid grid-cols-[52px_1fr]">
        <div className="flex flex-col items-center gap-4 border-r border-line bg-surface py-4">
          {nav.map((I, i) => <I key={i} size={17} className={i === 0 ? "text-brand-600" : "text-slate-400"} />)}
        </div>
        <div className="min-w-0 p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm">Business overview</h3>
            <span className="rounded border border-line bg-surface px-2 py-0.5 text-[10px] text-muted-strong">Illustrative preview</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {kpis.map(([l, v, s]) => (
              <div key={l} className="rounded-lg border border-line p-3">
                <p className="text-[11px] text-muted-strong">{l}</p>
                <p className="tabular font-display text-lg font-bold text-navy-900">{v}</p>
                <p className="text-[10px] text-brand-600">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-2.5 grid gap-2.5 md:grid-cols-[1.5fr_1fr]">
            <div className="rounded-lg border border-line p-3">
              <p className="mb-2 text-xs font-semibold text-navy-900">Sales performance</p>
              <svg viewBox="0 0 300 100" className="w-full" aria-hidden="true">
                <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2563EB" stopOpacity=".25" /><stop offset="1" stopColor="#2563EB" stopOpacity="0" /></linearGradient></defs>
                <path d="M0 80 L40 66 L80 72 L120 46 L160 54 L200 30 L240 38 L300 12 V100 H0Z" fill="url(#g)" />
                <path d="M0 80 L40 66 L80 72 L120 46 L160 54 L200 30 L240 38 L300 12" fill="none" stroke="#2563EB" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="rounded-lg border border-line p-3">
              <p className="mb-1 text-xs font-semibold text-navy-900">Inventory summary</p>
              {stock.map(([s, q]) => (
                <div key={s} className="flex justify-between border-t border-line py-1.5 text-xs first:border-0">
                  <span className="tabular">{s}</span><span className={q.startsWith("Low") ? "font-semibold text-accent-text" : "text-muted-strong"}>{q}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2.5 rounded-lg border border-line p-3">
            <p className="mb-1 text-xs font-semibold text-navy-900">Recent customer activity</p>
            {activity.map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between border-t border-line py-1.5 text-xs first:border-0">
                <span><b className="font-semibold text-navy-900">{a}</b> <span className="text-muted-strong">{b}</span></span><span className="text-muted">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
