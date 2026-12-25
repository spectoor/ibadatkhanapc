import Link from "next/link";
import RegistrationForm from "@/components/madressah/RegistrationForm";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import {helloAssoUrl, madressahTimes} from "@/lib/config";
import {madressahFaq, madressahJsonLd} from "@/lib/seo";

export default function MadressahPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <JsonLd data={madressahJsonLd} />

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
              La <span className="text-gold">Madressah</span><br/>de Plateau Caillou
            </h1>

            <p className="text-xl md:text-2xl text-amber-100 max-w-2xl mx-auto">
              Pour les enfants et adolescents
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

      {/* L'enseignement */}
      <section className="pt-24 bg-white">
        <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-6">
          L&apos;enseignement
        </h2>
        <div className="prose prose-lg max-w-none text-darkGray/80">
          <p className="text-lg leading-relaxed mb-4">
            Notre Madressah offre un enseignement religieux de qualité aux enfants et adolescents de la communauté. Les cours sont dispensés dans le respect des traditions de l&apos;Islam sunnite.
            À travers un cadre bienveillant et structuré, la Madressah de Plateau Caillou est un lieu où les enfants et adolescents peuvent grandir dans leur foi, acquérir des connaissances religieuses profondes et s’intégrer harmonieusement dans leur communauté.
          </p>
          <div className="bg-lightGray rounded-lg pt-8">
            <h3 className="text-xl font-semibold text-gold mb-4">Programme d&apos;enseignement</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Apprentissage de la lecture du Coran (Tajwid)</li>
              <li>Mémorisation du Coran (Hifz)</li>
              <li>Bases de la foi islamique (Aqida)</li>
              <li>Pratiques religieuses (Fiqh)</li>
              <li>Histoire islamique</li>
              <li>Éthique et comportement (Akhlaq)</li>
            </ul>
          </div>
        </div>
        </div>
      </section>

      {/* L'imam */}
      <section className="pt-8 bg-white">
        <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-6">
          L&apos;Imam - Mw Ahmad Mamode
        </h2>
        <div className="text-darkGray/80">
          <p className="text-lg leading-relaxed mb-4">
            Nous avons l’honneur de vous présenter notre enseignant et Imam, un homme dont les valeurs et le parcours témoignent de son engagement profond dans l’enseignement et la transmission du savoir islamique.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            Notre enseignant a complété son Hifz à la Madressah Tanwirous Sibyâne de Saint-Paul en 2005 à l'âge de 15 ans. Après l'obtention de son bac ES en 2008, il a choisi de partir en Inde où il a étudié dans une institution prestigieuse, notamment à l'Université islamique de Falahé Daarain à Tadkeshwar, dans l'État du Gujarat en Inde, où il a approfondi ses connaissances en sciences islamiques de 2008 à 2014, en particulier dans les domaines du Qour'aan (Tadjweed et Qiraat), du Tafseer, des Ahaadiths, de la jurisprudence (Fiqh) et de la langue arabe et ourdou. Cette formation lui a permis de recevoir une éducation rigoureuse et de développer une expertise dans son domaine.
            Il a commencé sa mission à Plateau Caillou le 1er octobre 2015 en tant qu'enseignant et imam.
            Il a poursuivi et terminé parallèlement ses études à Riyadhoul Ouloum à Saint-Pierre de 2015 à 2017, où il a continué à affiner son savoir et sa compréhension des enseignements islamiques et des grands recueils de Ahaadiths (Boukhari, Mouslim…). Il fut en 2018 le premier diplômé de cet institut qui a ouvert ses portes en 2014 à Saint-Pierre.
          </p>
          <p className="text-lg leading-relaxed">
            Mw Ahmad Mamode a également complété son cursus de Qiraat Sab'ah (7 variantes de lecture du Qour'aan) en 2022.
            Fort de ces expériences, notre enseignant est un véritable atout pour notre communauté. Son dévouement à l'enseignement et sa capacité à transmettre les principes fondamentaux de notre foi avec sagesse et clarté font de lui un modèle pour nos élèves. Nous sommes heureux de l'avoir parmi nous pour guider nos jeunes générations sur le chemin du savoir et de la vertu.
            Qu'Allah lui accorde longévité, sincérité, humilité, constance et succès dans sa noble mission ! Amine !
          </p>
        </div>
        </div>
      </section>

      {/* Les horaires */}
      <section className="pt-8 bg-white">
        <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-6">
          Les horaires
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gold/10 rounded-lg p-6 border-l-4 border-gold">
            <h3 className="text-xl font-semibold text-darkGray mb-3">Cours réguliers</h3>
            <div className="text-darkGray/80 space-y-2">
              {
                madressahTimes.map(element => (<p key={element.days}><strong>{element.days}</strong>&nbsp;:&nbsp;{element.time}</p>))
              }
            </div>
          </div>
          <div className="bg-lightGray rounded-lg p-6">
            <h3 className="text-xl font-semibold text-darkGray mb-3">Cours vacances scolaires Décembre 2026</h3>
            <div className="text-darkGray/80 space-y-2">
              <p><strong>Lundi - Mardi - Mercredi - Jeudi</strong>&nbsp;:&nbsp;16h00 - 18h00</p>
            </div>
          </div>
        </div>
        <p className="text-sm text-darkGray/60 mt-4">
          * Les horaires peuvent être modifiés. Veuillez nous contacter pour confirmation.
        </p>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-6">
          Formulaire d&apos;inscription
        </h2>

        <RegistrationForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 bg-white" aria-label="Questions fréquentes sur la Madressah">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-6">
            Questions fréquentes
          </h2>
          <dl className="space-y-4">
            {madressahFaq.map(({ question, answer }) => (
              <div key={question} className="bg-lightGray rounded-lg py-2">
                <dt className="text-lg font-semibold text-darkGray mb-2">{question}</dt>
                <dd className="text-darkGray/80 leading-relaxed">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Parrainage */}
      <section className="text-center py-24 bg-gold/10">
        <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-darkGray mb-4">
          Parrainage pour les élèves
        </h2>
        <p className="text-lg text-darkGray/80 mb-6 max-w-2xl mx-auto">
          Vous souhaitez aider les élèves de la Madressah ?<br/>Vous pouvez parrainer un
          enfant pour lui permettre de suivre les cours.
        </p>
        <Button aschild={true} size="lg">
          <Link
            href={helloAssoUrl + '/formulaires/3'}
            target="_blank"
            rel="noopener noreferrer"
          >
            Parrainer un élève
          </Link>
        </Button>
        </div>
      </section>
    </div>
  );
}
