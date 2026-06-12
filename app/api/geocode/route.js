export async function POST(request) {
  const { latitude, longitude } = await request.json().catch(() => ({}));
  const lat = Number(latitude);
  const lon = Number(longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return Response.json({ ok: false, error: 'Coordenadas no válidas' }, { status: 400 });
  }

  try {
    const url = new URL('https://nominatim.openstreetmap.org/reverse');
    url.searchParams.set('format', 'jsonv2');
    url.searchParams.set('lat', String(lat));
    url.searchParams.set('lon', String(lon));
    url.searchParams.set('zoom', '18');
    url.searchParams.set('addressdetails', '1');

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'LaSalleBarcelonetaSurvey/1.0 contacto:secretaria@barceloneta.lasalle.cat',
        'Accept-Language': 'es,ca,en',
      },
      next: { revalidate: 60 * 60 * 24 },
    });

    if (!response.ok) throw new Error('No se pudo resolver la dirección');
    const data = await response.json();

    return Response.json({
      ok: true,
      address: data.display_name || '',
      raw: data.address || null,
    });
  } catch {
    return Response.json({ ok: true, address: '', raw: null });
  }
}
