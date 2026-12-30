import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type Announcement = { id: number; title: string; body: string; created_at: string };

export default function Announcements() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["announcements", "public"],
    queryFn: async () => (await api.get<Announcement[]>("/api/announcements")).data,
  });

  return (
    <>
      <AppBar title="Announcements" subtitle="Updates from the family" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-4">
        {isLoading && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}
        {data.length === 0 && !isLoading && (
          <div className="glass rounded-3xl p-10 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-navy/5 flex items-center justify-center text-navy/40">
              <Icon name="share" className="w-6 h-6" />
            </div>
            <p className="text-sm text-navy/60 mt-3">No announcements yet.</p>
          </div>
        )}
        {data.map((a, i) => (
          <article key={a.id} className={`ui-card p-5 animate-fade-up stagger-${(i % 6) + 1}`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {new Date(a.created_at).toLocaleDateString("en-GB", {
                day: "2-digit", month: "long", year: "numeric",
              })}
            </p>
            <h2 className="font-serif text-xl font-semibold text-navy mt-1.5 leading-tight">
              {a.title}
            </h2>
            <p className="text-[15px] text-navy/80 mt-2 leading-relaxed whitespace-pre-line">
              {a.body}
            </p>
          </article>
        ))}
      </main>
    </>
  );
}
