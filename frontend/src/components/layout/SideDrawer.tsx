import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../ui/Icon";

type Item = { to: string; label: string; icon: Parameters<typeof Icon>[0]["name"] };

const primary: Item[] = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/service", label: "Service", icon: "calendar" },
  { to: "/tributes", label: "Tributes", icon: "book" },
  { to: "/biography", label: "Life & Times", icon: "dove" },
  { to: "/rsvp", label: "RSVP", icon: "pen" },
];

const secondary: Item[] = [
  { to: "/order-of-service", label: "Order of Service", icon: "scroll" },
  { to: "/location", label: "Location", icon: "pin" },
  { to: "/gallery", label: "Gallery", icon: "image" },
  { to: "/condolences", label: "Condolences", icon: "heart" },
  { to: "/announcements", label: "Announcements", icon: "share" },
  { to: "/live", label: "Live Stream", icon: "dove" },
  { to: "/donate", label: "Support the Family", icon: "heart" },
];

export default function SideDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation();

  useEffect(() => { onClose(); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isAdmin = localStorage.getItem("role") === "admin";

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-[70] bg-navy/60 backdrop-blur-md" aria-hidden="true" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed top-0 right-0 bottom-0 z-[80] w-[85%] max-w-sm bg-cream shadow-[-24px_0_80px_-20px_rgba(20,33,61,0.5)] flex flex-col animate-fade-up"
      >
        {/* Header */}
        <div className="relative bg-navy text-cream px-6 pt-6 pb-7 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold/20 blur-[80px]" />
          <div className="relative">
            <button onClick={onClose} aria-label="Close menu"
              className="absolute top-0 right-0 w-10 h-10 rounded-xl flex items-center justify-center text-cream/80 hover:text-gold hover:bg-white/10 transition">
              <Icon name="close" className="w-5 h-5" />
            </button>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light/85">
              In Loving Memory
            </p>
            <h2 className="font-serif text-2xl font-semibold mt-1.5 leading-tight">Aunty Bee</h2>
            <p className="text-cream/55 text-xs mt-1">1930 – 2026</p>
            <div className="h-px bg-gradient-to-r from-gold/60 via-gold/30 to-transparent mt-4" />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="px-3 space-y-0.5">
            {primary.map((it) => {
              const active = it.to === "/" ? location.pathname === "/" : location.pathname.startsWith(it.to);
              return (
                <li key={it.to}>
                  <Link to={it.to}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition
                      ${active
                        ? "bg-gradient-to-r from-gold/15 to-transparent text-navy font-semibold border border-gold/20"
                        : "text-navy/75 hover:bg-navy/5"}`}>
                    <span className={`w-10 h-10 rounded-2xl flex items-center justify-center
                      ${active
                        ? "bg-gradient-to-br from-navy to-navy-soft text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        : "bg-navy/5 text-navy/60"}`}>
                      <Icon name={it.icon} className="w-[18px] h-[18px]" />
                    </span>
                    {it.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="px-6 my-4">
            <div className="ui-separator" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-navy/45 mt-4 mb-2">More</p>
          </div>

          <ul className="px-3 space-y-0.5">
            {secondary.map((it) => {
              const active = location.pathname.startsWith(it.to);
              return (
                <li key={it.to}>
                  <Link to={it.to}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition
                      ${active
                        ? "bg-gradient-to-r from-gold/15 to-transparent text-navy font-semibold border border-gold/20"
                        : "text-navy/75 hover:bg-navy/5"}`}>
                    <span className={`w-10 h-10 rounded-2xl flex items-center justify-center
                      ${active
                        ? "bg-gradient-to-br from-navy to-navy-soft text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        : "bg-navy/5 text-navy/60"}`}>
                      <Icon name={it.icon} className="w-[18px] h-[18px]" />
                    </span>
                    {it.label}
                  </Link>
                </li>
              );
            })}

            {isAdmin && (
              <li>
                <Link to="/admin"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition
                    ${location.pathname.startsWith("/admin")
                      ? "bg-gradient-to-r from-gold/15 to-transparent text-navy font-semibold border border-gold/20"
                      : "text-navy/75 hover:bg-navy/5"}`}>
                  <span className="w-10 h-10 rounded-2xl bg-navy/5 text-navy/60 flex items-center justify-center">
                    <Icon name="shield" className="w-[18px] h-[18px]" />
                  </span>
                  Admin
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="px-6 py-5 border-t border-navy/10">
          <p className="text-xs text-navy/50 text-center font-serif italic">
            “A life well lived, a legacy that will forever remain.”
          </p>
        </div>
      </aside>
    </>
  );
}
