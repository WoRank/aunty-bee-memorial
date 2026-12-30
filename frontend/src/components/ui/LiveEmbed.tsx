type Props = {
  url: string;
  title?: string;
};

function getYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([\w-]+)/,
    /(?:youtu\.be\/)([\w-]+)/,
    /(?:youtube\.com\/live\/)([\w-]+)/,
    /(?:youtube\.com\/embed\/)([\w-]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

export default function LiveEmbed({ url, title }: Props) {
  if (!url) {
    return (
      <div className="aspect-video rounded-3xl bg-navy flex items-center justify-center text-cream/70 text-sm">
        No stream URL configured
      </div>
    );
  }

  const ytId = getYouTubeId(url);

  if (ytId) {
    return (
      <div className="aspect-video rounded-3xl overflow-hidden shadow-[0_24px_80px_-32px_rgba(20,33,61,0.5)] border border-navy/10">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
          title={title ?? "Live stream"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  if (url.includes("facebook.com")) {
    return (
      <div className="aspect-video rounded-3xl overflow-hidden shadow-[0_24px_80px_-32px_rgba(20,33,61,0.5)] border border-navy/10">
        <iframe
          className="w-full h-full"
          src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`}
          title={title ?? "Live stream"}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="aspect-video rounded-3xl overflow-hidden bg-navy border border-navy/10 flex flex-col items-center justify-center text-cream p-6 text-center">
      <p className="font-serif text-lg mb-2">{title ?? "Live Stream"}</p>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="text-gold underline underline-offset-4 text-sm"
      >
        Open stream in new tab
      </a>
    </div>
  );
}
