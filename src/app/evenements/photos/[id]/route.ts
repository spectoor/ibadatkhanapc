import { fetchEventPhoto } from "@/lib/events";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const photo = await fetchEventPhoto(id);
    if (!photo) return new Response('Photo introuvable', { status: 404 });

    return new Response(photo.body, {
      headers: {
        'Content-Type': photo.headers.get('content-type') ?? 'image/jpeg',
        // Une photo retirée de Drive disparaît des caches en un jour environ.
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error) {
    console.error(error);
    return new Response('Photo indisponible', { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
