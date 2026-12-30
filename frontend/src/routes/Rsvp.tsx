import { useState } from "react";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

export default function Rsvp() {
  const [form, setForm] = useState({
    household_name: "", guest_name: "", phone: "", email: "",
    attending_count: 1, events: ["burial"], transport_needed: false, notes: "",
  });
  const [done, setDone] = useState<{ emailSent: boolean; emailError: string | null; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
      e.preventDefault();
      setError(null);
      setBusy(true);
      try {
        const { data } = await api.post("/api/rsvp", form);
        setDone({
          emailSent: data.email_sent ?? false,
          emailError: data.email_error ?? null,
          total: form.attending_count,
        });
      } catch (err: any) {
        setError(err?.response?.data?.detail ?? "Could not submit RSVP");
      } finally {
        setBusy(false);
      }
    }


  if (done) {
  return (
    <>
      <AppBar title="RSVP" />
      <main className="max-w-2xl mx-auto px-4 py-16 pb-32 text-center">
        <div className="glass rounded-3xl p-10 animate-fade-up">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_32px_-8px_rgba(184,145,47,0.5)]">
            <Icon name="dove" className="w-9 h-9" strokeWidth={1.6} />
          </div>
          <h2 className="font-serif text-2xl font-semibold mt-6 text-navy">Thank you</h2>
          <p className="text-navy/70 mt-2 text-sm leading-relaxed max-w-xs mx-auto">
            Your RSVP for {done.total} {done.total === 1 ? "person" : "people"} has been recorded.
          </p>

          {form.email && done.emailSent && (
            <p className="text-xs text-green-700 mt-4 bg-green-50 border border-green-200 rounded-xl py-2 px-3">
              Confirmation email sent to {form.email}
            </p>
          )}

          {form.email && !done.emailSent && (
            <p className="text-xs text-gold mt-4 bg-gold/10 border border-gold/30 rounded-xl py-2 px-3">
              RSVP recorded. Email could not be sent — the family has your details.
            </p>
          )}

          <a href="/service" className="ui-btn-outline mt-6 inline-flex">
            View service details
          </a>
        </div>
      </main>
    </>
  );
}

  return (
    <>
      <AppBar title="RSVP" subtitle="Let us know you're coming" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32">

        <div className="glass rounded-3xl p-6 mb-5 text-center animate-fade-up">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Kindly respond</p>
          <h2 className="font-serif text-2xl font-semibold text-navy mt-1.5 leading-tight">Will you join us?</h2>
          <p className="text-xs text-navy/60 mt-1.5">Friday, 29 January 2027</p>
        </div>

        <form onSubmit={submit} className="ui-card p-5 space-y-5 animate-fade-up stagger-1">
          <div className="space-y-2">
            <label className="ui-label block">Household name</label>
            <input value={form.household_name} onChange={(e) => setForm({ ...form, household_name: e.target.value })}
              className="ui-input" placeholder="The Mensah Family" required />
          </div>
          <div className="space-y-2">
            <label className="ui-label block">Your name</label>
            <input value={form.guest_name} onChange={(e) => setForm({ ...form, guest_name: e.target.value })}
              className="ui-input" placeholder="Akua Mensah" required />
          </div>
          <div className="space-y-2">
            <label className="ui-label block">
              Phone <span className="normal-case font-normal tracking-normal text-navy/40">(optional)</span>
            </label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="ui-input" placeholder="+233 …" inputMode="tel" />
          </div>

          <div className="space-y-2">
            <label className="ui-label block">
              Email <span className="normal-case font-normal tracking-normal text-navy/40">(for confirmation)</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="ui-input"
              placeholder="akua@example.com"
              autoComplete="email"
            />
          </div>

          <div className="space-y-2">
            <label className="ui-label block">Number attending</label>
            <input type="number" min={1} max={50} value={form.attending_count}
              onChange={(e) => setForm({ ...form, attending_count: Number(e.target.value) })}
              className="ui-input" required />
          </div>

          {error && (
            <p className="text-destructive text-sm bg-destructive/5 border border-destructive/20 rounded-2xl py-2.5 px-3">
              {error}
            </p>
          )}

          <button disabled={busy} className="ui-btn-primary w-full">
            <Icon name="pen" className="w-4 h-4" />
            {busy ? "Submitting…" : "Submit RSVP"}
          </button>
        </form>
      </main>
    </>
  );
}
