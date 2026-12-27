import { cache } from "react";

// Module serveur uniquement : ne pas l'importer dans un composant client (sauf ses types).

const driveApi = 'https://www.googleapis.com/drive/v3/files';
const folderMimeType = 'application/vnd.google-apps.folder';
const googleDocMimeType = 'application/vnd.google-apps.document';

/** Photo ou vidéo d'un événement ; pour une vidéo, `src` est l'adresse de sa miniature. */
export type EventMedia = { id: string; kind: 'photo' | 'video'; src: string };

export type SiteEvent = {
  slug: string;
  title: string;
  /** Date au format AAAA-MM-JJ, absente si le dossier n'a pas de préfixe de date. */
  date?: string;
  description: string;
  media: EventMedia[];
  /** Première photo, ou à défaut miniature de la première vidéo. */
  cover?: string;
};

type DriveFile = { id: string; name: string; mimeType: string; createdTime: string };

const byName = new Intl.Collator('fr', { numeric: true, sensitivity: 'base' }).compare;

async function driveFetch(path: string, params: Record<string, string>, init: RequestInit) {
  const response = await fetch(`${driveApi}${path}?${new URLSearchParams(params)}`, {
    ...init,
    headers: { 'X-Goog-Api-Key': process.env.GOOGLE_DRIVE_API_KEY ?? '' },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new Error(`Google Drive : erreur ${response.status} sur /files${path}`);
  }
  return response;
}

// Le contenu de Drive est relu au plus toutes les 10 minutes.
const cached: RequestInit = { next: { revalidate: 600 } };

async function listFolder(folderId: string): Promise<DriveFile[]> {
  const files: DriveFile[] = [];
  let pageToken = '';
  do {
    const response = await driveFetch('', {
      q: `'${folderId}' in parents and trashed = false`,
      fields: 'nextPageToken,files(id,name,mimeType,createdTime)',
      pageSize: '1000',
      ...(pageToken && { pageToken }),
    }, cached);
    const page: { files: DriveFile[]; nextPageToken?: string } = await response.json();
    files.push(...page.files);
    pageToken = page.nextPageToken ?? '';
  } while (pageToken);
  return files.sort((a, b) => byName(a.name, b.name));
}

function decodeText(bytes: ArrayBuffer): string {
  const [first, second] = new Uint8Array(bytes);
  if (first === 0xff && second === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    // Anciennes versions du Bloc-notes Windows
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

async function readDescription(files: DriveFile[]): Promise<string> {
  const file = files.find(({ mimeType, name }) => mimeType === 'text/plain' || /\.txt$/i.test(name))
    ?? files.find(({ mimeType }) => mimeType === googleDocMimeType);
  if (!file) return '';

  const response = file.mimeType === googleDocMimeType
    ? await driveFetch(`/${file.id}/export`, { mimeType: 'text/plain' }, cached)
    : await driveFetch(`/${file.id}`, { alt: 'media' }, cached);
  return decodeText(await response.arrayBuffer()).replace(/\r\n?/g, '\n').trim();
}

function mediaKind({ mimeType }: DriveFile): EventMedia['kind'] | null {
  if (mimeType.startsWith('video/')) return 'video';
  return mimeType.startsWith('image/') && mimeType !== 'image/svg+xml' ? 'photo' : null;
}

function toMedia(file: DriveFile): EventMedia[] {
  const kind = mediaKind(file);
  return kind ? [{ id: file.id, kind, src: `/evenements/photos/${file.id}` }] : [];
}

/** « 2026-03-20 Aïd el-Fitr » → date et titre ; sans préfixe valide, tout le nom sert de titre. */
function parseFolderName(name: string): { title: string; date?: string } {
  const title = name.trim();
  const match = /^(\d{4}-\d{2}-\d{2})(?!\d)[\s_–—-]*(.*)$/.exec(title);
  if (!match) return { title };

  const [, date, rest] = match;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return { title };
  return { date, title: rest || formatEventDate(date) };
}

const slugify = (name: string) => name
  .replace(/œ/gi, 'oe')
  .replace(/æ/gi, 'ae')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(`${date}T00:00:00Z`));
}

async function loadEvents(folderId: string): Promise<SiteEvent[]> {
  const folders = (await listFolder(folderId)).filter(({ mimeType }) => mimeType === folderMimeType);

  const events = await Promise.all(folders.map(async (folder) => {
    const files = await listFolder(folder.id);
    const media = files.flatMap(toMedia);
    return {
      ...parseFolderName(folder.name),
      folder,
      description: await readDescription(files),
      media,
      cover: (media.find(({ kind }) => kind === 'photo') ?? media[0])?.src,
    };
  }));

  // Les slugs en double sont départagés par l'identifiant Drive, qui ne change jamais.
  const slugs = folders.map(({ name }) => slugify(name));
  const isUnique = (slug: string) => slug !== '' && slugs.filter((other) => other === slug).length === 1;

  return events
    .filter(({ description, media }) => description || media.length > 0)
    .sort((a, b) => {
      const day = ({ date, folder }: typeof a) => date ?? folder.createdTime.slice(0, 10);
      return day(b).localeCompare(day(a)) || byName(a.title, b.title);
    })
    .map(({ folder, ...event }) => {
      const slug = slugify(folder.name);
      return { ...event, slug: isUnique(slug) ? slug : `${slug || 'evenement'}-${folder.id}` };
    });
}

/**
 * Événements publiés dans Google Drive, du plus récent au plus ancien.
 * Lève une erreur si Drive ne répond pas, pour que Next.js conserve la dernière page valide.
 */
export const getEvents = cache(async (): Promise<SiteEvent[]> => {
  const folderId = process.env.GOOGLE_DRIVE_EVENTS_FOLDER_ID;
  if (!folderId || !process.env.GOOGLE_DRIVE_API_KEY) {
    console.warn('Événements désactivés : GOOGLE_DRIVE_API_KEY ou GOOGLE_DRIVE_EVENTS_FOLDER_ID manquant.');
    return [];
  }

  try {
    return await loadEvents(folderId);
  } catch (error) {
    // Une panne de Drive ne doit pas bloquer un déploiement.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error('Événements ignorés pendant le build :', error);
    return [];
  }
});

export async function getEvent(slug: string): Promise<SiteEvent | undefined> {
  return (await getEvents()).find((event) => event.slug === slug);
}

const webImageTypes = ['image/jpeg', 'image/png', 'image/webp'];

/** Télécharge une photo publiée ou la miniature d'une vidéo, ou renvoie null si l'identifiant n'appartient à aucun événement. */
export async function fetchEventPhoto(id: string): Promise<Response | null> {
  const events = await getEvents();
  if (!events.some(({ media }) => media.some((item) => item.id === id))) return null;

  const metadata = await driveFetch(`/${id}`, { fields: 'mimeType,thumbnailLink' }, { cache: 'no-store' });
  const { mimeType, thumbnailLink }: { mimeType: string; thumbnailLink?: string } = await metadata.json();

  // La miniature est un JPEG redimensionné par Google, y compris pour les HEIC des iPhone.
  if (thumbnailLink) {
    const response = await fetch(thumbnailLink.replace(/=s\d+[^/]*$/, '=s1920'), {
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);
    const type = response?.headers.get('content-type')?.split(';')[0] ?? '';
    if (response?.ok && webImageTypes.includes(type)) return response;
  }

  if (!webImageTypes.includes(mimeType)) {
    throw new Error(`Google Drive : fichier ${id} (${mimeType}) sans miniature exploitable`);
  }
  return driveFetch(`/${id}`, { alt: 'media' }, { cache: 'no-store' });
}
