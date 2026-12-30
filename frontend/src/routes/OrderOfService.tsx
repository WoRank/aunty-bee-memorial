import AppBar from "../components/layout/AppBar";

const sections = [
  { order: "01", title: "Opening Prayer", content: "Minister" },
  { order: "02", title: "Hymn", content: "No. ___" },
  { order: "03", title: "Scripture Reading", content: "Psalm 23 · John 14:1–6" },
  { order: "04", title: "Tribute by Children", content: "Family" },
  { order: "05", title: "Tribute by Grandchildren", content: "Grandchildren" },
  { order: "06", title: "Tribute by the Church", content: "Presbyterian Church, Nungua" },
  { order: "07", title: "Tribute by Women's Fellowship", content: "Women's Fellowship" },
  { order: "08", title: "Sermon", content: "Minister" },
  { order: "09", title: "Hymn", content: "No. ___" },
  { order: "10", title: "Closing Prayer & Benediction", content: "Minister" },
];

export default function OrderOfService() {
  return (
    <>
      <AppBar title="Order of Service" subtitle="Burial & Funeral" />
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32">

        <div className="glass rounded-3xl p-6 mb-6 text-center animate-fade-up">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Friday, 29 January 2027 · 9:00
          </p>
          <h2 className="font-serif text-2xl font-semibold text-navy mt-2 leading-tight">
            Burial & Funeral Service
          </h2>
          <p className="text-sm text-navy/65 mt-1">PCG Zimmermann Memorial, Nungua</p>
        </div>

        <ol className="space-y-2.5">
          {sections.map((s, i) => (
            <li
              key={s.order}
              className={`ui-card p-4 flex gap-4 items-start animate-fade-up stagger-${(i % 6) + 1}`}
            >
              <span className="shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-navy to-navy-soft text-cream flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <span className="font-serif text-sm">{s.order}</span>
              </span>
              <div className="min-w-0 flex-1 pt-1">
                <p className="font-semibold text-navy text-[15px]">{s.title}</p>
                <p className="text-sm text-navy/60 mt-0.5">{s.content}</p>
              </div>
            </li>
          ))}
        </ol>

        <a
          href="/order-of-service.pdf"
          target="_blank"
          rel="noreferrer"
          className="ui-btn-primary w-full mt-6"
        >
          Download full booklet (PDF)
        </a>
      </main>
    </>
  );
}
