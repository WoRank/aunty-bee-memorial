import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type Service = {
  id: number;
  title: string;
  type: string;
  start_at: string;
  venue_name: string;
  address: string | null;
  dress_code: string | null;
  notes: string | null;
  is_no_wake_keeping: boolean;
};

function fmt(dt: string) {
  return new Date(dt).toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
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
      <main className="max-w-2xl mx-auto px-4 py-6 pb-28 space-y-4 page-bg">
        {isLoading && (
          <div className="card p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        {data?.map((s, i) => (
          <article key={s.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-full bg-navy text-cream flex items-center justify-center">
                <span className="font-serif text-lg">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="label-caps text-gold">{s.type.replace("_", " ")}</p>
                <h2 className="display text-xl mt-1 text-navy">{s.title}</h2>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-start gap-2.5 text-navy/80">
                    <Icon name="calendar" className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                    <span>{fmt(s.start_at)}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-navy/80">
                    <Icon name="pin" className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                    <div>
                      <p>{s.venue_name}</p>
                      {s.address && <p className="text-xs text-navy/55 mt-0.5">{s.address}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {s.dress_code && (
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold/15 text-gold font-medium">
                      Dress: {s.dress_code}
                    </span>
                  )}
                  {s.is_no_wake_keeping && (
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/5 text-navy/70">
                      No wake keeping
                    </span>
                  )}
                </div>
                {s.notes && (
                  <p className="text-sm text-navy/60 mt-3 italic border-l-2 border-gold/40 pl-3">
                    {s.notes}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}

        <a
          href={`${import.meta.env.VITE_API_URL ?? "http://localhost:8000"}/api/services/calendar.ics`}
          className="btn-primary w-full mt-2"
        >
          <Icon name="calendar" className="w-4 h-4" />
          Add all services to calendar
        </a>
      </main>
    </>
  );
}
