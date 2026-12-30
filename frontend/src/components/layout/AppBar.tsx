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
    <header className="sticky top-0 z-30 px-3 pt-3 pointer-events-none">
      <div className="glass rounded-2xl max-w-2xl mx-auto px-2 h-14 flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={openMenu}
          aria-label="Open menu"
          className="w-10 h-10 rounded-xl flex items-center justify-center text-navy/70 hover:bg-navy/5 hover:text-navy transition-colors"
        >
          <Icon name="menu" className="w-5 h-5" strokeWidth={1.7} />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-[17px] font-semibold text-navy leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[9px] uppercase tracking-[0.18em] text-gold font-medium truncate">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {name && (
            <span className="hidden sm:inline text-[11px] text-navy/55 truncate max-w-[110px] mr-1">
              {name}
            </span>
          )}
          <button
            type="button"
            onClick={() => { clearSession(); navigate("/guest"); }}
            className="text-[11px] uppercase tracking-[0.12em] text-navy/65 hover:text-navy px-3 py-2 rounded-xl hover:bg-navy/5 transition-colors"
          >
            Leave
          </button>
        </div>
      </div>
    </header>
  );
}
