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
      <main className="max-w-2xl mx-auto px-5 py-6 pb-28 space-y-6">
        {isLoading && <p className="text-navy/60">Loading…</p>}
        {data?.map((t) => (
          <article key={t.id} className="card p-6">
            <p className="label-caps mb-2">{t.author_group.replace("_", " ")}</p>
            <h2 className="display text-2xl">{t.title}</h2>

            {t.scripture_ref && (
              <blockquote className="mt-4 pl-4 border-l-2 border-gold">
                <p className="font-serif italic text-navy/80 text-lg leading-relaxed">
                  “{t.scripture_text}”
                </p>
                <cite className="block not-italic text-xs text-navy/55 mt-2 tracking-wider uppercase">
                  {t.scripture_ref}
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
