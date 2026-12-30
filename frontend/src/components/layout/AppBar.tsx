import { useNavigate } from "react-router-dom";
import { clearSession } from "../../lib/api";
import { useMenu } from "../../lib/MenuContext";
import Icon from "../ui/Icon";

export default function AppBar({
  title, subtitle,
}: { title: string; subtitle?: string }) {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  const { openMenu } = useMenu();

  return (
    <header className="sticky top-0 z-30 bg-navy text-cream border-b border-gold/20 shadow-[0_2px_12px_-4px_rgba(20,33,61,0.35)]">
      <div className="max-w-2xl mx-auto px-3 h-16 flex items-center gap-2">
        <button
          type="button"
          onClick={openMenu}
          aria-label="Open menu"
          className="w-11 h-11 rounded-full flex items-center justify-center
                     text-cream/90 hover:text-gold hover:bg-white/10 transition
                     active:scale-95"
        >
          <Icon name="menu" className="w-5 h-5" strokeWidth={1.8} />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-[18px] leading-tight truncate">{title}</h1>
          {subtitle && (
            <p className="text-[9px] uppercase tracking-[0.22em] text-gold-light/90 truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {name && (
            <span className="hidden sm:inline text-[11px] text-cream/60 truncate max-w-[110px] mr-2">
              {name}
            </span>
          )}
          <button
            type="button"
            onClick={() => { clearSession(); navigate("/guest"); }}
            className="text-[11px] uppercase tracking-[0.14em] text-cream/80 hover:text-gold-light
                       px-3 py-2 rounded-lg hover:bg-white/5 transition active:scale-95"
          >
            Leave
          </button>
        </div>
      </div>
    </header>
  );
}
