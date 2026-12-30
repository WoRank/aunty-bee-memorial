import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import Icon from "./Icon";

type Announcement = {
  id: number;
  title: string;
  body: string;
  published: boolean;
  created_at: string;
};

export default function AnnouncementBanner() {
  const { data = [] } = useQuery({
    queryKey: ["announcements", "public"],
    queryFn: async () => (await api.get<Announcement[]>("/api/announcements")).data,
    staleTime: 60_000,
  });

  const latest = data.filter((a) => a.published)[0];
  if (!latest) return null;

  return (
    <div className="mx-4 mt-4 animate-fade-up">
      <div className="relative rounded-2xl overflow-hidden border border-gold/30 bg-gradient-to-br from-gold/10 via-white to-white shadow-[0_8px_24px_-12px_rgba(184,145,47,0.35)] p-4">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gold to-gold-light" />
        <div className="flex items-start gap-3 pl-2">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            <Icon name="share" className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Announcement
              </span>
              <span className="w-1 h-1 rounded-full bg-gold/50" />
              <span className="text-[10px] text-navy/45">
                {new Date(latest.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
              </span>
            </div>
            <h3 className="font-serif text-base font-semibold text-navy leading-tight mt-0.5">
              {latest.title}
            </h3>
            <p className="text-sm text-navy/70 mt-1 leading-relaxed">
              {latest.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
