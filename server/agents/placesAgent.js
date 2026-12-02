async function placesAgent(destination, latitude, longitude) {
  console.log(`📍 Places Agent: Finding famous places in ${destination}`);

  const url =
    `https://api.geoapify.com/v2/places` +
    `?categories=tourism.sights` +
    `&bias=proximity:${longitude},${latitude}` +
    `&limit=10` +
    `&apiKey=${process.env.GEOAPIFY_API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Geoapify error:", errorText);

    throw new Error("Failed to fetch places");
  }

  const data = await response.json();

  const places = data.features
    .map((feature) => {
      const { properties, geometry } = feature;

      return {
        id: properties.place_id,
        name: properties.name,
        latitude: geometry.coordinates[1],
        longitude: geometry.coordinates[0],
        category:
          properties.categories?.[0] ||
          "tourist attraction",
        address: properties.formatted,
        distance: properties.distance,
      };
    })
    .filter((place) => place.name);

  console.log("📍 Famous places:", places);

  return {
    destination,
    places,
  };
}

module.exports = placesAgent;