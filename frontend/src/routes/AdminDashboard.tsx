import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

type Stats = {
  rsvps: number;
  attending: number;
  transport: number;
  pending_condolences: number;
  pending_photos: number;
  active_codes: number;
  codes_near_limit: number;
  users: number;
};

function StatCard({ label, value, accent = false }: { label: string; value: number | string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${accent ? "border-gold/40 bg-gold/5" : "border-navy/10 bg-white"}`}>
      <p className="text-[10px] uppercase tracking-[0.18em] text-navy/55">{label}</p>
      <p className={`font-serif text-2xl mt-1 ${accent ? "text-gold" : "text-navy"}`}>{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: async () => (await api.get<Stats>("/api/admin/stats")).data,
    refetchInterval: 30000,
  });

  if (isLoading || !data) return <p className="text-sm text-navy/60">Loading…</p>;

  return (
    <div className="space-y-4">
      <h2 className="display text-xl">Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="RSVPs" value={data.rsvps} />
        <StatCard label="Attending" value={data.attending} accent />
        <StatCard label="Transport" value={data.transport} />
        <StatCard label="Registered users" value={data.users} />
        <StatCard label="Pending condolences" value={data.pending_condolences} accent={data.pending_condolences > 0} />
        <StatCard label="Pending photos" value={data.pending_photos} accent={data.pending_photos > 0} />
        <StatCard label="Active codes" value={data.active_codes} />
        <StatCard label="Codes near limit" value={data.codes_near_limit} accent={data.codes_near_limit > 0} />
      </div>
      <p className="text-[11px] text-navy/45 text-center">
        Updates every 30s · live counts from the database
      </p>
    </div>
  );
}
