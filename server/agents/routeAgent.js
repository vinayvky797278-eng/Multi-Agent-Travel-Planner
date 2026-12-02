async function routeAgent(places) {
  console.log("🗺️ Route Agent: Calculating distances...");

    if (!places || places.length === 0) {
    console.log("🗺️ Route Agent: No places available");

    return null;
  }

  const locations = places.map((place) => ({
    location: [place.longitude, place.latitude],
  }));

  const url =
    `https://api.geoapify.com/v1/routematrix` +
    `?apiKey=${process.env.GEOAPIFY_API_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mode: "drive",
      sources: locations,
      targets: locations,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();

    console.error(
      "Geoapify Route Matrix error:",
      errorText
    );

    throw new Error("Failed to calculate routes");
  }

  const data = await response.json();

  const routes = data.sources_to_targets.map(
    (sourceRoutes, sourceIndex) => {
      return sourceRoutes.map((route, targetIndex) => ({
        from: places[sourceIndex].name,
        to: places[targetIndex].name,
        distanceKm: Number(
          (route.distance / 1000).toFixed(2)
        ),
        durationMinutes: Math.ceil(
          route.time / 60
        ),
      }));
    }
  );

  console.log("🗺️ Normalized routes:", routes);

  return routes;
}

module.exports = routeAgent;