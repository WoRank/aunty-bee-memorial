import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";
import AdminDashboard from "./AdminDashboard";
import AdminRsvps from "./AdminRsvps";
import AdminAudit from "./AdminAudit";
import AdminUsers from "./AdminUsers";

type Tab =
  | "overview"
  | "rsvps"
  | "services"
  | "tributes"
  | "bio"
  | "announcers"
  | "photos"
  | "condolences"
  | "announcements"
  | "codes"
  | "users"
  | "audit"
  | "live" | "donations";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "rsvps", label: "RSVPs" },
  { id: "services", label: "Services" },
  { id: "tributes", label: "Tributes" },
  { id: "bio", label: "Biography" },
  { id: "announcers", label: "Announcers" },
  { id: "photos", label: "Photos" },
  { id: "condolences", label: "Condolences" },
  { id: "announcements", label: "Announcements" },
  { id: "donations", label: "Donations" },
  { id: "live", label: "Live Stream" },
  { id: "codes", label: "Access Codes" },
  { id: "users", label: "Users" },
  { id: "audit", label: "Audit" },
];

export default function Admin() {
  const qc = useQueryClient();
  const [tab, setTab] = useState<Tab>("overview");
  const [msg, setMsg] = useState<string | null>(null);

  async function exportRsvp() {
    try {
      const res = await api.get("/api/admin/rsvp/export", { responseType: "blob" });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rsvp.csv";
      a.click();
      URL.revokeObjectURL(url);
      setMsg("RSVP CSV downloaded.");
    } catch {
      setMsg("Export failed");
    }
  }

  return (
    <>
      <AppBar title="Admin" subtitle="Funeral Committee" />
      <main className="max-w-3xl mx-auto px-4 py-6 pb-32 space-y-5">
        {msg && (
          <div className="glass rounded-2xl border-gold/30 py-2.5 px-3 text-sm text-navy/80">
            {msg}
          </div>
        )}

        <div className="flex items-center gap-3">
          <button onClick={exportRsvp} className="ui-btn-primary flex-1">
            <Icon name="share" className="w-4 h-4" />
            Export RSVP CSV
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-navy/10 pb-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                tab === t.id
                  ? "bg-gradient-to-b from-navy to-navy-soft text-cream shadow-[0_2px_8px_-2px_rgba(20,33,61,0.5)]"
                  : "bg-white/60 text-navy/65 hover:bg-white border border-navy/[0.06]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="glass rounded-3xl p-5">
          {tab === "overview" && <AdminDashboard />}
          {tab === "rsvps" && <AdminRsvps />}
          {tab === "services" && <ServicesTab qc={qc} setMsg={setMsg} />}
          {tab === "tributes" && <TributesTab qc={qc} setMsg={setMsg} />}
          {tab === "bio" && <BioTab qc={qc} setMsg={setMsg} />}
          {tab === "announcers" && <AnnouncersTab qc={qc} setMsg={setMsg} />}
          {tab === "photos" && <PhotosTab qc={qc} setMsg={setMsg} />}
          {tab === "condolences" && <CondolencesTab qc={qc} setMsg={setMsg} />}
          {tab === "announcements" && <AnnouncementsTab qc={qc} setMsg={setMsg} />}
          {tab === "live" && <LiveTab setMsg={setMsg} />}
          {tab === "donations" && <DonationsTab qc={qc} setMsg={setMsg} />}
          {tab === "codes" && <CodesTab qc={qc} setMsg={setMsg} />}
          {tab === "users" && <AdminUsers />}
          {tab === "audit" && <AdminAudit />}
        </div>
      </main>
    </>
  );
}

function ServicesTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "services"],
    queryFn: async () => (await api.get("/api/admin/services")).data,
  });
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>({
    title: "", type: "burial", start_at: "2027-01-29T09:00", venue_name: "",
    address: "", dress_code: "", notes: "", is_no_wake_keeping: false, order: 0,
  });

  function reset() {
    setEditing(null);
    setForm({
      title: "", type: "burial", start_at: "2027-01-29T09:00", venue_name: "",
      address: "", dress_code: "", notes: "", is_no_wake_keeping: false, order: 0,
    });
  }
  function startEdit(s: any) {
    setEditing(s);
    setForm({
      title: s.title, type: s.type, start_at: s.start_at?.slice(0, 16) ?? "",
      venue_name: s.venue_name, address: s.address ?? "", dress_code: s.dress_code ?? "",
      notes: s.notes ?? "", is_no_wake_keeping: s.is_no_wake_keeping, order: s.order,
    });
  }
  async function save() {
    try {
      if (editing) {
        await api.patch(`/api/admin/services/${editing.id}`, form);
        setMsg("Service updated");
      } else {
        await api.post("/api/admin/services", form);
        setMsg("Service added");
      }
      qc.invalidateQueries({ queryKey: ["admin", "services"] });
      qc.invalidateQueries({ queryKey: ["services"] });
      reset();
    } catch {
      setMsg("Failed to save service");
    }
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Services</h2>
      <ul className="divide-y divide-navy/5 mb-4">
        {data.map((s: any) => (
          <li key={s.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{s.title} — {s.venue_name}</span>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(s)} className="text-xs text-navy/70">Edit</button>
              <button
                onClick={async () => {
                  await api.delete(`/api/admin/services/${s.id}`);
                  qc.invalidateQueries({ queryKey: ["admin", "services"] });
                }}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-navy/10 pt-4">
        <p className="label-caps mb-2">{editing ? `Editing #${editing.id}` : "Add service"}</p>
        <div className="grid gap-2">
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input" placeholder="Venue" value={form.venue_name} onChange={(e) => setForm({ ...form, venue_name: e.target.value })} />
          <input className="input" placeholder="Start (ISO, e.g. 2027-01-29T09:00)" value={form.start_at} onChange={(e) => setForm({ ...form, start_at: e.target.value })} />
          <input className="input" placeholder="Dress code" value={form.dress_code} onChange={(e) => setForm({ ...form, dress_code: e.target.value })} />
          <div className="flex gap-2">
            <button className="ui-btn-primary flex-1" onClick={save}>{editing ? "Save changes" : "Add Service"}</button>
            {editing && <button className="ui-btn-outline" onClick={reset}>Cancel</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function TributesTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "tributes"],
    queryFn: async () => (await api.get("/api/admin/tributes")).data,
  });
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>({
    author_group: "children", title: "", body: "",
    scripture_ref: "", scripture_text: "", published: false, order: 0,
  });

  function reset() {
    setEditing(null);
    setForm({ author_group: "children", title: "", body: "", scripture_ref: "", scripture_text: "", published: false, order: 0 });
  }
  function startEdit(t: any) {
    setEditing(t);
    setForm({
      author_group: t.author_group, title: t.title, body: t.body,
      scripture_ref: t.scripture_ref ?? "", scripture_text: t.scripture_text ?? "",
      published: t.published, order: t.order,
    });
  }
  async function save() {
    try {
      if (editing) {
        await api.patch(`/api/admin/tributes/${editing.id}`, form);
        setMsg("Tribute updated");
      } else {
        await api.post("/api/admin/tributes", form);
        setMsg("Tribute added");
      }
      qc.invalidateQueries({ queryKey: ["admin", "tributes"] });
      qc.invalidateQueries({ queryKey: ["tributes"] });
      reset();
    } catch {
      setMsg("Failed to save tribute");
    }
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Tributes</h2>
      <ul className="divide-y divide-navy/5 mb-4">
        {data.map((t: any) => (
          <li key={t.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{t.title} {t.published ? "" : "(draft)"}</span>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(t)} className="text-xs text-navy/70">Edit</button>
              <button
                onClick={async () => {
                  await api.patch(`/api/admin/tributes/${t.id}`, { published: !t.published });
                  qc.invalidateQueries({ queryKey: ["admin", "tributes"] });
                }}
                className="text-xs"
              >
                {t.published ? "Unpublish" : "Publish"}
              </button>
              <button
                onClick={async () => {
                  await api.delete(`/api/admin/tributes/${t.id}`);
                  qc.invalidateQueries({ queryKey: ["admin", "tributes"] });
                }}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-navy/10 pt-4">
        <p className="label-caps mb-2">{editing ? `Editing #${editing.id}` : "Add tribute"}</p>
        <div className="grid gap-2">
          <select value={form.author_group} onChange={(e) => setForm({ ...form, author_group: e.target.value })} className="input text-sm">
            <option value="children">Children</option>
            <option value="grandchildren">Grandchildren</option>
            <option value="church">Church</option>
            <option value="womens_fellowship">Women's Fellowship</option>
          </select>
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="input" placeholder="Scripture reference" value={form.scripture_ref} onChange={(e) => setForm({ ...form, scripture_ref: e.target.value })} />
          <input className="input" placeholder="Scripture text" value={form.scripture_text} onChange={(e) => setForm({ ...form, scripture_text: e.target.value })} />
          <textarea className="input" rows={5} placeholder="Body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
            Published
          </label>
          <div className="flex gap-2">
            <button className="ui-btn-primary flex-1" onClick={save}>{editing ? "Save changes" : "Add Tribute"}</button>
            {editing && <button className="ui-btn-outline" onClick={reset}>Cancel</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function BioTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "bio"],
    queryFn: async () => (await api.get("/api/admin/biography")).data,
  });
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>({ year: "", title: "", body: "", order: 0 });

  function reset() { setEditing(null); setForm({ year: "", title: "", body: "", order: 0 }); }
  function startEdit(b: any) { setEditing(b); setForm({ year: b.year, title: b.title, body: b.body, order: b.order }); }
  async function save() {
    try {
      if (editing) {
        await api.patch(`/api/admin/biography/${editing.id}`, form);
        setMsg("Entry updated");
      } else {
        await api.post("/api/admin/biography", form);
        setMsg("Entry added");
      }
      qc.invalidateQueries({ queryKey: ["admin", "bio"] });
      qc.invalidateQueries({ queryKey: ["biography"] });
      reset();
    } catch {
      setMsg("Failed to save entry");
    }
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Biography entries</h2>
      <ul className="divide-y divide-navy/5 mb-4">
        {data.map((b: any) => (
          <li key={b.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{b.year} — {b.title}</span>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(b)} className="text-xs text-navy/70">Edit</button>
              <button
                onClick={async () => {
                  await api.delete(`/api/admin/biography/${b.id}`);
                  qc.invalidateQueries({ queryKey: ["admin", "bio"] });
                }}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-navy/10 pt-4">
        <p className="label-caps mb-2">{editing ? `Editing #${editing.id}` : "Add entry"}</p>
        <div className="grid gap-2">
          <input className="input" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className="input" rows={4} placeholder="Body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <input type="number" className="input" placeholder="Order" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
          <div className="flex gap-2">
            <button className="ui-btn-primary flex-1" onClick={save}>{editing ? "Save changes" : "Add Entry"}</button>
            {editing && <button className="ui-btn-outline" onClick={reset}>Cancel</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnnouncersTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "announcers"],
    queryFn: async () => (await api.get("/api/admin/announcers")).data,
  });
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>({ title: "", name: "", role: "announcer", order: 0 });

  function reset() { setEditing(null); setForm({ title: "", name: "", role: "announcer", order: 0 }); }
  function startEdit(a: any) { setEditing(a); setForm({ title: a.title, name: a.name, role: a.role, order: a.order }); }
  async function save() {
    try {
      if (editing) {
        await api.patch(`/api/admin/announcers/${editing.id}`, form);
        setMsg("Announcer updated");
      } else {
        await api.post("/api/admin/announcers", form);
        setMsg("Announcer added");
      }
      qc.invalidateQueries({ queryKey: ["admin", "announcers"] });
      qc.invalidateQueries({ queryKey: ["announcers"] });
      reset();
    } catch {
      setMsg("Failed to save announcer");
    }
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Announcers</h2>
      <ul className="divide-y divide-navy/5 mb-4">
        {data.map((a: any) => (
          <li key={a.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{a.name} — {a.title}</span>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(a)} className="text-xs text-navy/70">Edit</button>
              <button
                onClick={async () => {
                  await api.delete(`/api/admin/announcers/${a.id}`);
                  qc.invalidateQueries({ queryKey: ["admin", "announcers"] });
                }}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-navy/10 pt-4">
        <p className="label-caps mb-2">{editing ? `Editing #${editing.id}` : "Add announcer"}</p>
        <div className="grid gap-2">
          <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select className="input text-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="announcer">Announcer</option>
            <option value="chief_mourner">Chief mourner</option>
          </select>
          <input type="number" className="input" placeholder="Order" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
          <div className="flex gap-2">
            <button className="ui-btn-primary flex-1" onClick={save}>{editing ? "Save changes" : "Add Announcer"}</button>
            {editing && <button className="ui-btn-outline" onClick={reset}>Cancel</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotosTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "photos"],
    queryFn: async () => (await api.get("/api/admin/photos")).data,
  });
  const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
  const absUrl = (u: string) => (u.startsWith("http") ? u : `${API}${u}`);

  async function del(id: number) {
    if (!confirm("Delete this photo? The file will also be removed.")) return;
    await api.delete(`/api/admin/photos/${id}`);
    qc.invalidateQueries({ queryKey: ["admin", "photos"] });
    setMsg("Deleted");
  }
  async function approve(id: number) {
    await api.patch(`/api/admin/photos/${id}`, { approved: true });
    qc.invalidateQueries({ queryKey: ["admin", "photos"] });
    setMsg("Approved");
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Photos</h2>
      <ul className="divide-y divide-navy/5">
        {data.map((p: any) => (
          <li key={p.id} className="py-2 flex items-center justify-between text-sm gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={absUrl(p.thumb_url ?? p.url)}
                alt={p.caption ?? "photo"}
                className="w-12 h-12 object-cover rounded-lg border border-navy/10 shrink-0"
                loading="lazy"
              />
              <div className="min-w-0">
                <p className="truncate text-navy">{p.caption || "(no caption)"}</p>
                <p className="text-xs text-navy/55">
                  {p.album} · {p.approved ? "approved" : "pending"}
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              {!p.approved && (
                <button onClick={() => approve(p.id)} className="text-green-700 text-xs">Approve</button>
              )}
              <button onClick={() => del(p.id)} className="text-red-600 text-xs">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CondolencesTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "condolences"],
    queryFn: async () => (await api.get("/api/admin/condolences")).data,
  });
  async function approve(id: number) {
    await api.patch(`/api/admin/condolences/${id}`, { approved: true });
    qc.invalidateQueries({ queryKey: ["admin", "condolences"] });
    setMsg("Approved");
  }
  async function del(id: number) {
    await api.delete(`/api/admin/condolences/${id}`);
    qc.invalidateQueries({ queryKey: ["admin", "condolences"] });
    setMsg("Deleted");
  }
  return (
    <div>
      <h2 className="display text-xl mb-3">Condolences</h2>
      <ul className="divide-y divide-navy/5">
        {data.map((c: any) => (
          <li key={c.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{c.name}: {c.message}</span>
            <div className="flex gap-2 shrink-0">
              {!c.approved && (
                <button onClick={() => approve(c.id)} className="text-green-700 text-xs">Approve</button>
              )}
              <button onClick={() => del(c.id)} className="text-red-600 text-xs">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnnouncementsTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "announcements"],
    queryFn: async () => (await api.get("/api/admin/announcements")).data,
  });
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>({ title: "", body: "", published: true });

  function reset() { setEditing(null); setForm({ title: "", body: "", published: true }); }
  function startEdit(a: any) { setEditing(a); setForm({ title: a.title, body: a.body, published: a.published }); }

  async function save() {
    try {
      if (editing) {
        await api.patch(`/api/admin/announcements/${editing.id}`, form);
        setMsg("Announcement updated");
      } else {
        await api.post("/api/admin/announcements", form);
        setMsg("Announcement added");
      }

      if (form.published) {
        try {
          await api.post("/api/push/send", {
            title: form.title,
            body: form.body,
            url: "/",
          });
        } catch { /* push may fail if VAPID not configured */ }
      }

      qc.invalidateQueries({ queryKey: ["admin", "announcements"] });
      qc.invalidateQueries({ queryKey: ["announcements", "public"] });
      reset();
    } catch {
      setMsg("Failed to save announcement");
    }
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Announcements</h2>
      <ul className="divide-y divide-navy/5 mb-4">
        {data.map((a: any) => (
          <li key={a.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">{a.title} {a.published ? "" : "(draft)"}</span>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(a)} className="text-xs text-navy/70">Edit</button>
              <button
                onClick={async () => {
                  await api.delete(`/api/admin/announcements/${a.id}`);
                  qc.invalidateQueries({ queryKey: ["admin", "announcements"] });
                }}
                className="text-red-600 text-xs"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-navy/10 pt-4">
        <p className="label-caps mb-2">{editing ? `Editing #${editing.id}` : "Add announcement"}</p>
        <div className="grid gap-2">
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <textarea className="input" rows={4} placeholder="Body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
            Published
          </label>
          <div className="flex gap-2">
            <button className="ui-btn-primary flex-1" onClick={save}>{editing ? "Save changes" : "Add Announcement"}</button>
            {editing && <button className="ui-btn-outline" onClick={reset}>Cancel</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveTab({ setMsg }: any) {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin", "live"],
    queryFn: async () => (await api.get("/api/live")).data,
  });
  const [form, setForm] = useState<any>({ enabled: false, url: "", title: "Live Stream" });

  useEffect(() => {
    if (data) setForm({ enabled: data.enabled, url: data.url, title: data.title });
  }, [data]);

  async function save() {
    try {
      await api.put("/api/live", form);
      qc.invalidateQueries({ queryKey: ["live", "config"] });
      qc.invalidateQueries({ queryKey: ["admin", "live"] });
      setMsg(form.enabled ? "Live stream enabled" : "Live stream disabled");
    } catch {
      setMsg("Failed to save live stream settings");
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="display text-xl">Live Stream</h2>
      <p className="text-sm text-navy/60">
        Paste a YouTube or Facebook live URL. When enabled, a "Live now" banner appears on Home.
      </p>

      <div className="space-y-2">
        <label className="ui-label block">Title</label>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="ui-input"
          placeholder="Burial & Funeral Service"
        />
      </div>

      <div className="space-y-2">
        <label className="ui-label block">Stream URL</label>
        <input
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          className="ui-input"
          placeholder="https://youtube.com/live/..."
        />
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={form.enabled}
          onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
          className="w-4 h-4 accent-gold"
        />
        <span className="font-medium text-navy">Enable live stream</span>
        {form.enabled && (
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-100 text-red-700">
            Live
          </span>
        )}
      </label>

      <button onClick={save} className="ui-btn-primary w-full">
        Save live stream settings
      </button>
    </div>
  );
}

function CodesTab({ qc, setMsg }: any) {
  const { data = [] } = useQuery({
    queryKey: ["admin", "codes"],
    queryFn: async () => (await api.get("/api/admin/codes")).data,
  });
  async function revoke(id: number) {
    await api.patch(`/api/admin/codes/${id}/revoke`);
    qc.invalidateQueries({ queryKey: ["admin", "codes"] });
    setMsg("Revoked");
  }

  return (
    <div>
      <h2 className="display text-xl mb-3">Access Codes</h2>
      <ul className="divide-y divide-navy/5">
        {data.map((c: any) => (
          <li key={c.id} className="py-2 flex items-center justify-between text-sm gap-2">
            <span className="truncate">
              {c.label} — {c.role} — uses {c.uses}{c.max_uses ? `/${c.max_uses}` : ""} {c.revoked ? "(revoked)" : ""}
            </span>
            {!c.revoked && (
              <button onClick={() => revoke(c.id)} className="text-red-600 text-xs shrink-0">Revoke</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DonationsTab({ qc, setMsg }: any) {
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "donations"],
    queryFn: async () => (await api.get("/api/donations")).data,
  });

  const donations = data?.donations ?? [];
  const total = data?.total ?? 0;

  async function toggleStatus(d: any) {
    await api.patch(`/api/donations/${d.id}`, {
      status: d.status === "confirmed" ? "pledged" : "confirmed",
    });
    qc.invalidateQueries({ queryKey: ["admin", "donations"] });
    setMsg(d.status === "confirmed" ? "Marked as pledged" : "Marked as confirmed");
  }

  async function del(id: number) {
    if (!confirm("Delete this donation record?")) return;
    await api.delete(`/api/donations/${id}`);
    qc.invalidateQueries({ queryKey: ["admin", "donations"] });
    setMsg("Deleted");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">Donations</h2>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-navy/55">Total pledged</p>
          <p className="font-serif text-2xl font-semibold text-gold tabular-nums">
            GHS {total.toFixed(2)}
          </p>
        </div>
      </div>

      {isLoading && <p className="text-sm text-navy/60">Loading…</p>}
      {!isLoading && donations.length === 0 && (
        <div className="glass rounded-3xl p-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-navy/5 flex items-center justify-center text-navy/40">
            <Icon name="heart" className="w-6 h-6" />
          </div>
          <p className="text-sm text-navy/60 mt-3">No donations yet.</p>
        </div>
      )}

      <ul className="space-y-3">
        {donations.map((d: any) => (
          <li key={d.id} className="rounded-2xl border border-navy/[0.06] bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-navy">{d.donor_name}</p>
                <p className="text-xs text-navy/55">
                  {d.phone || "—"} {d.email ? `· ${d.email}` : ""}
                </p>
                <p className="text-[11px] text-navy/45 mt-0.5">
                  {new Date(d.created_at).toLocaleString("en-GB", {
                    day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
                  })}
                  {" · "}{d.method || "—"}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-serif text-xl font-semibold text-navy tabular-nums">
                  GHS {d.grand_total.toFixed(2)}
                </p>
                <span
                  className={`inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 ${
                    d.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : "bg-gold/15 text-gold"
                  }`}
                >
                  {d.status}
                </span>
              </div>
            </div>

            <div className="mt-3 text-xs text-navy/70 space-y-0.5">
              {d.items?.map((i: any, idx: number) => (
                <div key={idx} className="flex justify-between">
                  <span>{i.item}</span>
                  <span className="tabular-nums">GHS {Number(i.amount).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {d.note && (
              <p className="text-xs text-navy/60 mt-2 italic border-l-2 border-gold/40 pl-2">
                "{d.note}"
              </p>
            )}

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => toggleStatus(d)}
                className="text-xs text-navy/70 underline-offset-2 hover:underline"
              >
                {d.status === "confirmed" ? "Mark as pledged" : "Mark as confirmed"}
              </button>
              <button
                onClick={() => del(d.id)}
                className="text-xs text-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}