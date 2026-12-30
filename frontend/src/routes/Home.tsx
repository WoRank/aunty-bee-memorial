import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppBar from "../components/layout/AppBar";
import AnnouncementBanner from "../components/ui/AnnouncementBanner";
import Icon from "../components/ui/Icon";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";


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
  const { data: live } = useQuery({
    queryKey: ["live", "config"],
    queryFn: async () => (await api.get<{ enabled: boolean; url: string; title: string }>("/api/live")).data,
    refetchInterval: 30000,
  });

  return (
    <>
      <AppBar title="Aunty Bee Memorial" subtitle="In Loving Memory" />
      <main className="max-w-2xl mx-auto pb-28">
        {live?.enabled && live.url && (
          <Link
            to="/live"
            className="mx-4 mt-3 flex items-center gap-3 glass rounded-2xl p-3 border-red-500/30 animate-fade-up"
          >
            <span className="w-9 h-9 rounded-xl bg-red-500/15 text-red-600 flex items-center justify-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-600">Live now</p>
              <p className="text-sm font-medium text-navy truncate">{live.title}</p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/70">Watch →</span>
          </Link>
        )}

        {live?.enabled && live.url && (
          <Link
            to="/live"
            className="mx-4 mt-3 flex items-center gap-3 glass rounded-2xl p-3 border-red-500/30 animate-fade-up"
          >
            <span className="w-9 h-9 rounded-xl bg-red-500/15 text-red-600 flex items-center justify-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-600">Live now</p>
              <p className="text-sm font-medium text-navy truncate">{live.title}</p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/70">Watch →</span>
          </Link>
        )}

        <AnnouncementBanner />

        {/* Hero — full-bleed with frosted overlay */}
        <section className="relative px-3 pt-3">
          <div className="relative rounded-3xl overflow-hidden h-[520px] shadow-[0_24px_80px_-32px_rgba(20,33,61,0.6)]">
            <img
              src="/portraits/hero.webp"
              alt="Madam Beatrice Bortrabi Borley"
              className="w-full h-full object-cover object-[center_15%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/60 to-transparent" />

            {/* Floating info pill */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="glass-dark rounded-full px-3 py-1.5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.18em] text-cream/90">
                  In Loving Memory
                </span>
              </div>
              <div className="glass-dark rounded-full px-3 py-1.5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-gold-light">
                  Aged 96
                </span>
              </div>
            </div>

            {/* Bottom content */}
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h1 className="font-serif text-[40px] font-semibold text-cream leading-[1.02] text-balance">
                Madam Beatrice<br />Bortrabi Borley
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <span className="w-8 h-px bg-gold/80" />
                <p className="text-cream/85 text-[13px] tracking-wide">
                  A.K.A. Aunty Bee
                </p>
              </div>
              <div className="flex items-center gap-3 mt-4 text-cream/85">
                <span className="font-serif text-lg">1930</span>
                <span className="w-8 h-px bg-gold/60" />
                <span className="font-serif text-lg">2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* Floating glass service card */}
        <section className="px-4 -mt-8 relative z-10">
          <div className="glass rounded-3xl p-5 animate-fade-up">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                Burial & Funeral Service
              </p>
            </div>
            <p className="font-serif text-xl font-semibold text-navy leading-tight">
              Friday, 29 January 2027
            </p>
            <p className="text-sm text-navy/65 mt-1 flex items-center gap-1.5">
              <Icon name="pin" className="w-3.5 h-3.5 text-gold shrink-0" />
              PCG Zimmermann Memorial, Nungua
            </p>

            {/* Countdown */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {[
                { n: days, l: "Days" },
                { n: hours, l: "Hours" },
                { n: mins, l: "Minutes" },
              ].map((b) => (
                <div
                  key={b.l}
                  className="rounded-2xl bg-gradient-to-b from-white to-cream-dark/40 border border-navy/[0.06] py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_-2px_rgba(20,33,61,0.08)]"
                >
                  <p className="font-serif text-3xl font-semibold text-navy leading-none tabular-nums">
                    {b.n}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-navy/55 mt-1.5">
                    {b.l}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="ui-badge-muted">No wake keeping</span>
              <span className="ui-badge-accent">Black & White</span>
            </div>
          </div>
        </section>

        {/* Bento action grid */}
        <section className="px-4 mt-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/50">
              Explore
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-navy/10 via-gold/30 to-transparent" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {actions.map((a, i) => (
              <Link
                key={a.to}
                to={a.to}
                className={`ui-card ui-card-hover p-4 group animate-fade-up stagger-${(i % 6) + 1}`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-navy to-navy-soft flex items-center justify-center text-cream shadow-[0_4px_12px_-4px_rgba(20,33,61,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:from-gold group-hover:to-gold-light group-hover:text-navy transition-all duration-300">
                    <Icon name={a.icon} className="w-[19px] h-[19px]" strokeWidth={1.7} />
                  </div>
                  <Icon
                    name="chevron"
                    className="w-4 h-4 text-navy/20 group-hover:text-gold group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <p className="text-[15px] font-semibold text-navy leading-tight mt-3">
                  {a.label}
                </p>
                <p className="text-[11px] text-navy/55 mt-0.5">{a.sub}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Closing quote */}
        <section className="px-4 mt-12 mb-4 animate-fade-up">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <span className="text-gold text-lg">✦</span>
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          </div>
          <p className="text-center font-serif italic text-navy/70 text-[17px] leading-relaxed text-balance">
            “A life well lived,
            <br />
            a legacy that will forever remain.”
          </p>
        </section>
      </main>
    </>
  );
}
