import { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: "Madressah de Plateau Caillou - École coranique à Saint-Paul" },
  description: "École coranique à Plateau Caillou, Saint-Paul (La Réunion) : cours de Tajwid, Hifz, Aqida et Fiqh pour enfants et adolescents. Horaires, tarifs et inscription.",
  keywords: [
    "Madressah Réunion",
    "Madressah Plateau Caillou",
    "école coranique Plateau Caillou",
    "école coranique Saint-Paul Réunion",
    "enseignement Coran La Réunion",
    "cours Coran enfants Réunion",
    "Hifz Réunion",
    "mémorisation Coran Réunion",
    "Tajwid Réunion",
    "cours islamiques enfants Réunion",
    "Aqida Réunion",
    "Fiqh Réunion",
    "école islamique Saint-Paul",
    "inscription Madressah Réunion",
    "Imam Ahmad Mamode"
  ],
  openGraph: {
    title: "Madressah de Plateau Caillou - École Coranique à Saint-Paul, La Réunion",
    description: "École coranique islamique à Plateau Caillou, Saint-Paul (La Réunion). Cours de Tajwid, Hifz, Aqida, Fiqh pour enfants et adolescents. Enseignant : Imam Mw Ahmad Mamode. Inscription sur liste d'attente.",
    url: 'https://ibadatkhanapc.fr/madressah',
    siteName: 'Ibadat Khana Noor-e-Habibia',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/madressah.jpg',
        width: 700,
        height: 500,
        alt: "Madressah de Plateau Caillou - École coranique islamique à Saint-Paul, La Réunion",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Madressah de Plateau Caillou - École Coranique",
    description: "École coranique islamique à Saint-Paul, La Réunion. Cours de Tajwid, Hifz, Aqida, Fiqh pour enfants et adolescents.",
    images: ['/madressah.jpg'],
  },
  alternates: {
    canonical: '/madressah',
  },
}

export default function MadressahLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
