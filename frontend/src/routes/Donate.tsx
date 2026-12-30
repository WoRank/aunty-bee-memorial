import { useMemo, useState } from "react";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

const OPTIONS = [
  { key: "funeral", label: "Funeral expenses", hint: "Casket, mortuary, logistics", defaultAmount: 100 },
  { key: "food", label: "Food & refreshments", hint: "Meals for guests and the family", defaultAmount: 50 },
  { key: "transport", label: "Transport", hint: "Buses and vehicles for mourners", defaultAmount: 50 },
  { key: "printing", label: "Printing & stationery", hint: "Booklets, posters, banners", defaultAmount: 30 },
  { key: "misc", label: "Miscellaneous", hint: "Any other support", defaultAmount: 0 },
];

type LineItem = { key: string; label: string; amount: number; checked: boolean };

export default function Donate() {
  const [items, setItems] = useState<LineItem[]>(
    OPTIONS.map((o) => ({ key: o.key, label: o.label, amount: o.defaultAmount, checked: false }))
  );
  const [custom, setCustom] = useState<number>(0);
  const [donorName, setDonorName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState("momo");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ total: number } | null>(null);

  const total = useMemo(() => {
    const lineTotal = items.filter((i) => i.checked).reduce((s, i) => s + (Number(i.amount) || 0), 0);
    return round2(lineTotal + (Number(custom) || 0));
  }, [items, custom]);

  function toggle(key: string) {
    setItems((arr) => arr.map((i) => (i.key === key ? { ...i, checked: !i.checked } : i)));
  }
  function setAmount(key: string, amount: number) {
    setItems((arr) => arr.map((i) => (i.key === key ? { ...i, amount } : i)));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (total <= 0) {
      setError("Please select at least one option or enter a custom amount.");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        donor_name: donorName,
        phone: phone || null,
        email: email || null,
        method,
        note: note || null,
        items: [
          ...items.filter((i) => i.checked).map((i) => ({ item: i.label, amount: Number(i.amount) || 0 })),
          ...(custom > 0 ? [{ item: "Custom amount", amount: Number(custom) }] : []),
        ],
      };
      const { data } = await api.post("/api/donations", payload);
      setDone({ total: data.grand_total });
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? "Could not record donation.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <>
        <AppBar title="Support the Family" subtitle="Donations" />
        <main className="max-w-2xl mx-auto px-4 py-10 pb-32 text-center">
          <div className="glass rounded-3xl p-10 animate-fade-up">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_32px_-8px_rgba(184,145,47,0.5)]">
              <Icon name="heart" className="w-9 h-9" strokeWidth={1.6} />
            </div>
            <h2 className="font-serif text-2xl font-semibold mt-6 text-navy">
              Thank you for your generosity
            </h2>
            <p className="text-sm text-navy/65 mt-2">
              Your pledge of <strong>GHS {done.total.toFixed(2)}</strong> has been recorded.
            </p>
            <p className="text-xs text-navy/55 mt-3 max-w-xs mx-auto leading-relaxed">
              The family will contact you to arrange payment via your provided contact details.
            </p>
            <button onClick={() => setDone(null)} className="ui-btn-outline mt-6">
              Make another contribution
            </button>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <AppBar title="Support the Family" subtitle="Donations" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-5">

        <div className="glass rounded-3xl p-6 text-center animate-fade-up">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] mb-3">
            <Icon name="heart" className="w-5 h-5" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Kind contribution
          </p>
          <h2 className="font-serif text-xl font-semibold text-navy mt-1 leading-tight">
            Support the family
          </h2>
          <p className="text-sm text-navy/65 mt-2 max-w-sm mx-auto leading-relaxed">
            Select the areas you'd like to contribute to. The grand total updates automatically.
          </p>
        </div>

        <form onSubmit={submit} className="ui-card p-5 space-y-5 animate-fade-up stagger-1">
          <div>
            <p className="label-caps mb-3">Choose contribution areas</p>
            <div className="space-y-3">
              {items.map((it) => {
                const opt = OPTIONS.find((o) => o.key === it.key)!;
                return (
                  <div
                    key={it.key}
                    className={`rounded-2xl border p-3 transition ${
                      it.checked ? "border-gold/40 bg-gold/5" : "border-navy/[0.06] bg-white"
                    }`}
                  >
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={it.checked}
                        onChange={() => toggle(it.key)}
                        className="mt-1 w-4 h-4 accent-gold"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-navy text-sm">{it.label}</p>
                        <p className="text-[11px] text-navy/55">{opt.hint}</p>
                      </div>
                    </label>
                    {it.checked && (
                      <div className="mt-2 flex items-center gap-2 pl-7">
                        <span className="text-xs text-navy/60">GHS</span>
                        <input
                          type="number"
                          min={0}
                          step={1}
                          value={it.amount}
                          onChange={(e) => setAmount(it.key, Number(e.target.value))}
                          className="ui-input h-9 text-sm w-28"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="ui-label block">Additional custom amount (optional)</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-navy/60">GHS</span>
              <input
                type="number"
                min={0}
                step={1}
                value={custom}
                onChange={(e) => setCustom(Number(e.target.value))}
                className="ui-input"
                placeholder="0"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-gold/15 via-white to-white border border-gold/30 p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                Grand total
              </p>
              <p className="text-[11px] text-navy/55 mt-0.5">
                {items.filter((i) => i.checked).length} option(s)
                {custom > 0 ? " + custom" : ""}
              </p>
            </div>
            <p className="font-serif text-3xl font-semibold text-navy tabular-nums">
              GHS {total.toFixed(2)}
            </p>
          </div>

          <div className="space-y-4 border-t border-navy/10 pt-5">
            <p className="label-caps">Your details</p>
            <div className="space-y-2">
              <label className="ui-label block">Full name</label>
              <input
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="ui-input"
                placeholder="Akua Mensah"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="ui-label block">Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="ui-input"
                  placeholder="+233 …"
                  inputMode="tel"
                />
              </div>
              <div className="space-y-2">
                <label className="ui-label block">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ui-input"
                  placeholder="optional"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="ui-label block">Preferred payment method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="ui-input"
              >
                <option value="momo">Mobile Money (MTN / Vodafone / AirtelTigo)</option>
                <option value="bank">Bank transfer</option>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="ui-label block">Note (optional)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="ui-input"
                placeholder="Any message for the family"
              />
            </div>
          </div>

          {error && (
            <p className="text-destructive text-sm bg-destructive/5 border border-destructive/20 rounded-2xl py-2.5 px-3">
              {error}
            </p>
          )}

          <button disabled={busy || total <= 0} className="ui-btn-primary w-full">
            <Icon name="heart" className="w-4 h-4" />
            {busy ? "Submitting…" : `Submit contribution (GHS ${total.toFixed(2)})`}
          </button>

          <p className="text-[11px] text-navy/50 text-center leading-relaxed">
            This records your pledge. The family will contact you to confirm payment details.
          </p>
        </form>
      </main>
    </>
  );
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
