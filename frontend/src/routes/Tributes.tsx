import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import { api } from "../lib/api";

type Tribute = {
  id: number; author_group: string; title: string;
  scripture_ref: string | null; scripture_text: string | null; body: string;
};

export default function Tributes() {
  const { data, isLoading } = useQuery({
    queryKey: ["tributes"],
    queryFn: async () => (await api.get<Tribute[]>("/api/tributes")).data,
  });

  return (
    <>
      <AppBar title="Tributes" subtitle="With love and gratitude" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-5">
        {isLoading && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        {data?.map((t, i) => (
          <article key={t.id} className={`ui-card p-6 animate-fade-up stagger-${i + 1}`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                {t.author_group.replace("_", " ")}
              </p>
            </div>

            <h2 className="font-serif text-2xl font-semibold text-navy leading-tight text-balance">
              {t.title}
            </h2>

            {t.scripture_ref && (
              <blockquote className="mt-5 rounded-2xl bg-gradient-to-br from-cream/80 to-white border border-gold/15 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                <p className="font-serif italic text-navy/85 text-lg leading-relaxed">
                  “{t.scripture_text}”
                </p>
                <cite className="block not-italic text-[10px] text-navy/55 mt-2 tracking-[0.15em] uppercase">
                  — {t.scripture_ref}
                </cite>
              </blockquote>
            )}

            <div className="ui-separator my-5" />

            <p className="whitespace-pre-line text-navy/85 leading-[1.8] text-[15px]">
              {t.body}
            </p>
          </article>
        ))}
      </main>
    </>
  );
}
