import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";

function useCountdown(target: string) {
  const [diff, setDiff] = useState(() => new Date(target).getTime() - Date.now());
  useEffect(() => {
    const id = setInterval(() => setDiff(new Date(target).getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const days = Math.max(0, Math.floor(diff / 86400000));
  const hours = Math.max(0, Math.floor((diff % 86400000) / 3600000));
  const mins = Math.max(0, Math.floor((diff % 3600000) / 60000));
  return { days, hours, mins };
}

const actions = [
  { to: "/service", label: "Service", sub: "Schedule & venue", icon: "calendar" as const },
  { to: "/order-of-service", label: "Order of Service", sub: "Full programme", icon: "scroll" as const },
  { to: "/tributes", label: "Tributes", sub: "Words of love", icon: "book" as const },
  { to: "/biography", label: "Life & Times", sub: "Her story", icon: "dove" as const },
  { to: "/location", label: "Location", sub: "Directions", icon: "pin" as const },
  { to: "/gallery", label: "Gallery", sub: "Treasured moments", icon: "image" as const },
];

export default function Home() {
  const { days, hours, mins } = useCountdown("2027-01-29T09:00:00Z");

  return (
    <>
      <AppBar title="Aunty Bee Memorial" subtitle="In Loving Memory" />
      <main className="max-w-2xl mx-auto pb-28 page-bg">
        {/* Hero */}
        <section className="relative">
          <div className="relative h-[480px] overflow-hidden">
            <img
              src="/portraits/hero.webp"
              alt="Madam Beatrice Bortrabi Borley"
              className="w-full h-full object-cover object-[center_20%]"
            />
            {/* Layered gradient for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy/40 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <p className="label-caps text-gold-light mb-2">In Loving Memory</p>
              <h1 className="display text-[34px] leading-[1.05] text-cream">
                Madam Beatrice<br />Bortrabi Borley
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <span className="w-8 h-px bg-gold/70" />
                <p className="text-cream/85 text-sm tracking-wide">A.K.A. Aunty Bee</p>
              </div>
              <div className="flex items-center gap-4 mt-4 text-cream/75 text-xs">
                <span className="font-serif text-base">1930</span>
                <span className="w-10 h-px bg-gold/60" />
                <span className="font-serif text-base">2026</span>
                <span className="ml-2 px-2.5 py-1 rounded-full border border-gold/50 text-gold-light text-[10px] uppercase tracking-wider">
                  Aged 96
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Floating service card */}
        <section className="px-4 -mt-10 relative z-10">
          <div className="card-gold p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="label-caps text-gold">Burial & Funeral Service</p>
                <p className="display text-lg mt-1 text-navy leading-tight">
                  Friday, 29 January 2027
                </p>
                <p className="text-sm text-navy/65 mt-1">
                  PCG Zimmermann Memorial, Nungua
                </p>
              </div>
            </div>

            {/* Countdown blocks */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-navy/5 rounded-xl py-2.5 text-center">
                <p className="font-serif text-2xl text-navy leading-none">{days}</p>
                <p className="label-caps mt-1">Days</p>
              </div>
              <div className="bg-navy/5 rounded-xl py-2.5 text-center">
                <p className="font-serif text-2xl text-navy leading-none">{hours}</p>
                <p className="label-caps mt-1">Hours</p>
              </div>
              <div className="bg-navy/5 rounded-xl py-2.5 text-center">
                <p className="font-serif text-2xl text-navy leading-none">{mins}</p>
                <p className="label-caps mt-1">Minutes</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/5 text-navy/70">
                No wake keeping
              </span>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold/15 text-gold font-medium">
                Black & White
              </span>
            </div>
          </div>
        </section>

        {/* Action grid */}
        <section className="px-4 mt-8">
          <p className="label-caps mb-3 px-1">Explore</p>
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="card p-4 hover:border-gold/40 hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
              >
                <span className="w-11 h-11 rounded-full bg-navy/5 flex items-center justify-center text-navy mb-3">
                  <Icon name={a.icon} className="w-5 h-5" strokeWidth={1.7} />
                </span>
                <p className="font-medium text-[15px] text-navy leading-tight">{a.label}</p>
                <p className="text-xs text-navy/55 mt-0.5">{a.sub}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Quote */}
        <section className="px-4 mt-12">
          <div className="rule-gold w-24 mx-auto mb-6" />
          <p className="text-center font-serif italic text-navy/70 text-lg leading-relaxed">
            “A life well lived,<br />a legacy that will forever remain.”
          </p>
          <div className="rule-gold w-24 mx-auto mt-6" />
        </section>
      </main>
    </>
  );
}
