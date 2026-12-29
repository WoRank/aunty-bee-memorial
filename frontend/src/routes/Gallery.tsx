import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";
import { api } from "../lib/api";

type Photo = { id: number; url: string; thumb_url: string | null; caption: string | null; album: string };

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const absUrl = (u: string) => (u.startsWith("http") ? u : `${API}${u}`);

export default function Gallery() {
  const qc = useQueryClient();
  const role = localStorage.getItem("role") || "guest";
  const canUpload = role === "family" || role === "admin";
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["gallery", "public"],
    queryFn: async () => (await api.get<Photo[]>("/api/gallery?album=public")).data,
  });

  async function upload(file: File) {
    setBusy(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("caption", caption);
    fd.append("album", "public");
    try {
      await api.post("/api/gallery", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setCaption("");
      qc.invalidateQueries({ queryKey: ["gallery"] });
    } finally { setBusy(false); }
  }

  return (
    <>
      <AppBar title="Gallery" subtitle="Treasured moments" />
      <main className="max-w-2xl mx-auto px-5 py-6 pb-28">
        {canUpload && (
          <div className="card p-5 mb-6">
            <p className="label-caps mb-2">Add a photo</p>
            <div className="flex flex-col gap-3">
              <input value={caption} onChange={(e) => setCaption(e.target.value)} className="input" placeholder="Caption (optional)" />
              <label className="btn-ghost cursor-pointer text-xs">
                <Icon name="image" className="w-4 h-4" />
                {busy ? "Uploading…" : "Choose image"}
                <input type="file" accept="image/*" className="hidden" disabled={busy}
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
              </label>
            </div>
          </div>
        )}

        {isLoading && <p className="text-navy/60">Loading…</p>}
        {data && data.length === 0 && (
          <div className="card p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-navy/5 flex items-center justify-center text-navy/40">
              <Icon name="image" className="w-7 h-7" />
            </div>
            <h2 className="display text-2xl mt-5">Photos coming soon</h2>
            <p className="text-sm text-navy/60 mt-2 max-w-xs mx-auto leading-relaxed">
              The family is preparing a collection of treasured moments.
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {data?.map((p) => (
            <figure key={p.id} className="group relative rounded-2xl overflow-hidden bg-white border border-navy/10 shadow-[0_2px_8px_-2px_rgba(20,33,61,0.08)] hover:shadow-[0_8px_24px_-8px_rgba(20,33,61,0.25)] transition-shadow duration-300">
              <button type="button" onClick={() => setLightbox(p)} className="block w-full aspect-[4/5] overflow-hidden focus:outline-none">
                <img src={absUrl(p.thumb_url ?? p.url)} alt={p.caption ?? "Memorial photo"} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              {p.caption && (
                <figcaption className="absolute bottom-0 left-0 right-0 p-3 text-cream text-xs leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </main>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-sm flex flex-col items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-cream flex items-center justify-center hover:bg-white/20 transition" onClick={() => setLightbox(null)} aria-label="Close">
            <Icon name="close" className="w-5 h-5" />
          </button>
          <img src={absUrl(lightbox.url)} alt={lightbox.caption ?? "Memorial photo"} className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
          {lightbox.caption && <p className="text-cream/90 text-sm mt-4 text-center max-w-lg" onClick={(e) => e.stopPropagation()}>{lightbox.caption}</p>}
        </div>
      )}
    </>
  );
}
