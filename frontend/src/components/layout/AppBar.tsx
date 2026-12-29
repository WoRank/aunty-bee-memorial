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
    <header className="sticky top-0 z-30 bg-navy/95 backdrop-blur text-cream border-b border-gold/25">
      <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-3">
        <button
          type="button"
          onClick={openMenu}
          aria-label="Open menu"
          className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-cream/85 hover:text-gold hover:bg-white/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
        >
          <Icon name="menu" className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-[17px] leading-tight truncate">{title}</h1>
          {subtitle && (
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light/85 truncate">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {name && (
            <span className="hidden sm:inline text-[11px] text-cream/55 truncate max-w-[120px]">
              {name}
            </span>
          )}
          <button
            type="button"
            onClick={() => { clearSession(); navigate("/guest"); }}
            className="text-[11px] uppercase tracking-[0.14em] text-cream/70 hover:text-gold-light underline-offset-4 hover:underline transition px-2 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          >
            Leave
          </button>
        </div>
      </div>
    </header>
  );
}
