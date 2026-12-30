import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import Icon from "../components/ui/Icon";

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

type StatCardProps = {
  label: string;
  value: number | string;
  icon: Parameters<typeof Icon>[0]["name"];
  accent?: boolean;
  hint?: string;
};

function StatCard({ label, value, icon, accent = false, hint }: StatCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-4 border transition-all duration-200 overflow-hidden
        ${accent
          ? "border-gold/30 bg-gradient-to-br from-gold/10 via-white to-white shadow-[0_8px_24px_-12px_rgba(184,145,47,0.35)]"
          : "border-navy/[0.06] bg-white shadow-[0_1px_2px_rgba(20,33,61,0.03),0_8px_24px_-16px_rgba(20,33,61,0.12)]"
        }`}
    >
      {accent && (
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gold to-gold-light" />
      )}

      <div className="flex items-start justify-between mb-3">
        <span
          className={`w-9 h-9 rounded-xl flex items-center justify-center
            ${accent
              ? "bg-gradient-to-br from-gold to-gold-light text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
              : "bg-navy/[0.04] text-navy/70"
            }`}
        >
          <Icon name={icon} className="w-[17px] h-[17px]" strokeWidth={1.7} />
        </span>
      </div>

      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy/55">
        {label}
      </p>
      <p className={`font-serif text-3xl font-semibold mt-1 leading-none tabular-nums
        ${accent ? "text-gold" : "text-navy"}`}>
        {value}
      </p>
      {hint && <p className="text-[10px] text-navy/45 mt-1.5">{hint}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: async () => (await api.get<Stats>("/api/admin/stats")).data,
    refetchInterval: 30000,
  });

  if (isLoading || !data) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-sm text-navy/60">Loading stats…</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/50">
          Overview
        </span>
        <span className="flex-1 h-px bg-gradient-to-r from-navy/10 via-gold/30 to-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="RSVPs" value={data.rsvps} icon="pen" />
        <StatCard label="Attending" value={data.attending} icon="dove" accent />
        <StatCard label="Transport" value={data.transport} icon="pin" />
        <StatCard label="Registered users" value={data.users} icon="shield" />

        <StatCard
          label="Pending condolences"
          value={data.pending_condolences}
          icon="heart"
          accent={data.pending_condolences > 0}
          hint={data.pending_condolences > 0 ? "Needs approval" : undefined}
        />
        <StatCard
          label="Pending photos"
          value={data.pending_photos}
          icon="image"
          accent={data.pending_photos > 0}
          hint={data.pending_photos > 0 ? "Needs approval" : undefined}
        />
        <StatCard label="Active codes" value={data.active_codes} icon="shield" />
        <StatCard
          label="Codes near limit"
          value={data.codes_near_limit}
          icon="share"
          accent={data.codes_near_limit > 0}
          hint={data.codes_near_limit > 0 ? "Create new codes" : undefined}
        />
      </div>

      <div className="flex items-center justify-center gap-2 pt-2">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        <p className="text-[11px] text-navy/45">
          Live · updates every 30s
        </p>
      </div>
    </div>
  );
}
