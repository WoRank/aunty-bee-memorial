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
      <main className="max-w-2xl mx-auto px-4 py-6 pb-28 page-bg">
        <div className="text-center mb-8 px-4">
          <div className="rule-gold w-20 mx-auto mb-4" />
          <p className="font-serif italic text-navy/70 text-lg leading-relaxed">
            “A life well lived, a legacy that will forever remain.”
          </p>
          <div className="rule-gold w-20 mx-auto mt-4" />
        </div>

        {isLoading && (
          <div className="card p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        <ol className="relative pl-10">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/70 via-gold/30 to-transparent" />
          {data?.map((e, i) => (
            <li key={e.id} className="relative pb-8 last:pb-0">
              <span className="absolute -left-10 top-1 w-6 h-6 rounded-full bg-cream border-2 border-gold flex items-center justify-center shadow-sm">
                <span className="w-2 h-2 rounded-full bg-gold" />
              </span>
              <div className="card p-4">
                <p className="label-caps text-gold">{e.year}</p>
                <h2 className="display text-lg text-navy mt-1">{e.title}</h2>
                <p className="text-[15px] text-navy/80 mt-2 leading-[1.75]">{e.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
