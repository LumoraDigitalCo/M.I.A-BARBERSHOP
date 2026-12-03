import { SHOP, useStatus } from "../lib/shop";

const NAV = [
  { href: "#menu", label: "Cut list" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

function dotClass(state: string) {
  if (state === "closed") return "bg-steel";
  if (state === "soon") return "bg-pole";
  return "bg-ink";
}

export function Rail() {
  const s = useStatus();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between overflow-y-auto border-r border-dashed border-ink/35 bg-paper px-6 py-7 lg:flex">
      <div>
        <a href="#top" className="block" aria-label="M.I.A Barbershop — top of page">
          <span className="flex h-16 w-16 items-center justify-center bg-ink font-display text-[1.4rem] font-black leading-none tracking-tight text-gold">
            MIA
          </span>
          <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.26em] text-ink/60">
            Barbershop
          </span>
        </a>

        <nav className="mt-8 flex flex-col gap-3.5" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink/70 transition-colors hover:text-pole"
            >
              <span className="h-px w-5 bg-ink/30 transition-all duration-300 group-hover:w-9 group-hover:bg-pole" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 border border-ink/20 bg-bone p-4">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${dotClass(s.state)} ${
                s.state !== "closed" ? "live-dot" : ""
              }`}
              aria-hidden
            />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-pole">
              {s.kicker}
            </span>
          </div>
          <p className="mt-2 font-mono text-[12px] leading-snug text-ink">{s.detail}</p>
          <p className="mt-2 border-t border-dashed border-ink/25 pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65">
            {s.clock} · Miami
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3.5">
        <a
          href={SHOP.phoneHref}
          className="font-mono text-[13px] tracking-[0.04em] text-ink underline decoration-pole decoration-2 underline-offset-4 transition-colors hover:text-pole"
        >
          {SHOP.phone}
        </a>
        <address className="font-mono text-[11px] not-italic leading-relaxed text-ink/60">
          {SHOP.street}
          <br />
          {SHOP.city}
        </address>
        <a
          href={SHOP.booksy}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 bg-ink px-4 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-pole"
        >
          Book ↗
        </a>
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink/60">
          Ticket № 15886
        </p>
      </div>
    </aside>
  );
}

export function MobileBar() {
  const s = useStatus();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/25 bg-paper/95 backdrop-blur-sm lg:hidden">
      <div className="flex items-stretch">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass(s.state)} ${
                s.state !== "closed" ? "live-dot" : ""
              }`}
              aria-hidden
            />
            <span className="truncate font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-pole">
              {s.kicker}
            </span>
          </div>
          <span className="truncate font-mono text-[11px] text-ink/75">{s.detail}</span>
        </div>
        <a
          href={SHOP.phoneHref}
          className="flex items-center border-l border-ink/20 px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-bone"
        >
          Call
        </a>
        <a
          href={SHOP.booksy}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-ink px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-pole"
        >
          Book ↗
        </a>
      </div>
    </div>
  );
}
