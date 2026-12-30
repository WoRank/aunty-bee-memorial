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
    <main className="min-h-[100dvh] max-h-[100dvh] overflow-y-auto no-scrollbar relative bg-navy text-cream">
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-24 w-96 h-96 rounded-full bg-gold/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-24 w-96 h-96 rounded-full bg-navy-soft/60 blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-gold/10 blur-[100px]" />
      </div>

      <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm animate-fade-up">

          {/* Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-b from-white/20 to-white/5 backdrop-blur-xl border border-white/20 mb-4 shadow-[0_8px_24px_-8px_rgba(184,145,47,0.4)]">
              <span className="font-serif text-2xl text-gold-light leading-none">AB</span>
            </div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light/80">
              In Loving Memory
            </p>
            <h1 className="font-serif text-5xl font-semibold text-cream mt-2 leading-none">
              Aunty Bee
            </h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-4" />
            <p className="text-cream/70 text-sm leading-relaxed">
              Madam Beatrice Bortrabi Borley
              <br />
              <span className="text-cream/45 text-[11px] tracking-[0.15em]">1930 — 2026</span>
            </p>
          </div>

          {/* Glass card */}
          <div className="glass-dark rounded-3xl p-6 animate-fade-up stagger-1">
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="code" className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light/80">
                  Access code
                </label>
                <input
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-12 rounded-2xl px-4 bg-white/95 text-navy text-[15px] tracking-wide placeholder:text-navy/35 border border-white/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all shadow-[inset_0_1px_2px_rgba(20,33,61,0.08)]"
                  placeholder="FAMILY-2027"
                  autoCapitalize="characters"
                  autoComplete="off"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="name" className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light/80">
                  Your name <span className="normal-case font-normal tracking-normal text-cream/40">(optional)</span>
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 rounded-2xl px-4 bg-white/95 text-navy text-[15px] placeholder:text-navy/35 border border-white/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all shadow-[inset_0_1px_2px_rgba(20,33,61,0.08)]"
                  placeholder="Akua Mensah"
                  autoComplete="name"
                />
              </div>

              {error && (
                <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-2xl font-semibold text-[13px] uppercase tracking-[0.12em] text-navy transition-all duration-200 active:scale-[0.97] disabled:opacity-60"
                style={{
                  background: "linear-gradient(180deg, #e0be66 0%, #b8912f 100%)",
                  boxShadow: "0 1px 0 rgba(255,255,255,0.4) inset, 0 8px 24px -8px rgba(184,145,47,0.7)",
                }}
              >
                {loading ? "Entering…" : "Enter Memorial"}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 animate-fade-up stagger-2">
            <p className="text-cream/40 text-[11px] italic font-serif leading-relaxed">
              “A life well lived, a legacy that will forever remain.”
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
