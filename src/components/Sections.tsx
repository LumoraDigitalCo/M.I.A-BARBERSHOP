import heroImg from "../assets/browser-screenshot-414cb5203cefa3c9.jpeg"; import realInteriorImg from "../assets/IMG-6308.jpeg"; import angelAvatar from "../assets/IMG-6310.jpeg"; import escoAvatar from "../assets/IMG-6311.jpeg"; import noelAvatar from "../assets/IMG-6312.jpeg"; import daironAvatar from "../assets/IMG-6313.jpeg"; import milesAvatar from "../assets/IMG-6314.jpeg"; import kidPortfolioImg from "../assets/browser-screenshot-add3952219d18e76.jpeg";
import toolsImg from "../assets/tools.jpg";
import kidsImg from "../assets/kids.jpg";
import storefrontImg from "../assets/storefront.jpg";
import Pole from "./Pole";
import {
  AMENITIES,
  HOURS_TABLE,
  MARQUEE,
  REVIEWS,
  SHOP,
  SERVICES,
  SCHEDULE,
  fmtTime,
  useStatus,
} from "../lib/shop";

function SectionLabel({
  n,
  text,
  tone = "red",
}: {
  n: string;
  text: string;
  tone?: "red" | "gold";
}) {
  const gold = tone === "gold";
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em]">
      <span className={gold ? "text-gold" : "text-pole"}>{n}</span>
      <span className={`h-px w-10 ${gold ? "bg-gold/70" : "bg-pole"}`} aria-hidden />
      <span className={gold ? "text-bone/70" : "text-ink/60"}>{text}</span>
    </div>
  );
}

