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
];

export default function SideDrawer({
  open, onClose,
}: { open: boolean; onClose: () => void }) {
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

  const isAdmin = localStorage.getItem("role") === "admin";

  return (
    <>
      {/* backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[70] bg-navy/60 backdrop-blur-sm transition-opacity duration-300
          ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        aria-hidden="true"
      />

      {/* panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed top-0 right-0 bottom-0 z-[80] w-[85%] max-w-sm bg-cream shadow-2xl
          transition-transform duration-300 ease-out flex flex-col
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* header */}
        <div className="relative bg-navy text-cream px-6 pt-6 pb-7">
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center
                       text-cream/80 hover:text-gold hover:bg-white/5 transition
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>

          <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light/90">
            In Loving Memory
          </p>
          <h2 className="font-serif text-2xl mt-1 leading-tight">Aunty Bee</h2>
          <p className="text-cream/60 text-xs mt-1">1930 – 2026</p>
          <div className="h-px bg-gradient-to-r from-gold/60 via-gold/30 to-transparent mt-4" />
        </div>

        {/* nav list */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="px-3">
            {primary.map((it) => {
              const active =
                it.to === "/" ? location.pathname === "/" : location.pathname.startsWith(it.to);
              return (
                <li key={it.to}>
                  <Link
                    to={it.to}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50
                      ${active
                        ? "bg-gold/15 text-navy font-semibold"
                        : "text-navy/75 hover:bg-navy/5 hover:text-navy"}`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center
                        ${active ? "bg-gold/25 text-gold" : "bg-navy/5 text-navy/60"}`}
                    >
                      <Icon name={it.icon} className="w-[18px] h-[18px]" />
                    </span>
                    {it.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="px-6 my-4">
            <div className="h-px bg-navy/10" />
            <p className="text-[10px] uppercase tracking-[0.22em] text-navy/45 mt-4 mb-1">
              More
            </p>
          </div>

          <ul className="px-3">
            {secondary.map((it) => {
              const active = location.pathname.startsWith(it.to);
              return (
                <li key={it.to}>
                  <Link
                    to={it.to}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50
                      ${active
                        ? "bg-gold/15 text-navy font-semibold"
                        : "text-navy/75 hover:bg-navy/5 hover:text-navy"}`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center
                        ${active ? "bg-gold/25 text-gold" : "bg-navy/5 text-navy/60"}`}
                    >
                      <Icon name={it.icon} className="w-[18px] h-[18px]" />
                    </span>
                    {it.label}
                  </Link>
                </li>
              );
            })}

            {isAdmin && (
              <li>
                <Link
                  to="/admin"
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50
                    ${location.pathname.startsWith("/admin")
                      ? "bg-gold/15 text-navy font-semibold"
                      : "text-navy/75 hover:bg-navy/5 hover:text-navy"}`}
                >
                  <span className="w-9 h-9 rounded-full bg-navy/5 text-navy/60 flex items-center justify-center">
                    <Icon name="shield" className="w-[18px] h-[18px]" />
                  </span>
                  Admin
                </Link>
              </li>
            )}
          </ul>
        </nav>

        {/* footer */}
        <div className="px-6 py-5 border-t border-navy/10">
          <p className="text-xs text-navy/50 text-center font-serif italic">
            “A life well lived, a legacy that will forever remain.”
          </p>
        </div>
      </aside>
    </>
  );
}
