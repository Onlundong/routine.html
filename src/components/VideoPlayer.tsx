import { toEmbedUrl } from "@/lib/video";

/** 반응형 16:9 임베드. 유튜브/비메오 URL만 허용 */
export default function VideoPlayer({ url, title }: { url: string; title: string }) {
  const src = toEmbedUrl(url);
  if (!src) return null;
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-charcoal">
      <iframe
        src={src}
        title={title}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
