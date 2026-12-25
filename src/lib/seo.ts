import {
  email,
  facebookUrl,
  helloAssoUrl,
  madressahTimes,
  prayerTimes,
  telephoneImame,
  telephonePresident,
} from "@/lib/config";

export const siteUrl = 'https://ibadatkhanapc.fr';
export const mapsUrl = 'https://maps.app.goo.gl/2YMsquVp9SDYxeRn9';

/** Coordonnées de la fiche Google Maps de l'Ibadat Khana. */
export const geo = { latitude: -21.023634, longitude: 55.266322 };

export const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const madressahUrl = `${siteUrl}/madressah`;
const madressahId = `${madressahUrl}#organization`;

const toE164 = (phone: string) => phone.replace(/\s/g, '');

const postalAddress = {
  "@type": "PostalAddress",
  "streetAddress": "14 rue Paul Ferrand, Plateau Caillou",
  "addressLocality": "Saint-Paul",
  "addressRegion": "La Réunion",
  "postalCode": "97460",
  "addressCountry": "RE",
};

const geoCoordinates = { "@type": "GeoCoordinates", ...geo };

export type FaqItem = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

// Horaires fixes issus de config.ts ; Magribh varie chaque jour et n'est donc pas chiffré ici.
const prayerTimesText = prayerTimes
  .filter(({ time }) => time)
  .map(({ prayer, time }) => `${prayer === "Djoum'ah" ? "Djoum'ah (prière du vendredi)" : prayer} à ${time.replace(':', 'h')}`)
  .join(', ');

const madressahTimesText = madressahTimes
  .map(({ days, time }) => `${days} : ${time}`)
  .join(' ; ');

/** Source unique de la FAQ : affichée sur la page et reprise dans le JSON-LD. */
export const homeFaq: FaqItem[] = [
  {
    question: "Où se trouve la mosquée de Plateau Caillou à La Réunion ?",
    answer: "L'Ibadat Khana Noor-e-Habibia, mosquée de Plateau Caillou, se trouve au 14 rue Paul Ferrand, en face de la Poste, à Plateau Caillou, 97460 Saint-Paul, La Réunion.",
    link: { href: mapsUrl, label: "Voir l'itinéraire" },
  },
  {
    question: "Quels sont les horaires des prières à l'Ibadat Khana de Plateau Caillou ?",
    answer: `Les horaires actuels sont : ${prayerTimesText}. L'heure de Magribh suit le coucher du soleil et est recalculée chaque jour. Ces horaires changent au fil de l'année.`,
    link: { href: '/#horaires-priere', label: "Voir les horaires du jour" },
  },
  {
    question: "Y a-t-il une école coranique à Plateau Caillou ?",
    answer: "Oui, la Madressah de Plateau Caillou est l'école coranique rattachée à l'Ibadat Khana Noor-e-Habibia. Elle accueille les enfants et adolescents et propose des cours de Tajwid, Hifz, Aqida, Fiqh, histoire islamique et Akhlaq, dispensés par l'Imam Mw Ahmad Mamode.",
    link: { href: '/madressah', label: "En savoir plus sur la Madressah" },
  },
  {
    question: "Comment faire un don à l'Ibadat Khana de Plateau Caillou ?",
    answer: "Les dons se font en ligne sur HelloAsso. Vous pouvez soutenir l'Ibadat Khana, financer les projets de rénovation, parrainer un élève de la Madressah ou soutenir la classe Hifz.",
    link: { href: helloAssoUrl, label: "Faire un don" },
  },
  {
    question: "Comment contacter l'Ibadat Khana de Plateau Caillou ?",
    answer: `Par email à ${email}, ou par téléphone au ${telephonePresident} (Président) et au ${telephoneImame} (Imam).`,
  },
];

export const madressahFaq: FaqItem[] = [
  {
    question: "Comment inscrire son enfant à la Madressah de Plateau Caillou ?",
    answer: "Remplissez le formulaire d'inscription de cette page et remettez-le directement à l'Imam Mw Ahmad Mamode. En raison du grand nombre d'inscrits, les nouvelles inscriptions sont actuellement enregistrées sur liste d'attente.",
  },
  {
    question: "Quels sont les cours proposés à la Madressah ?",
    answer: "La Madressah propose des cours de Tajwid (récitation du Coran), Hifz (mémorisation du Coran), Aqida (croyances islamiques), Fiqh (jurisprudence islamique), histoire islamique et Akhlaq (éthique et comportement).",
  },
  {
    question: "Quels sont les horaires de la Madressah ?",
    answer: `Hors vacances scolaires : ${madressahTimesText}. Les horaires peuvent être modifiés, notamment pendant les vacances.`,
  },
  {
    question: "Quel est le coût des cours à la Madressah ?",
    answer: "La cotisation est de 10€ par mois par élève, ou 100€ pour l'année. Elle participe au fonctionnement de la Madressah et de l'Ibadat Khana.",
  },
  {
    question: "À quel âge peut-on s'inscrire à la Madressah ?",
    answer: `La Madressah accueille les enfants et adolescents de la communauté. Contactez l'Imam au ${telephoneImame} pour connaître les conditions d'admission selon l'âge et le niveau.`,
  },
  {
    question: "Qui enseigne à la Madressah de Plateau Caillou ?",
    answer: "L'Imam Mw Ahmad Mamode y enseigne depuis octobre 2015. Hafiz du Coran depuis 2005, il est diplômé de l'Université islamique de Falahé Daarain en Inde et a complété son cursus de Qiraat Sab'ah (les 7 variantes de lecture du Coran) en 2022.",
  },
];

