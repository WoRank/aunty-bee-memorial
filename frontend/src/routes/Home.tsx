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
  { to: "/service", label: "Service", icon: "calendar" as const },
  { to: "/order-of-service", label: "Order of Service", icon: "scroll" as const },
  { to: "/tributes", label: "Tributes", icon: "book" as const },
  { to: "/biography", label: "Life & Times", icon: "dove" as const },
  { to: "/location", label: "Location", icon: "pin" as const },
  { to: "/gallery", label: "Gallery", icon: "image" as const },
];

export default function Home() {
  const { days, hours, mins } = useCountdown("2027-01-29T09:00:00Z");

  return (
    <>
      <AppBar title="Aunty Bee Memorial" subtitle="In Loving Memory" />
      <main className="max-w-2xl mx-auto pb-28">
        {/* Hero */}
        <section className="relative">
          <div className="relative h-[460px] overflow-hidden">
            <img
              src="/portraits/hero.webp"
              alt="Madam Beatrice Bortrabi Borley"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <p className="label-caps text-gold-light mb-2">In Loving Memory</p>
              <h1 className="display text-3xl md:text-4xl">
                Madam Beatrice<br />Bortrabi Borley
              </h1>
              <p className="text-cream/80 text-sm mt-2 tracking-wide">A.K.A. Aunty Bee</p>
              <div className="flex items-center gap-3 mt-3 text-cream/70 text-xs">
                <span>1930</span>
                <span className="w-6 h-px bg-gold/60" />
                <span>2026</span>
                <span className="ml-2 px-2 py-0.5 rounded-full border border-gold/50 text-gold-light">
                  Aged 96
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Service highlight */}
        <section className="px-5 -mt-8 relative z-10">
          <div className="card-gold p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label-caps">Burial & Funeral Service</p>
                <p className="display text-xl mt-1 text-navy">
                  Friday, 29th January 2027
                </p>
                <p className="text-sm text-navy/70 mt-1">
                  PCG Zimmermann Memorial, Nungua · 9:00
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-serif text-2xl text-gold leading-none">{days}</p>
                <p className="label-caps mt-1">days</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/5 text-navy/70">
                {days}d {hours}h {mins}m
              </span>
              <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/5 text-navy/70">
                No wake keeping
              </span>
              <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold/15 text-gold">
                Black & White
              </span>
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="px-5 mt-6">
          <p className="label-caps mb-3">Explore</p>
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="card p-4 flex items-center gap-3 hover:border-gold/40 hover:shadow-md transition group"
              >
                <span className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center text-navy group-hover:bg-gold/15 group-hover:text-gold transition">
                  <Icon name={a.icon} className="w-5 h-5" />
                </span>
                <span className="font-medium text-sm text-navy">{a.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Closing quote */}
        <section className="px-5 mt-10">
          <div className="rule-gold w-24 mx-auto mb-5" />
          <p className="text-center font-serif italic text-navy/70 text-lg leading-relaxed">
            “A life well lived,<br />a legacy that will forever remain.”
          </p>
          <div className="rule-gold w-24 mx-auto mt-5" />
        </section>
      </main>
    </>
  );
}
