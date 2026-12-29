import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

type Entry = {
  id: number;
  actor_id: number | null;
  action: string;
  entity: string;
  entity_id: string | null;
  detail: string | null;
  at: string;
};

export default function AdminAudit() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "audit"],
    queryFn: async () => (await api.get<Entry[]>("/api/admin/audit?limit=50")).data,
  });

  return (
    <div className="space-y-3">
      <h2 className="display text-xl">Audit log</h2>
      <p className="text-xs text-navy/55">Last 50 admin actions, newest first.</p>
      {isLoading && <p className="text-sm text-navy/60">Loading…</p>}
      {data.length === 0 && !isLoading && (
        <p className="text-sm text-navy/60">No actions logged yet. Mutations in the CRUD tabs will appear here.</p>
      )}
      <ul className="divide-y divide-navy/5">
        {data.map((e) => (
          <li key={e.id} className="py-2 text-sm flex items-start justify-between gap-3">
            <div>
              <p className="text-navy">
                <span className="font-medium capitalize">{e.action}</span>{" "}
                <span className="text-navy/70">{e.entity}</span>
                {e.entity_id && <span className="text-navy/50"> #{e.entity_id}</span>}
              </p>
              {e.detail && <p className="text-xs text-navy/55 mt-0.5">{e.detail}</p>}
            </div>
            <span className="text-[10px] text-navy/45 shrink-0 whitespace-nowrap">
              {new Date(e.at).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