const faqPage = (url: string, items: FaqItem[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  "inLanguage": "fr-FR",
  "mainEntity": items.map(({ question, answer }) => ({
    "@type": "Question",
    "name": question,
    "acceptedAnswer": { "@type": "Answer", "text": answer },
  })),
});

/** Présent sur toutes les pages (layout racine). */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Mosque", "Organization"],
      "@id": organizationId,
      "name": "Ibadat Khana Noor-e-Habibia",
      "legalName": "Association Musulmane Sunnite de Plateau Caillou",
      "alternateName": [
        "AMSPC",
        "Ibadat Khana Plateau Caillou",
        "Mosquée de Plateau Caillou",
        "Mosquée Noor-e-Habibia",
      ],
      "url": siteUrl,
      "logo": `${siteUrl}/icon-512.png`,
      "image": `${siteUrl}/ibadat.jpg`,
      "description": "L'Ibadat Khana Noor-e-Habibia est la mosquée de Plateau Caillou à Saint-Paul, La Réunion, gérée par l'Association Musulmane Sunnite de Plateau Caillou (AMSPC). Elle propose des prières en congrégation cinq fois par jour, une école coranique (Madressah) pour les enfants et adolescents, et des activités de solidarité communautaire.",
      "address": postalAddress,
      "geo": geoCoordinates,
      "hasMap": mapsUrl,
      "telephone": toE164(telephonePresident),
      "email": email,
      "sameAs": [facebookUrl, helloAssoUrl],
      "subOrganization": {
        "@type": "EducationalOrganization",
        "@id": madressahId,
        "name": "Madressah de Plateau Caillou",
        "url": madressahUrl,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      "url": siteUrl,
      "name": "Ibadat Khana Noor-e-Habibia",
      "alternateName": "Ibadat Khana Plateau Caillou",
      "publisher": { "@id": organizationId },
      "inLanguage": "fr-FR",
    },
  ],
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      "url": siteUrl,
      "name": "Ibadat Khana Noor-e-Habibia - Mosquée de Plateau Caillou, La Réunion",
      "isPartOf": { "@id": websiteId },
      "about": { "@id": organizationId },
      "inLanguage": "fr-FR",
    },
    faqPage(`${siteUrl}/`, homeFaq),
  ],
};

const courses = [
  ["Tajwid - Récitation du Coran", "Apprentissage des règles de récitation et de prononciation correcte du Saint Coran."],
  ["Hifz - Mémorisation du Coran", "Programme de mémorisation du Coran."],
  ["Aqida - Croyances islamiques", "Étude des bases de la foi islamique selon les principes de l'Islam sunnite."],
  ["Fiqh - Jurisprudence islamique", "Apprentissage des pratiques religieuses et de la jurisprudence islamique."],
  ["Histoire islamique et Sirah", "Étude de l'histoire de l'Islam et de la vie du Prophète Muhammad (Paix et bénédictions sur lui)."],
  ["Akhlaq - Éthique et comportement", "Enseignement des valeurs éthiques et morales islamiques."],
];

export const madressahJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": madressahId,
      "name": "Madressah de Plateau Caillou",
      "alternateName": ["École Coranique Noor-e-Habibia", "École coranique de Plateau Caillou"],
      "url": madressahUrl,
      "description": "École coranique à Saint-Paul, La Réunion, proposant des cours de Tajwid, Hifz (mémorisation du Coran), Aqida, Fiqh, histoire islamique et Akhlaq pour les enfants et adolescents. La cotisation est de 10€ par mois ou 100€ par an.",
      "address": postalAddress,
      "geo": geoCoordinates,
      "telephone": toE164(telephoneImame),
      "email": email,
      "image": `${siteUrl}/madressah.jpg`,
      "parentOrganization": { "@id": organizationId },
      "openingHoursSpecification": madressahTimes.map(({ dayOfWeek, opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek,
        opens,
        closes,
      })),
      "employee": {
        "@type": "Person",
        "@id": `${madressahUrl}#imam`,
        "name": "Mw Ahmad Mamode",
        "jobTitle": "Imam et enseignant",
        "description": "Imam et enseignant de la Madressah de Plateau Caillou depuis le 1er octobre 2015. Hafiz du Coran depuis 2005. Diplômé de l'Université islamique de Falahé Daarain (Gujarat, Inde, 2008-2014). Premier diplômé de l'Institut Riyadhoul Ouloum (Saint-Pierre). Cursus de Qiraat Sab'ah (7 variantes de lecture du Coran) complété en 2022.",
        "knowsAbout": ["Tajwid", "Hifz", "Qiraat Sab'ah", "Tafseer", "Fiqh", "Ahaadiths", "Langue arabe", "Langue ourdou"],
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Programme d'enseignement islamique",
        "itemListElement": courses.map(([name, description]) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Course",
            name,
            description,
            "provider": { "@id": madressahId },
          },
        })),
      },
    },
    {
      "@type": "WebPage",
      "@id": `${madressahUrl}#webpage`,
      "url": madressahUrl,
      "name": "Madressah de Plateau Caillou - École coranique à Saint-Paul, La Réunion",
      "isPartOf": { "@id": websiteId },
      "about": { "@id": madressahId },
      "breadcrumb": { "@id": `${madressahUrl}#breadcrumb` },
      "inLanguage": "fr-FR",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${madressahUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Ibadat Khana", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Madressah", "item": madressahUrl },
      ],
    },
    faqPage(madressahUrl, madressahFaq),
  ],
};
