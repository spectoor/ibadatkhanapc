import type { Metadata } from "next";
import EventCard from "@/components/events/EventCard";
import { getEvents } from "@/lib/events";

export const revalidate = 600;

const title = "Événements de l'Ibadat Khana de Plateau Caillou";
const description = "Photos et récits des événements de l'Ibadat Khana et de la Madressah de Plateau Caillou, à Saint-Paul, La Réunion.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/evenements' },
  openGraph: {
    title,
    description,
    url: '/evenements',
    siteName: 'Ibadat Khana Noor-e-Habibia',
    locale: 'fr_FR',
    type: 'website',
    images: ['/ibadat.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/ibadat.jpg'] },
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="min-h-screen bg-stone-50">
      <section className="bg-deep-green pt-40 pb-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Nos <span className="text-gold">événements</span>
          </h1>
        </div>
      </section>

      <section className="py-16" aria-label="Liste des événements">
        <div className="container mx-auto px-4">
          {events.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event) => <EventCard key={event.slug} event={event} />)}
            </div>
          ) : (
            <p className="text-center text-lg text-slate-600">Aucun événement publié pour le moment.</p>
          )}
        </div>
      </section>
    </div>
  );
}
