import { useState } from "react";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

export default function Rsvp() {
  const [form, setForm] = useState({
    household_name: "",
    guest_name: "",
    phone: "",
    attending_count: 1,
    events: ["burial"],
    transport_needed: false,
    notes: "",
  });
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api.post("/api/rsvp", form);
      setDone(true);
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
        <main className="max-w-2xl mx-auto px-4 py-16 pb-28 text-center page-bg">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold/15 flex items-center justify-center text-gold">
            <Icon name="dove" className="w-9 h-9" strokeWidth={1.6} />
          </div>
          <h2 className="display text-2xl mt-6 text-navy">Thank you</h2>
          <p className="text-navy/70 mt-2 text-sm leading-relaxed max-w-xs mx-auto">
            Your RSVP has been recorded. The family is grateful for your support.
          </p>
        </main>
      </>
    );
  }

  return (
    <>
      <AppBar title="RSVP" subtitle="Let us know you're coming" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-28 page-bg">
        <div className="card-gold p-5 mb-5 text-center">
          <p className="label-caps text-gold">Kindly respond</p>
          <h2 className="display text-xl mt-1 text-navy">Will you join us?</h2>
          <p className="text-xs text-navy/60 mt-1">Friday, 29 January 2027</p>
        </div>

        <form onSubmit={submit} className="card p-5 space-y-5">
          <div>
            <label className="label-caps block mb-2">Household name</label>
            <input
              value={form.household_name}
              onChange={(e) => setForm({ ...form, household_name: e.target.value })}
              className="input"
              placeholder="e.g. The Mensah Family"
              required
            />
          </div>
          <div>
            <label className="label-caps block mb-2">Your name</label>
            <input
              value={form.guest_name}
              onChange={(e) => setForm({ ...form, guest_name: e.target.value })}
              className="input"
              placeholder="e.g. Akua Mensah"
              required
            />
          </div>
          <div>
            <label className="label-caps block mb-2">Phone (optional)</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input"
              placeholder="+233 …"
              inputMode="tel"
            />
          </div>
          <div>
            <label className="label-caps block mb-2">Number attending</label>
            <input
              type="number"
              min={1}
              max={50}
              value={form.attending_count}
              onChange={(e) => setForm({ ...form, attending_count: Number(e.target.value) })}
              className="input"
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl py-2.5 px-3">
              {error}
            </p>
          )}

          <button disabled={busy} className="btn-primary w-full">
            <Icon name="pen" className="w-4 h-4" />
            {busy ? "Submitting…" : "Submit RSVP"}
          </button>
        </form>
      </main>
    </>
  );
}
