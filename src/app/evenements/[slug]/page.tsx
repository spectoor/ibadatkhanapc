import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoCarousel from "@/components/events/PhotoCarousel";
import { formatEventDate, getEvent } from "@/lib/events";

export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

// Les pages sont générées à la première visite, puis mises en cache.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).slug);
  if (!event) notFound();

  const { slug, title, date } = event;
  const summary = event.description.replace(/\s+/g, ' ');
  const description = summary.length > 160
    ? `${summary.slice(0, 159).trimEnd()}…`
    : summary || `${title}${date ? `, ${formatEventDate(date)}` : ''} : photos de l'événement à l'Ibadat Khana de Plateau Caillou.`;
  const images = [event.photos[0]?.src ?? '/ibadat.jpg'];

  return {
    title,
    description,
    alternates: { canonical: `/evenements/${slug}` },
    openGraph: {
      title,
      description,
      url: `/evenements/${slug}`,
      siteName: 'Ibadat Khana Noor-e-Habibia',
      locale: 'fr_FR',
      type: 'article',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function EventPage({ params }: Props) {
  const event = await getEvent((await params).slug);
  if (!event) notFound();

  const { title, date, description, photos } = event;

  return (
    <div className="min-h-screen bg-stone-50">
      <section className="bg-deep-green pt-40 pb-16 text-center">
        <div className="container mx-auto px-4 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight wrap-break-word">{title}</h1>
          {date && (
            <p className="text-xl text-amber-100">
              <time dateTime={date}>{formatEventDate(date)}</time>
            </p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto space-y-12">
          {description && (
            <p className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed whitespace-pre-line wrap-break-word">
              {description}
            </p>
          )}
          {photos.length > 0 && <PhotoCarousel photos={photos} title={title} />}
          <p className="text-center">
            <Link href="/evenements" className="text-deep-green font-semibold underline">
              Tous les événements
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
