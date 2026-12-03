import { useEffect, useState } from "react";

export const SHOP = {
  name: "M.I.A BARBERSHOP",
  phone: "(305) 907-8941",
  phoneHref: "tel:+13059078941",
  street: "7662 NW 186th St",
  city: "Hialeah, FL 33015",
  complex: "Country Club Shopping Center",
  booksy:
    "https://booksy.com/en-us/897500_m-i-a-barbershop_barber-shop_15886_hialeah#ba_s=seo",
  maps:
    "https://www.google.com/maps/search/?api=1&query=7662%20NW%20186th%20St%2C%20Hialeah%2C%20FL%2033015",
} as const;

/** Index 0 = Sunday. Minutes from midnight. null = closed. */
export const SCHEDULE: (readonly [number, number] | null)[] = [
  null, // Sun
  [600, 1140], // Mon 10:00 – 19:00
  [600, 1140], // Tue
  [600, 1140], // Wed
  [600, 1140], // Thu
  [600, 1140], // Fri
  [540, 1080], // Sat 9:00 – 18:00
];

export const DAY_ABBR = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/** Display order: Monday → Sunday, each carrying its SCHEDULE index. */
export const HOURS_TABLE: { idx: number; label: string }[] = [
  { idx: 1, label: "Monday" },
  { idx: 2, label: "Tuesday" },
  { idx: 3, label: "Wednesday" },
  { idx: 4, label: "Thursday" },
  { idx: 5, label: "Friday" },
  { idx: 6, label: "Saturday" },
  { idx: 0, label: "Sunday" },
];

export function fmtTime(mins: number): string {
  const h24 = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const ap = h24 < 12 ? "AM" : "PM";
  return m === 0 ? `${h} ${ap}` : `${h}:${String(m).padStart(2, "0")} ${ap}`;
}

export type ShopStatus = {
  state: "open" | "soon" | "closed";
  kicker: string;
  detail: string;
  clock: string;
  day: number;
};

function partsInNewYork() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = get("weekday").toUpperCase().slice(0, 3);
  const day = Math.max(0, DAY_ABBR.indexOf(wd));
  const hour = parseInt(get("hour"), 10) || 0;
  const minute = parseInt(get("minute"), 10) || 0;
  return { day, minutes: (hour % 24) * 60 + minute };
}

export function getStatus(): ShopStatus {
  const { day, minutes } = partsInNewYork();
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());

  const today = SCHEDULE[day];

  if (today && minutes >= today[0] && minutes < today[1]) {
    const left = today[1] - minutes;
    if (left <= 60) {
      return {
        state: "soon",
        kicker: "Closes soon",
        detail: `${fmtTime(today[1])} · ${left} min left`,
        clock,
        day,
      };
    }
    const h = Math.floor(left / 60);
    const m = left % 60;
    return {
      state: "open",
      kicker: "Open now",
      detail: `Closes ${fmtTime(today[1])} · ${h}h ${String(m).padStart(2, "0")}m`,
      clock,
      day,
    };
  }

  if (today && minutes < today[0]) {
    return {
      state: "closed",
      kicker: "Closed",
      detail: `Opens ${fmtTime(today[0])} · today`,
      clock,
      day,
    };
  }

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const s = SCHEDULE[d];
    if (s) {
      return {
        state: "closed",
        kicker: "Closed",
        detail: `Opens ${fmtTime(s[0])} · ${DAY_ABBR[d]}`,
        clock,
        day,
      };
    }
  }

  return { state: "closed", kicker: "Closed", detail: "Call the shop", clock, day };
}

export function useStatus(): ShopStatus {
  const [status, setStatus] = useState<ShopStatus>(() => getStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getStatus()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

export const SERVICES = [
  { n: "01", name: "Skin Fade", note: "Low · Mid · High" },
  { n: "02", name: "Taper Cut", note: "Neckline cleaned" },
  { n: "03", name: "Classic Cut", note: "Scissor & clipper" },
  { n: "04", name: "Kids' Cut", note: "Good for kids" },
  { n: "05", name: "Line-Up", note: "Edges & hairline" },
  { n: "06", name: "Beard Trim", note: "Shape & line" },
  { n: "07", name: "Cut + Beard", note: "The full chair" },
  { n: "08", name: "Hot-Towel Shave", note: "Straight razor" },
];

export const REVIEWS = [
  {
    name: "Nicholas Garcia",
    meta: "3 reviews · 1 photo",
    when: "A month ago",
    text: "Phenomenal experience! Has the best and most knowledgeable barbers in dade. Always clean equipment and great vibes. Definitely the spot to get your cut.",
  },
  {
    name: "Carlos Rotger",
    meta: "7 reviews",
    when: "2 months ago",
    text: "Great barbershop! Alex is a great owner and makes sure everyone leaves looking fresh. Highly recommend!",
  },
{ name: "Carlos", meta: "★★★★★", when: "Google", text: "Best barbershop around! Alex and the team always provide great service and clean cuts" }, { name: "Uriak", meta: "★★★★★", when: "Google", text: "I always have an amazing experience at this barbershop. The staff is welcoming, the place is clean, and my barber Alexito pays great attention to detail. The fade always comes out sharp, and he makes sure everything is perfect. Every barber in the shop cuts clean and crisp. Prices are fair and the vibe is great. Highly recommend this spot." }, { name: "Ryan", meta: "★★★★★", when: "Google", text: "Amazing atmosphere ask for miles or Alex the best barbers in the dade and broward county" }, { name: "Hansel", meta: "★★★★★", when: "Google", text: "excellent service, manuel very attentive barber." }, { name: "Raymond", meta: "★★★★★", when: "Google", text: "Just left got one of the best fades I've had in a while." }, { name: "Nicholas", meta: "★★★★★", when: "Google", text: "Miles has been cutting my hair for 10 years and always gets it right. Alex, the owner, has done a great job putting together a crew of talented barbers with a welcoming atmosphere. Walk in, and no matter who you get, you're walking out looking sharp." }, ];

export const AMENITIES = ["Accepts walk-ins", "Good for kids", "Restroom"];

export const MARQUEE = [
  "Walk-ins welcome",
  "Aceptamos sin cita",
  "Good for kids",
  "Bienvenidos los niños",
  "Restroom",
  "Country Club Shopping Center",
  "Hialeah · Florida",
  "(305) 907-8941",
];
