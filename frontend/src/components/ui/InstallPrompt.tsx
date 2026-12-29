import { useEffect, useState } from "react";

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<any>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => { e.preventDefault(); setDeferred(e); setVisible(true); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!visible || !deferred) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 card p-4 flex items-center gap-3">
      <div className="flex-1">
        <p className="text-sm font-medium text-navy">Install Aunty Bee Memorial</p>
        <p className="text-xs text-navy/60">Add to home screen for quick access</p>
      </div>
      <button
        onClick={async () => { deferred.prompt(); const r = await deferred.userChoice; if (r.outcome === "accepted") setVisible(false); }}
        className="btn-primary text-xs px-3 py-2"
      >
        Install
      </button>
      <button onClick={() => setVisible(false)} className="text-navy/50 text-xs px-2">
        Later
      </button>
    </div>
  );
}
