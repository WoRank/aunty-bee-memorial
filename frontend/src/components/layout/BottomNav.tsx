import { NavLink, useLocation } from "react-router-dom";
import Icon from "../ui/Icon";

const tabs = [
  { to: "/", label: "Home", icon: "home" as const },
  { to: "/service", label: "Service", icon: "calendar" as const },
  { to: "/tributes", label: "Tributes", icon: "book" as const },
  { to: "/biography", label: "Life", icon: "dove" as const },
  { to: "/rsvp", label: "RSVP", icon: "pen" as const },
];

export default function BottomNav() {
  const location = useLocation();
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) =>
      t.to === "/" ? location.pathname === "/" : location.pathname.startsWith(t.to)
    )
  );

  return (
    <nav
      aria-label="Primary"
      className="fixed left-0 right-0 bottom-0 z-[60] bg-white/98 backdrop-blur-xl border-t border-navy/10 shadow-[0_-8px_28px_-12px_rgba(20,33,61,0.25)]"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 0px)" }}
    >
      <div
        className="absolute top-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-300 ease-out"
        style={{
          width: `${100 / tabs.length}%`,
          left: `${(activeIndex * 100) / tabs.length}%`,
        }}
      />

      <ul className="max-w-2xl mx-auto grid grid-cols-5">
        {tabs.map((t) => (
          <li key={t.to}>
            <NavLink
              to={t.to}
              end={t.to === "/"}
              className={({ isActive }) =>
                `group relative flex flex-col items-center justify-center gap-1
                 py-2.5 px-1 min-h-[58px]
                 text-[10px] tracking-[0.08em] uppercase transition-colors duration-200
                 ${isActive ? "text-gold" : "text-navy/55 hover:text-navy"}`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center w-10 h-7 rounded-full transition-all duration-200
                      ${isActive ? "bg-gold/15 scale-105" : "group-hover:bg-navy/5"}`}
                  >
                    <Icon
                      name={t.icon}
                      className="w-[19px] h-[19px]"
                      strokeWidth={isActive ? 2.1 : 1.5}
                    />
                  </span>
                  <span className={isActive ? "font-semibold" : "font-medium"}>
                    {t.label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
