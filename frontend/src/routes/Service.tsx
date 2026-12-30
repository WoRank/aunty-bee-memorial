import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type Service = {
  id: number; title: string; type: string; start_at: string;
  venue_name: string; address: string | null; dress_code: string | null;
  notes: string | null; is_no_wake_keeping: boolean;
};

function fmt(dt: string) {
  return new Date(dt).toLocaleString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function Service() {
  const { data, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: async () => (await api.get<Service[]>("/api/services")).data,
  });

  return (
    <>
      <AppBar title="Service" subtitle="Burial & Funeral" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-4">
        {isLoading && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        {data?.map((s, i) => (
          <article key={s.id} className={`ui-card p-5 animate-fade-up stagger-${i + 1}`}>
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-navy to-navy-soft text-cream flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(20,33,61,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="font-serif text-xl leading-none">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {s.type.replace("_", " ")}
                </p>
                <h2 className="font-serif text-xl font-semibold text-navy mt-1 leading-tight">
                  {s.title}
                </h2>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-navy/80">
                    <span className="w-7 h-7 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon name="calendar" className="w-3.5 h-3.5 text-gold" />
                    </span>
                    <span className="pt-1">{fmt(s.start_at)}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-navy/80">
                    <span className="w-7 h-7 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon name="pin" className="w-3.5 h-3.5 text-gold" />
                    </span>
                    <div className="pt-1">
                      <p>{s.venue_name}</p>
                      {s.address && <p className="text-xs text-navy/55 mt-0.5">{s.address}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {s.dress_code && <span className="ui-badge-accent">Dress: {s.dress_code}</span>}
                  {s.is_no_wake_keeping && <span className="ui-badge-muted">No wake keeping</span>}
                </div>
                {s.notes && (
                  <p className="text-sm text-navy/65 mt-3 italic border-l-2 border-gold/40 pl-3">
                    {s.notes}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}

        <a
          href={`${import.meta.env.VITE_API_URL ?? "http://localhost:8000"}/api/services/calendar.ics`}
          className="ui-btn-primary w-full mt-2"
        >
          <Icon name="calendar" className="w-4 h-4" />
          Add all services to calendar
        </a>
      </main>
    </>
  );
}
