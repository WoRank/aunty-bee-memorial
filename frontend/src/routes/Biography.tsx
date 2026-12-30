import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import { api } from "../lib/api";

type Entry = { id: number; year: string; title: string; body: string };

export default function Biography() {
  const { data, isLoading } = useQuery({
    queryKey: ["biography"],
    queryFn: async () => (await api.get<Entry[]>("/api/biography")).data,
  });

  return (
    <>
      <AppBar title="A Life Well Lived" subtitle="1930 – 2026" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32">
        <div className="text-center mb-10 px-4 animate-fade-up">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <span className="text-gold">✦</span>
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          </div>
          <p className="font-serif italic text-navy/75 text-lg leading-relaxed text-balance">
            “A life well lived, a legacy that will forever remain.”
          </p>
        </div>

        {isLoading && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        <ol className="relative pl-12">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/70 via-gold/30 to-transparent" />
          {data?.map((e, i) => (
            <li key={e.id} className={`relative pb-8 last:pb-0 animate-fade-up stagger-${(i % 6) + 1}`}>
              <span className="absolute -left-12 top-2 w-8 h-8 rounded-full bg-white border-2 border-gold flex items-center justify-center shadow-[0_4px_12px_-4px_rgba(184,145,47,0.6)]">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-gold-light to-gold" />
              </span>
              <div className="ui-card p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {e.year}
                </p>
                <h2 className="font-serif text-lg font-semibold text-navy mt-1 leading-tight">
                  {e.title}
                </h2>
                <p className="text-[15px] text-navy/80 mt-2 leading-[1.75]">{e.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
