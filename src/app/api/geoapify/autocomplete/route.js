

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const text = searchParams.get("text");

  if (!text || text.trim().length < 2) {
    return Response.json({ results: [] });
  }

  const apiKey = process.env.GEOAPIFY_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "GEOAPIFY_KEY is not set on the server" },
      { status: 500 }
    );
  }

  const url = new URL("https://api.geoapify.com/v1/geocode/autocomplete");
  url.searchParams.set("text", text);
  url.searchParams.set("type", "city");
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "6");
  url.searchParams.set("apiKey", apiKey);

  try {
    const res = await fetch(url.toString());

    if (!res.ok) {
      const bodyText = await res.text();
      console.error("Geoapify error:", res.status, bodyText);
      return Response.json(
        {
          error: `Geoapify rejected the request (${res.status})`,
          details: bodyText,
          hint:
            res.status === 401
              ? "Check that GEOAPIFY_KEY in your .env is correct, has no extra quotes or spaces, and that you restarted `npm run dev` after adding it."
              : undefined,
        },
        { status: res.status }
      );
    }

    const data = await res.json();

    const results = (data.results ?? []).map((place) => ({
      id: place.place_id,
      label: place.formatted,
      city: place.city ?? place.name ?? place.formatted,
      country: place.country,
      lat: place.lat,
      lon: place.lon,
    }));

    return Response.json({ results });
  } catch (err) {
    return Response.json(
      { error: "Could not reach Geoapify", details: String(err) },
      { status: 502 }
    );
  }
}