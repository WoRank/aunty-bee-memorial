import { useQuery } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import LiveEmbed from "../components/ui/LiveEmbed";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type LiveConfig = {
  enabled: boolean;
  url: string;
  title: string;
};

export default function Live() {
  const { data, isLoading } = useQuery({
    queryKey: ["live", "config"],
    queryFn: async () => (await api.get<LiveConfig>("/api/live")).data,
    refetchInterval: 30000,
  });

  return (
    <>
      <AppBar title="Live Stream" subtitle="Watch the service" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32 space-y-5">
        {isLoading && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="text-navy/60 text-sm">Loading…</p>
          </div>
        )}

        {data && !data.enabled && (
          <div className="glass rounded-3xl p-10 text-center animate-fade-up">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-navy to-navy-soft flex items-center justify-center text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <Icon name="share" className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold mt-5 text-navy">
              Stream not started yet
            </h2>
            <p className="text-sm text-navy/65 mt-2 max-w-xs mx-auto leading-relaxed">
              The live stream will begin shortly before the burial service.
              Check back on Friday, 29 January 2027 at 9:00 AM.
            </p>
          </div>
        )}

        {data && data.enabled && data.url && (
          <>
            <div className="glass rounded-3xl p-5 animate-fade-up">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-600">
                  Live
                </p>
              </div>
              <h1 className="font-serif text-xl font-semibold text-navy leading-tight">
                {data.title}
              </h1>
              <p className="text-sm text-navy/65 mt-1">
                Burial & Funeral Service · PCG Zimmermann Memorial, Nungua
              </p>
            </div>

            <div className="animate-fade-up stagger-1">
              <LiveEmbed url={data.url} title={data.title} />
            </div>

            <div className="glass rounded-2xl p-4 text-center animate-fade-up stagger-2">
              <p className="text-xs text-navy/60 leading-relaxed">
                If the stream doesn't load,{" "}
                <a
                  href={data.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gold underline underline-offset-2"
                >
                  open it in a new tab
                </a>
                .
              </p>
            </div>
          </>
        )}
      </main>
    </>
  );
}
