

export const GET = async (request) => {

  const { searchParams } = new URL(request.url);
  
  const xid = searchParams.get("xid");


  if (!xid) {
    return Response.json({ error: "xid query param is required" }, { status: 400 });
  }

  const apiKey = process.env.OPENTRIPMAP_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "OPENTRIPMAP_KEY is not set on the server" },
      { status: 500 }
    );
  }

  const url = `https://api.opentripmap.com/0.1/en/places/xid/${encodeURIComponent(
    xid
  )}?apikey=${apiKey}`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      return Response.json(
        { error: `OpenTripMap request failed (${res.status})` },
        { status: res.status }
      );
    }

    const place = await res.json();

    return Response.json({
      id: place.xid,
      name: place.name,
      address: place.address,
      description:
        place.wikipedia_extracts?.text ?? place.info?.descr ?? null,
      image: place.preview?.source ?? null,
      url: place.url ?? place.wikipedia ?? null,
      rating: place.rate,
      lat: place.point?.lat,
      lon: place.point?.lon,
    });
  } catch (err) {
    return Response.json(
      { error: "Could not reach OpenTripMap", details: String(err) },
      { status: 502 }
    );
  }
}