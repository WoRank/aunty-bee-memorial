import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import { api } from "../lib/api";

type Tribute = {
  id: number;
  author_group: string;
  title: string;
  scripture_ref: string | null;
  scripture_text: string | null;
  body: string;
};

export default function Tributes() {
  const { data, isLoading } = useQuery({
    queryKey: ["tributes"],
    queryFn: async () => (await api.get<Tribute[]>("/api/tributes")).data,
  });

  return (
    <>
      <AppBar title="Tributes" subtitle="With love and gratitude" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-28 space-y-5 page-bg">
        {isLoading && (
          <div className="card p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        {data?.map((t) => (
          <article key={t.id} className="card p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-gold" />
              <p className="label-caps text-gold">{t.author_group.replace("_", " ")}</p>
            </div>

            <h2 className="display text-2xl text-navy leading-tight">{t.title}</h2>

            {t.scripture_ref && (
              <blockquote className="mt-5 pl-4 border-l-2 border-gold">
                <p className="font-serif italic text-navy/80 text-lg leading-relaxed">
                  “{t.scripture_text}”
                </p>
                <cite className="block not-italic text-[10px] text-navy/55 mt-2 tracking-[0.15em] uppercase">
                  — {t.scripture_ref}
                </cite>
              </blockquote>
            )}

            <div className="rule-gold my-5" />

            <p className="whitespace-pre-line text-navy/90 leading-[1.8] text-[15px]">
              {t.body}
            </p>
          </article>
        ))}
      </main>
    </>
  );
}
