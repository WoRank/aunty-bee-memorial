import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

type User = {
  id: number;
  name: string;
  role: string;
  phone: string | null;
  created_at: string;
  access_code_id: number | null;
};

export default function AdminUsers() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: async () => (await api.get<User[]>("/api/admin/users")).data,
  });

  return (
    <div className="space-y-3">
      <h2 className="display text-xl">Registered users</h2>
      <p className="text-xs text-navy/55">People who have logged in with an access code.</p>
      {isLoading && <p className="text-sm text-navy/60">Loading…</p>}
      <ul className="divide-y divide-navy/5">
        {data.map((u) => (
          <li key={u.id} className="py-2 flex items-center justify-between text-sm">
            <div>
              <p className="text-navy font-medium">{u.name}</p>
              <p className="text-xs text-navy/55">
                Role: <span className="uppercase tracking-wider">{u.role}</span>
                {u.phone && <> · {u.phone}</>}
              </p>
            </div>
            <span className="text-[10px] text-navy/45 whitespace-nowrap">
              {new Date(u.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
