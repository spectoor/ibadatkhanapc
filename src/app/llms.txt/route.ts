import { email, facebookUrl, helloAssoUrl, telephoneImame, telephonePresident } from "@/lib/config";
import { homeFaq, madressahFaq, mapsUrl, siteUrl, type FaqItem } from "@/lib/seo";

export const dynamic = 'force-static';

const faq = (items: FaqItem[]) =>
  items.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');

export function GET() {
  const body = `# Ibadat Khana Noor-e-Habibia

> Mosquée de Plateau Caillou à Saint-Paul, La Réunion (97460), gérée par l'Association Musulmane Sunnite de Plateau Caillou (AMSPC). Prières en congrégation et école coranique (Madressah) pour enfants et adolescents.

- Adresse : 14 rue Paul Ferrand, Plateau Caillou, 97460 Saint-Paul, La Réunion (en face de la Poste)
- Email : ${email}
- Téléphone Président : ${telephonePresident}
- Téléphone Imam : ${telephoneImame}

## Pages

- [Accueil et horaires de prière](${siteUrl}/): présentation, horaires du jour, dons
- [La Madressah](${siteUrl}/madressah): programme, horaires des cours, imam, inscription
- [Événements](${siteUrl}/evenements): photos et récits des événements

## Liens officiels

- [Google Maps](${mapsUrl})
- [Facebook](${facebookUrl})
- [Dons sur HelloAsso](${helloAssoUrl})

## Questions fréquentes : Ibadat Khana

${faq(homeFaq)}

## Questions fréquentes : Madressah

${faq(madressahFaq)}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
