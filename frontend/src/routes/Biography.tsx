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
      <main className="max-w-2xl mx-auto px-5 py-6 pb-28">
        <p className="font-serif italic text-navy/70 text-center mb-8 text-lg">
          “A life well lived, a legacy that will forever remain.”
        </p>

        {isLoading && <p className="text-navy/60">Loading…</p>}

        <ol className="relative">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
          {data?.map((e) => (
            <li key={e.id} className="relative pl-10 pb-8 last:pb-0">
              <span className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-cream border-2 border-gold flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-gold" />
              </span>
              <p className="label-caps text-gold">{e.year}</p>
              <h2 className="display text-lg mt-0.5">{e.title}</h2>
              <p className="text-[15px] text-navy/80 mt-1.5 leading-[1.75]">{e.body}</p>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
