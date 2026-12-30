import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type Condolence = { id: number; name: string; message: string; created_at: string };

export default function Condolences() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [sent, setSent] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["condolences"],
    queryFn: async () => (await api.get<Condolence[]>("/api/condolences")).data,
  });

  const submit = useMutation({
    mutationFn: async () => (await api.post("/api/condolences", { name, message, honeypot })).data,
    onSuccess: () => {
      setSent(true);
      setName(""); setMessage(""); setHoneypot("");
      qc.invalidateQueries({ queryKey: ["condolences"] });
    },
  });

  return (
    <>
      <AppBar title="Condolences" subtitle="Words of comfort" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-5">

        <div className="glass rounded-3xl p-6 text-center animate-fade-up">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] mb-3">
            <Icon name="heart" className="w-5 h-5" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Leave a message
          </p>
          <h2 className="font-serif text-xl font-semibold text-navy mt-1 leading-tight text-balance">
            Share a memory or word of comfort
          </h2>
        </div>

        {sent ? (
          <div className="glass rounded-3xl p-8 text-center animate-fade-up">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
              <Icon name="dove" className="w-7 h-7" />
            </div>
            <p className="font-serif text-xl font-semibold mt-4 text-navy">Thank you</p>
            <p className="text-sm text-navy/65 mt-1.5">
              Your message will appear once the family approves it.
            </p>
            <button onClick={() => setSent(false)} className="ui-btn-outline mt-5">
              Write another
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); submit.mutate(); }} className="ui-card p-5 space-y-4 animate-fade-up">
            <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            <div className="space-y-2">
              <label className="ui-label block">Your name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="ui-input" required />
            </div>
            <div className="space-y-2">
              <label className="ui-label block">Your message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="ui-input" required />
            </div>
            {submit.error && (
              <p className="text-destructive text-sm bg-destructive/5 border border-destructive/20 rounded-2xl py-2.5 px-3">
                Could not send. Please try again.
              </p>
            )}
            <button className="ui-btn-primary w-full" disabled={submit.isPending}>
              <Icon name="heart" className="w-4 h-4" />
              {submit.isPending ? "Sending…" : "Send condolence"}
            </button>
          </form>
        )}

        <section>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/50">Messages</span>
            <span className="flex-1 h-px bg-gradient-to-r from-navy/10 via-gold/30 to-transparent" />
          </div>

          {isLoading && (
            <div className="glass rounded-3xl p-8 text-center">
              <p className="text-navy/60 text-sm">Loading…</p>
            </div>
          )}

          {data && data.length === 0 && (
            <div className="glass rounded-3xl p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-navy/5 flex items-center justify-center text-navy/40">
                <Icon name="heart" className="w-6 h-6" />
              </div>
              <p className="text-sm text-navy/60 mt-3">No messages yet. Be the first to share.</p>
            </div>
          )}

          <ul className="space-y-3">
            {data?.map((c, i) => (
              <li key={c.id} className={`ui-card p-5 animate-fade-up stagger-${(i % 6) + 1}`}>
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <Icon name="heart" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] text-navy/90 leading-relaxed">“{c.message}”</p>
                    <p className="text-xs text-navy/55 mt-2">— {c.name}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
