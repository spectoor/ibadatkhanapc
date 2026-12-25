import Link from 'next/link';
import Image from 'next/image';
import PrayerTimes from "@/components/home/PrayerTimes";
import SocialFeed from "@/components/home/SocialFeed";
import EventCard from "@/components/events/EventCard";
import JsonLd from "@/components/seo/JsonLd";
import {facebookUrl} from "@/lib/config";
import {getEvents, type SiteEvent} from "@/lib/events";
import {getMagribhTime} from "@/lib/prayer";
import {homeFaq, homeJsonLd} from "@/lib/seo";

// Régénère la page chaque heure pour que l'heure de Magribh reste à jour dans le HTML servi.
export const revalidate = 3600;

export default async function Home() {
  // Si Drive ne répond pas, la section est masquée : le reste de l'accueil doit rester à jour.
  const latestEvents = await getEvents()
    .then((events) => events.slice(0, 3))
    .catch((error): SiteEvent[] => {
      console.error(error);
      return [];
    });

  return (
    <div className="min-h-screen bg-stone-50">
      <JsonLd data={homeJsonLd} />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-deep-green/90 via-deep-green/85 to-deep-green/90 z-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeInUp">
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-tight tracking-tight">
              Bienvenue à<br />
              <span className="text-gold">l&apos;Ibadat Khana</span><br />
              de Plateau Caillou
            </h1>

            <p className="text-xl md:text-2xl text-amber-100 max-w-2xl mx-auto">
              Un lieu de culte, d&apos;enseignement et de fraternité à Saint-Paul
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeInLeft">
              <div className="space-y-2">
                <p className="text-deep-green/85 font-bold uppercase tracking-wider text-md">L'Ibadat Khana</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  Une proximit&eacute; cultuelle et culturelle
                </h2>
              </div>

              <p className="text-lg text-slate-600 leading-relaxed">
                L’Association Musulmane Sunnite de Plateau Caillou (AMSPC) gère l’Ibadat Khana pour la pratique et l’enseignement de l’islam dans les hauts de Saint Paul à Plateau Caillou.
                C’est ainsi qu’une partie de la communauté éloignée du Centre Ville a trouvé en ce lieu, un centre spirituel qui est devenu le cœur de leur quotidien dans ce quartier en plein développement.
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                Son objectif principal est de fournir un espace aux prières en congrégation, un enseignement pour notre génération future et une solidarité pour la communauté musulmane locale.
              </p>

              <div className="pt-4">
                <Link
                  href={facebookUrl}
                  className="inline-flex items-center space-x-2 text-deep-green/80 hover:text-deep-green font-semibold group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Notre actualité</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="relative h-96 md:h-125 rounded-2xl overflow-hidden shadow-2xl animate-fadeInRight">
              <Image
                src="/ibadat.jpg"
                alt="Ibadat Khana Noor-e-Habibia de Plateau Caillou à Saint-Paul, La Réunion - Lieu de prière et d'enseignement islamique"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Madressah Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-125 rounded-2xl overflow-hidden shadow-2xl animate-fadeInRight">
              <Image
                src="/madressah.jpg"
                alt="Madressah de Plateau Caillou - École coranique pour l'enseignement du Coran et des sciences islamiques aux enfants et adolescents"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="space-y-6 animate-fadeInLeft">
              <div className="space-y-2">
                <p className="text-deep-green/85 font-bold uppercase tracking-wider text-md">L'ibadat khana</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  La Madressah
                </h2>
              </div>

              <p className="text-lg text-slate-600 leading-relaxed">
                La Madressah de Plateau Caillou est une école coranique dédiée à l’enseignement religieux et spirituel des jeunes musulmans de la communauté. Son objectif est de transmettre les valeurs et principes de l’Islam tout en offrant une formation de qualité basée sur le respect des enseignements du Coran et de la Sunna.
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                La Madressah propose des cours sur la récitation et la mémorisation du Coran, l’étude des hadiths, ainsi que l’apprentissage des bases du fiqh (jurisprudence islamique), des ‘aqaïd (croyances islamiques) et de la Sirah (vie du Prophète, Paix et bénédictions sur lui). Elle s’engage également à enseigner des valeurs éthiques et morales importantes pour former des individus responsables et respectueux de leur foi, tout en étant ancrés dans leur société.
              </p>

              <div className="pt-4">
                <Link
                  href="/madressah"
                  className="inline-flex items-center space-x-2 text-deep-green/80 hover:text-deep-green font-semibold group"
                >
                  <span>Découvrir la Madressah</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PrayerTimes initialMagribh={getMagribhTime()} />

      {/* Vie de la communauté : événements et actualité */}
      <section className="py-12 bg-white">
        <p className="container mx-auto px-4 mb-4 text-center text-deep-green/85 font-bold uppercase tracking-wider text-md">Vie de la communauté</p>

        {latestEvents.length > 0 && (
          <div className="container mx-auto px-4 mb-16">
            <h2 className="mb-12 text-center text-4xl md:text-5xl font-bold text-slate-900">Nos événements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestEvents.map((event) => <EventCard key={event.slug} event={event} />)}
            </div>
            <p className="mt-10 text-center">
              <Link href="/evenements" className="text-deep-green font-semibold underline">Tous les événements</Link>
            </p>
          </div>
        )}

        <h2 className="px-4 text-center text-4xl md:text-5xl font-bold text-slate-900">Suivez notre actualité</h2>
        <div className="mt-12 text-center text-sm text-slate-500">
          <SocialFeed />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-white" aria-label="Questions fréquentes">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10 space-y-3">
              <p className="text-deep-green/85 font-bold uppercase tracking-wider text-md">Informations</p>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Questions fréquentes</h2>
            </div>
            <dl className="space-y-6">
              {homeFaq.map(({ question, answer, link }) => (
                <div key={question} className="bg-stone-50 rounded-xl p-6 border border-stone-200">
                  <dt className="text-lg font-semibold text-slate-900 mb-2">{question}</dt>
                  <dd className="text-slate-600 leading-relaxed">
                    {answer}
                    {link && (
                      <>
                        {' '}
                        <Link
                          href={link.href}
                          className="text-deep-green font-medium underline"
                          {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          {link.label}
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Dons Section */}
      <section className="py-12 bg-linear-to-br from-slate-50 to-amber-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <p className="text-deep-green/85 font-bold uppercase tracking-wider text-md">Dons</p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Soutenez notre association</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mx-auto">
            {/* Dons Ibadat */}
              <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <Link href={'https://www.helloasso.com/associations/association-musulmane-sunnite-de-plateau-caillou/collectes/recolte-de-don'} target="_blank" rel="noopener noreferrer">
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src="/dons-ibadat.jpg"
                      alt="Faire un don pour soutenir l'Ibadat Khana de Plateau Caillou - Contribuez au fonctionnement de la mosquée"
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 bg-white">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">Dons à l'Ibadat Khana</h3>
                    <p className="text-slate-600">Nos dépenses augmentent et nos dons actuels ne couvrent pas encore tous nos besoins. Chaque don compte. Contribuez dès maintenant — par la grâce d’Allah, avançons ensemble.</p>
                  </div>
                </Link>
              </div>

            {/* Dons projets */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <Link href={'https://www.helloasso.com/associations/association-musulmane-sunnite-de-plateau-caillou/formulaires/1'} target="_blank" rel="noopener noreferrer">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src="/dons-projets.jpg"
                    alt="Financement des projets de rénovation et d'amélioration de l'Ibadat Khana et de la Madressah"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 bg-white">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Financement des projets</h3>
                  <p className="text-slate-600">Votre don aide à rénover, améliorer nos installations et maintenir les cours pour nos enfants et nos jeunes. Chaque contribution renforce notre communauté et préserve notre patrimoine religieux.</p>
                </div>
              </Link>
            </div>

            {/* Dons parrainage */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <Link href={'https://www.helloasso.com/associations/association-musulmane-sunnite-de-plateau-caillou/formulaires/3'} target="_blank" rel="noopener noreferrer">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src="/dons-parrainage.jpg"
                    alt="Parrainer un élève de la Madressah - Offrir l'accès à l'éducation islamique aux enfants"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 bg-white">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Parrainer un élève</h3>
                  <p className="text-slate-600">En parrainant un enfant, vous lui offrez l’opportunité d’accéder aux cours.</p>
                </div>
              </Link>
            </div>

            {/* Dons hifz */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <Link href={'https://www.helloasso.com/associations/association-musulmane-sunnite-de-plateau-caillou/formulaires/6'} target="_blank" rel="noopener noreferrer">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src="/dons-hifz.jpg"
                    alt="Soutenir la classe Hifz - Mémorisation du Coran pour former une génération de Huffaz"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 bg-white">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Soutenez la classe Hifz</h3>
                  <p className="text-slate-600">À travers la classe Hifz, nous œuvrons pour former une génération attachée au Coran. Soutenez cette mission essentielle et investissez dans l’avenir de la Oumma.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
