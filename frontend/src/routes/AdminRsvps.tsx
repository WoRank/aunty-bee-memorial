import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

type Rsvp = {
  id: number;
  household_id: number;
  guest_name: string;
  phone: string | null;
  attending_count: number;
  events: string[];
  transport_needed: boolean;
  notes: string | null;
  created_at: string;
};

export default function AdminRsvps() {
  const [event, setEvent] = useState("");
  const [transport, setTransport] = useState<string>("");

  const params = new URLSearchParams();
  if (event) params.set("event", event);
  if (transport) params.set("transport", transport);

  const { data = [], isLoading, refetch } = useQuery({
    queryKey: ["admin", "rsvps", event, transport],
    queryFn: async () => (await api.get<Rsvp[]>(`/api/admin/rsvps?${params.toString()}`)).data,
  });

  async function download() {
    const res = await api.get("/api/admin/rsvp/export", { responseType: "blob" });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url; a.download = "rsvp.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">RSVPs</h2>
        <button onClick={download} className="btn-ghost text-xs">Export CSV</button>
      </div>

      <div className="flex flex-wrap gap-2">
        <select value={event} onChange={(e) => setEvent(e.target.value)} className="input text-sm py-2">
          <option value="">All events</option>
          <option value="laying_in_state">Laying in state</option>
          <option value="burial">Burial & funeral</option>
          <option value="thanksgiving">Thanksgiving</option>
        </select>
        <select value={transport} onChange={(e) => setTransport(e.target.value)} className="input text-sm py-2">
          <option value="">Any transport</option>
          <option value="true">Transport needed</option>
          <option value="false">No transport</option>
        </select>
        <button onClick={() => refetch()} className="btn-ghost text-xs">Refresh</button>
      </div>

      {isLoading && <p className="text-sm text-navy/60">Loading…</p>}
      {data.length === 0 && !isLoading && (
        <p className="text-sm text-navy/60">No RSVPs match these filters.</p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-wider text-navy/50 border-b border-navy/10">
              <th className="py-2 pr-3">Guest</th>
              <th className="py-2 pr-3">Count</th>
              <th className="py-2 pr-3">Events</th>
              <th className="py-2 pr-3">Phone</th>
              <th className="py-2 pr-3">Transport</th>
              <th className="py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r) => (
              <tr key={r.id} className="border-b border-navy/5 align-top">
                <td className="py-2 pr-3 font-medium text-navy">{r.guest_name}</td>
                <td className="py-2 pr-3 text-navy/80">{r.attending_count}</td>
                <td className="py-2 pr-3 text-xs text-navy/65">{r.events.join(", ") || "—"}</td>
                <td className="py-2 pr-3 text-xs text-navy/65">{r.phone || "—"}</td>
                <td className="py-2 pr-3 text-xs">{r.transport_needed ? "✅" : "—"}</td>
                <td className="py-2 text-xs text-navy/65 max-w-[200px] truncate">{r.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
