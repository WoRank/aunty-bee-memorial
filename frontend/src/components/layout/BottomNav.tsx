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
    <div
      className="fixed left-0 right-0 bottom-0 z-[60] px-3 pb-3 pointer-events-none"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 12px)" }}
    >
      <nav
        aria-label="Primary"
        className="relative max-w-md mx-auto glass rounded-3xl pointer-events-auto overflow-hidden"
      >
        <div
          className="absolute top-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-300 ease-out"
          style={{
            width: `${100 / tabs.length}%`,
            left: `${(activeIndex * 100) / tabs.length}%`,
          }}
        />

        <ul className="grid grid-cols-5">
          {tabs.map((t) => (
            <li key={t.to}>
              <NavLink
                to={t.to}
                end={t.to === "/"}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 min-h-[58px]
                   text-[10px] font-medium tracking-wide transition-all duration-200
                   ${isActive ? "text-navy" : "text-navy/55 hover:text-navy/80"}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex items-center justify-center w-9 h-7 rounded-xl transition-all duration-300
                        ${isActive
                          ? "bg-gradient-to-b from-navy to-navy-soft text-cream shadow-[0_2px_8px_-2px_rgba(20,33,61,0.5)]"
                          : ""}`}
                    >
                      <Icon
                        name={t.icon}
                        className="w-[18px] h-[18px]"
                        strokeWidth={isActive ? 2 : 1.6}
                      />
                    </span>
                    <span className={isActive ? "font-semibold" : ""}>{t.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
