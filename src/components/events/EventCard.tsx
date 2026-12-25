import Link from "next/link";
import Image from "next/image";
import { formatEventDate, type SiteEvent } from "@/lib/events";

export default function EventCard({ event }: { event: SiteEvent }) {
  const { slug, title, date, description, photos } = event;

  return (
    <Link
      href={`/evenements/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
    >
      <div className="aspect-video relative overflow-hidden bg-deep-green/90">
        {photos.length > 0 && (
          <Image
            src={photos[0].src}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}
      </div>
      <div className="p-8 text-left">
        {date && (
          <p className="text-sm font-semibold text-deep-green/85 mb-2">
            <time dateTime={date}>{formatEventDate(date)}</time>
          </p>
        )}
        <h3 className="text-2xl font-bold text-slate-900 mb-3 wrap-break-word">{title}</h3>
        {description && <p className="text-base text-slate-600 line-clamp-3">{description}</p>}
      </div>
    </Link>
  );
}
