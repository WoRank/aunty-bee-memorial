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
      setName("");
      setMessage("");
      setHoneypot("");
      qc.invalidateQueries({ queryKey: ["condolences"] });
    },
  });

  return (
    <>
      <AppBar title="Condolences" subtitle="Words of comfort" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-28 space-y-6 page-bg">
        <div className="card-gold p-5 text-center">
          <p className="label-caps text-gold">Leave a message</p>
          <h2 className="display text-xl mt-1 text-navy">Share a memory or word of comfort</h2>
        </div>

        {sent ? (
          <div className="card p-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-gold/15 flex items-center justify-center text-gold">
              <Icon name="heart" className="w-6 h-6" />
            </div>
            <p className="mt-4 font-medium text-navy">Thank you for your message.</p>
            <p className="text-sm text-navy/65 mt-1">
              It will appear once the family approves it.
            </p>
            <button onClick={() => setSent(false)} className="btn-ghost mt-5">
              Write another
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); submit.mutate(); }}
            className="card p-5 space-y-4"
          >
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />
            <div>
              <label className="label-caps block mb-2">Your name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input" required />
            </div>
            <div>
              <label className="label-caps block mb-2">Your message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="input"
                required
              />
            </div>
            {submit.error && (
              <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl py-2.5 px-3">
                Could not send. Please try again.
              </p>
            )}
            <button className="btn-primary w-full" disabled={submit.isPending}>
              <Icon name="heart" className="w-4 h-4" />
              {submit.isPending ? "Sending…" : "Send condolence"}
            </button>
          </form>
        )}

        <section>
          <p className="label-caps mb-3 px-1">Messages</p>
          {isLoading && (
            <div className="card p-6 text-center">
              <p className="text-navy/60 text-sm">Loading…</p>
            </div>
          )}
          {data && data.length === 0 && (
            <div className="card p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-navy/5 flex items-center justify-center text-navy/40">
                <Icon name="heart" className="w-6 h-6" />
              </div>
              <p className="text-sm text-navy/60 mt-3">No messages yet. Be the first to share.</p>
            </div>
          )}
          <ul className="space-y-3">
            {data?.map((c) => (
              <li key={c.id} className="card p-5">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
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
