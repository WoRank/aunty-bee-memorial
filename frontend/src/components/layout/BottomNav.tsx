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
      className="fixed left-0 right-0 bottom-0 z-[60] bg-white border-t border-navy/10 shadow-[0_-4px_20px_-8px_rgba(20,33,61,0.15)]"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        // fallback for older browsers that don't support env()
        paddingBottom: "max(env(safe-area-inset-bottom, 0px), 0px)",
      }}
    >
      {/* sliding gold indicator */}
      <div
        className="absolute top-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-300 ease-out"
        style={{
          width: `${100 / tabs.length}%`,
          left: `${(activeIndex * 100) / tabs.length}%`,
        }}
      />

      <ul className="grid grid-cols-5 w-full">
        {tabs.map((t) => (
          <li key={t.to} className="min-w-0">
            <NavLink
              to={t.to}
              end={t.to === "/"}
              className={({ isActive }) =>
                `group relative flex flex-col items-center justify-center gap-0.5
                 w-full py-2.5 px-1
                 text-[10px] tracking-[0.06em] uppercase transition-colors duration-200
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-inset
                 ${isActive ? "text-gold" : "text-navy/55 hover:text-navy"}`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center w-8 h-7 rounded-full transition-all duration-200
                      ${isActive ? "bg-gold/15" : "group-hover:bg-navy/5"}`}
                  >
                    <Icon
                      name={t.icon}
                      className="w-[18px] h-[18px]"
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                  </span>
                  <span className={`truncate max-w-full ${isActive ? "font-semibold" : "font-medium"}`}>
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