function StatusTicket() {
  const s = useStatus();
  const dot =
    s.state === "closed" ? "bg-steel" : s.state === "soon" ? "bg-pole" : "bg-ink";

  return (
    <div className="relative w-full max-w-sm border border-ink/25 bg-paper px-5 pb-5 pt-6 shadow-[8px_8px_0_rgba(21,18,14,0.07)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1.5 left-4 right-4 flex justify-between"
      >
        {Array.from({ length: 13 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-bone ring-1 ring-ink/15"
          />
        ))}
      </div>

      <div className="flex items-center gap-2.5">
        <span
          className={`h-2 w-2 rounded-full ${dot} ${s.state !== "closed" ? "live-dot" : ""}`}
          aria-hidden
        />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-pole">
          {s.kicker}
        </span>
      </div>

      <p className="mt-3 font-display text-[clamp(1.45rem,3vw,2rem)] font-bold leading-tight tracking-tight">
        {s.detail}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-ink/30 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">
        <span className="truncate">{s.clock} Miami time</span>
        <span className="shrink-0">Ticket № 15886</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <img
        src={realInteriorImg}
        alt="Inside M.I.A Barbershop in Hialeah: checkerboard tile, chrome barber chairs and mirrors in morning light"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-bone via-bone/92 to-bone/40"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-bone via-transparent to-bone/55"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[26px] sm:w-[34px] lg:w-[44px]"
        aria-hidden
      >
        <Pole />
      </div>

      <div className="relative z-10 flex min-h-[92vh] flex-col justify-center px-5 pb-16 pt-16 pr-12 sm:px-8 sm:pr-16 lg:px-14 lg:pb-24 lg:pr-24 lg:pt-24">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-ink/70 sm:text-[11px]">
          <span className="h-px w-8 bg-pole sm:w-12" aria-hidden />
          Hialeah · Florida
          <span className="hidden text-ink/60 sm:inline">/</span>
          <span className="hidden sm:inline">{SHOP.complex}</span>
        </div>

        <h1 className="mt-7 lg:-mr-14">
          <span className="sr-only">M.I.A Barbershop</span>
          <span
            aria-hidden
            className="block font-display font-black leading-[0.76] tracking-[-0.045em] text-[clamp(4.5rem,19vw,16rem)]"
          >
            M.I.A<span className="text-pole">.</span>
          </span>
          <span
            aria-hidden
            className="mt-4 flex w-full justify-between font-bold uppercase leading-none text-[clamp(1.25rem,5.4vw,4.2rem)] tracking-[0.04em]"
          >
            {"BARBERSHOP".split("").map((c, i) => (
              <span key={`${c}-${i}`}>{c}</span>
            ))}
          </span>
        </h1>

        <div className="mt-11 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <StatusTicket />

          <div className="flex flex-col gap-5 lg:items-end lg:text-right">
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {AMENITIES.map((a) => (
                <li
                  key={a}
                  className="border border-ink/30 bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/75 backdrop-blur-[2px]"
                >
                  {a}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={SHOP.booksy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-ink px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-pole sm:text-[12px]"
              >
                Book on Booksy <span aria-hidden>↗</span>
              </a>
              <a
                href={SHOP.phoneHref}
                className="inline-flex items-center gap-3 border border-ink/40 bg-paper/70 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:text-[12px]"
              >
                {SHOP.phone}
              </a>
            </div>

            <p className="max-w-[22rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ink/70 lg:text-right">
              Walk in, or book ahead — {SHOP.street}, {SHOP.city}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Blade() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden border-y border-ink/20 bg-pole py-3.5">
      <div className="blade-track">
        {items.map((m, i) => (
          <span
            key={`${m}-${i}`}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-paper sm:text-[12px]"
          >
            {m}
            <span className="text-ink/70" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Menu() {
  return (
    <section id="menu" className="bg-ink text-bone">
      <div className="px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-16">
          <div data-reveal>
            <SectionLabel n="01" text="The cut list" tone="gold" />
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,4.2rem)] font-black leading-[0.92] tracking-[-0.03em] text-gold">
              What we do
              <br />
              in the chair
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/70">
              Fades, tapers, kids' cuts and hot-towel shaves. Clean tools, no
              attitude — pull up a chair.  
            </p>
            <img
              src={toolsImg}
              alt="Clippers, shears, comb and straight razor laid out on a marble counter"
              className="mt-8 aspect-[4/3] w-full object-cover contrast-[1.05] saturate-[0.9]"
              loading="lazy"
            />
          </div>

          <ul className="border-t border-bone/15 lg:pt-0">
            {SERVICES.map((s, i) => (
              <li
                key={s.n}
                data-reveal
                style={{ transitionDelay: `${i * 55}ms` }}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-bone/15 py-4 sm:gap-x-5 sm:py-5"
              >
                <span className="w-7 shrink-0 font-mono text-[11px] text-gold">
                  {s.n}
                </span>
                <span className="font-semibold uppercase tracking-[0.12em] text-[0.95rem] sm:text-xl">
                  {s.name}
                </span>
                <span
                  aria-hidden
                  className="hidden h-0 flex-1 translate-y-[3px] border-b border-dotted border-bone/35 sm:block"
                />
                <span className="basis-full pl-10 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/70 sm:basis-auto sm:shrink-0 sm:pl-0 sm:text-[11px]">
                  {s.note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 border-t border-bone/15 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          Ask at the counter for current pricing · Walk-ins welcome         </p>         <div className="mt-14 grid gap-5 sm:grid-cols-2" aria-label="Recent haircut photos"><img src={heroImg} alt="Taper fade under hexagon ceiling lights" className="aspect-[455/762] w-full object-cover object-bottom" loading="lazy" /><img src={kidPortfolioImg} alt="Child haircut with a hard part and slicked top" className="aspect-[576/684] w-full object-cover object-bottom" loading="lazy" /></div><div className="mt-14 border-t border-bone/15 pt-8" data-reveal>           <h2 className="font-display text-3xl font-black text-gold">Meet the barbers</h2>           <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">   {[     { name: "Angel", avatar: angelAvatar, instagram: "https://www.instagram.com/angelbarrber", booksy: "https://booksy.com/en-us/569965_angel-barber-mia-barbershop_barber-shop_15886_hialeah" },     { name: "Esco", avatar: escoAvatar, instagram: "https://www.instagram.com/_escobarber", booksy: "https://booksy.com/en-us/771395_esco-barber_barber-shop_15886_hialeah" },     { name: "Noel Lazo", avatar: noelAvatar, instagram: "https://www.instagram.com/noeldavidlazo21", booksy: "https://booksy.com/en-us/1825809_noel-d_barber-shop_15886_hialeah" },     { name: "Dairon", avatar: daironAvatar, instagram: "https://www.instagram.com/daironbarber_94", booksy: "https://booksy.com/en-us/978374_daironbarber94_barber-shop_15886_hialeah" },     { name: "Miles", avatar: milesAvatar, instagram: "https://www.instagram.com/milehundreds", booksy: "https://booksy.com/en-us/482622_mileslambocutz_barber-shop_15886_hialeah" },   ].map(({ name, avatar, instagram, booksy }) => (     <li key={name} className="border border-bone/20">       <a href={booksy} target="_blank" rel="noopener noreferrer" className="block px-4 py-4 text-center font-mono text-sm uppercase tracking-wider hover:bg-pole">         <img src={avatar} alt={`${name} barber`} className="mx-auto mb-3 h-20 w-20 rounded-full object-cover" loading="lazy" />         <span className="block">{name} ↗</span>       </a>       <a href={instagram} target="_blank" rel="noopener noreferrer" className="block px-4 pb-4 text-center font-mono text-[11px] uppercase tracking-wider text-gold hover:underline">Instagram ↗</a>     </li>   ))} </ul>         </div></div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="border-b border-ink/15 bg-paper">
      <div className="px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal>
            <SectionLabel n="02" text="Word on the chair" />
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,4.2rem)] font-black leading-[0.92] tracking-[-0.03em]">
              Two of the
              <br />
              regulars<span className="text-pole">.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">
              Alex and the crew keep the chairs moving at the Country Club
              Shopping Center. A few words from neighbors who walked out
              looking fresh:
            </p>
          </div>
          <a
            href={SHOP.booksy}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 underline decoration-pole decoration-2 underline-offset-4 transition-colors hover:text-pole"
          >
            More reviews on Booksy ↗
          </a>
        </div>

        <div className="mt-14 space-y-16">
          {REVIEWS.map((r, i) => (
            <figure
              key={r.name}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className={
                i === 0 ? "lg:ml-[6%] lg:mr-[28%]" : "lg:ml-[28%] lg:mr-[4%]"
              }
            >
              <span
                aria-hidden
                className="block font-display text-[4.5rem] leading-[0.85] text-gold"
              >
                “
              </span>
              <blockquote className="mt-2 font-display text-[clamp(1.45rem,3vw,2.6rem)] font-medium italic leading-[1.22] tracking-[-0.01em] text-ink">
                {r.text}
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/20 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">
                <span className="font-semibold tracking-[0.14em] text-ink">
                  {r.name}
                </span>
                <span className="h-1 w-1 rounded-full bg-pole" aria-hidden />
                <span>{r.meta}</span>
                <span className="h-1 w-1 rounded-full bg-ink/30" aria-hidden />
                <span>{r.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  const s = useStatus();

  return (
    <section id="visit" className="border-b border-ink/15 bg-bone">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-full">
          <img
            src={storefrontImg}
            alt="The barbershop storefront at dusk in the Country Club Shopping Center, Hialeah"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-paper/75">
              Located in
            </p>
            <p className="mt-2 max-w-md font-display text-2xl font-bold leading-tight text-paper sm:text-3xl">
              {SHOP.complex}
            </p>
          </div>
        </div>

        <div className="px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <div data-reveal>
            <SectionLabel n="03" text="Visit the shop" />
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4rem)] font-black leading-[0.92] tracking-[-0.03em]">
              7662 NW
              <br />
              186th St<span className="text-pole">.</span>
            </h2>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.18em] text-ink/60">
              {SHOP.city}
            </p>
          </div>

          <dl
            data-reveal
            className="mt-9 border-t border-ink/25 font-mono text-[12px]"
          >
            {HOURS_TABLE.map(({ idx, label }) => {
              const row = SCHEDULE[idx];
              const today = idx === s.day;
              return (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-3 border-b border-ink/15 px-3 py-2.5 ${
                    today ? "bg-ink text-paper" : "text-ink"
                  }`}
                >
                  <dt className="flex items-center gap-2.5 uppercase tracking-[0.16em]">
                    {today && (
                      <span
                        className="live-dot h-1.5 w-1.5 rounded-full bg-pole"
                        aria-hidden
                      />
                    )}
                    {label}
                    {today && (
                      <span className="text-[9px] tracking-[0.2em] text-gold">
                        Today
                      </span>
                    )}
                  </dt>
                  <dd className="shrink-0 tabular-nums tracking-[0.08em]">
                    {row ? `${fmtTime(row[0])} – ${fmtTime(row[1])}` : "Closed"}
                  </dd>
                </div>
              );
            })}
          </dl>

          <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink/60">
            Hours may vary on holidays — call to confirm.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {[...AMENITIES, "Parking in front"].map((a) => (
              <li
                key={a}
                className="border border-ink/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70"
              >
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={SHOP.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-ink px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-pole"
            >
              Get directions <span aria-hidden>↗</span>
            </a>
            <a
              href={SHOP.phoneHref}
              className="inline-flex items-center gap-3 border border-ink/40 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {SHOP.phone}
            </a>
            <a
              href={SHOP.booksy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-pole px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-pole transition-colors hover:bg-pole hover:text-paper"
            >
              Booksy <span aria-hidden>↗</span>
            </a>
          </div>

          <div data-reveal className="mt-10 flex items-start gap-5 border-t border-ink/20 pt-8">
            <img
              src={kidsImg}
              alt="A young client in the barber chair, cape on, getting a cut"
              className="h-28 w-28 shrink-0 object-cover sm:h-32 sm:w-32"
              loading="lazy"
            />
            <p className="font-display text-lg italic leading-snug text-ink/80 sm:text-xl">
              Bringing the little ones? Kids' cuts are half the wait and all of
              the fuss — we keep the cape on and the jokes coming.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="px-5 pb-28 pt-20 sm:px-8 lg:px-14 lg:pb-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 border-b border-bone/15 pb-8">
          <span className="font-display text-[clamp(3rem,10vw,7.5rem)] font-black leading-none tracking-[-0.045em]">
            M.I.A<span className="text-pole">.</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">
            Barbershop · Hialeah
          </span>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
              Find us
            </p>
            <address className="mt-4 font-mono text-[13px] not-italic leading-relaxed text-bone/80">
              {SHOP.street}
              <br />
              {SHOP.city}
              <br />
              <span className="text-bone/65">{SHOP.complex}</span>
            </address>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
              Hours
            </p>
            <p className="mt-4 font-mono text-[13px] leading-relaxed text-bone/80">
              Mon – Fri · 10 AM – 7 PM
              <br />
              Sat · 9 AM – 6 PM
              <br />
              <span className="text-bone/65">Sun · Closed</span>
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
              Links
            </p>
            <ul className="mt-4 flex flex-col gap-2.5 font-mono text-[13px]">
              <li>
                <a
                  href={SHOP.phoneHref}
                  className="text-bone/80 underline-offset-4 transition-colors hover:text-pole hover:underline"
                >
                  {SHOP.phone}
                </a>
              </li>
              <li>
                <a
                  href={SHOP.booksy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone/80 underline-offset-4 transition-colors hover:text-pole hover:underline"
                >
                  Book on Booksy ↗
                </a>
              </li>
              <li>
                <a
                  href={SHOP.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone/80 underline-offset-4 transition-colors hover:text-pole hover:underline"
                >
                  Get directions ↗
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  className="text-bone/65 underline-offset-4 transition-colors hover:text-bone hover:underline"
                >
                  Back to top ↑
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-bone/15 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/60">
          <span>© 2026 M.I.A Barbershop · Hialeah, Florida</span>
          <span>Reviews shown as posted on Google</span>
        </div>
      </div>
    </footer>
  );
}
