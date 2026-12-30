import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, setSession } from "../lib/api";

export default function GuestGate() {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/code", { code, name });
      setSession(data.access_token, data.role, data.name);
      navigate("/");
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? "Invalid access code");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[100dvh] relative flex flex-col items-center justify-center px-6 bg-navy text-cream overflow-hidden">
      {/* Decorative gold rules */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="absolute inset-y-0 left-6 w-px bg-gold/20 hidden md:block" />
      <div className="absolute inset-y-0 right-6 w-px bg-gold/20 hidden md:block" />

      <div className="w-full max-w-sm relative">
        <div className="text-center mb-10">
          <p className="label-caps text-gold-light/90 mb-3">In Loving Memory</p>
          <h1 className="display text-5xl text-cream">Aunty Bee</h1>
          <div className="rule-gold w-24 mx-auto my-5" />
          <p className="text-cream/75 text-sm leading-relaxed">
            Madam Beatrice Bortrabi Borley<br />
            <span className="text-cream/50 text-xs">1930 – 2026</span>
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label-caps text-cream/70 block mb-2">Access code</label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-xl px-4 py-4 bg-cream text-navy text-[15px] placeholder:text-navy/35 border border-transparent focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 transition"
              placeholder="e.g. FAMILY-2027"
              autoCapitalize="characters"
              autoComplete="off"
              required
            />
          </div>
          <div>
            <label className="label-caps text-cream/70 block mb-2">Your name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl px-4 py-4 bg-cream text-navy text-[15px] placeholder:text-navy/35 border border-transparent focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 transition"
              placeholder="e.g. Akua Mensah"
              autoComplete="name"
            />
          </div>

          {error && (
            <p className="text-red-300 text-sm text-center bg-red-900/25 rounded-xl py-2.5 px-3">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full bg-gold text-navy font-semibold rounded-xl py-4 tracking-wide hover:bg-gold-light active:scale-[0.99] transition disabled:opacity-60"
          >
            {loading ? "Checking…" : "Enter Memorial"}
          </button>
        </form>

        <p className="text-center text-cream/40 text-xs mt-8 leading-relaxed">
          A life well lived, a legacy that will forever remain.
        </p>
      </div>
    </main>
  );
}
