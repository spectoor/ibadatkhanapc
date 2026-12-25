import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { siteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Ibadat Khana - Mosquée de Plateau Caillou, Saint-Paul (Réunion)",
    template: "%s | Ibadat Khana Noor-e-Habibia",
  },
  description: "Mosquée de Plateau Caillou à Saint-Paul, La Réunion : horaires de prière du jour, prière du vendredi, Madressah pour enfants et adolescents, dons et contact.",
  keywords: [
    "Ibadat Khana Noor-e-Habibia",
    "mosquée Plateau Caillou",
    "mosquée La Réunion",
    "mosquée Saint-Paul Réunion",
    "AMSPC",
    "Association Musulmane Sunnite de Plateau Caillou",
    "Madressah Réunion",
    "école coranique Réunion",
    "école coranique Saint-Paul",
    "prières musulmanes Réunion",
    "horaires prières Plateau Caillou",
    "enseignement islamique Réunion",
    "Tajwid Réunion",
    "Hifz Réunion",
    "association musulmane Réunion",
    "islam Réunion",
    "Noor-e-Habibia"
  ],
  authors: [{ name: "AMSPC - Association Musulmane Sunnite de Plateau Caillou" }],
  creator: "AMSPC",
  publisher: "AMSPC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ibadatkhanapc.fr'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Ibadat Khana Noor-e-Habibia - Plateau Caillou, La Réunion",
    description: "Mosquée et Madressah de Plateau Caillou à Saint-Paul, La Réunion. Prières quotidiennes, enseignement coranique et solidarité communautaire.",
    url: 'https://ibadatkhanapc.fr',
    siteName: 'Ibadat Khana Noor-e-Habibia',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/ibadat.jpg',
        width: 700,
        height: 500,
        alt: "Ibadat Khana de Plateau Caillou",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ibadat Khana Noor-e-Habibia - Plateau Caillou",
    description: "Mosquée et Madressah de Plateau Caillou à Saint-Paul, La Réunion",
    images: ['/ibadat.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // À compléter avec vos codes de vérification
    // google: 'votre-code-google',
    // yandex: 'votre-code-yandex',
    // bing: 'votre-code-bing',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1e4a30" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
        <JsonLd data={siteJsonLd} />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
