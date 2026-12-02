async function geocodingAgent(destination) {
  console.log(`🌍 Geocoding Agent: Finding coordinates for ${destination}`);

  const url =
    `https://api.geoapify.com/v1/geocode/search` +
    `?text=${encodeURIComponent(destination)}` +
    `&limit=1` +
    `&apiKey=${process.env.GEOAPIFY_API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Geoapify Geocoding error:", errorText);

    throw new Error("Failed to find destination coordinates");
  }

  const data = await response.json();

  if (!data.features || data.features.length === 0) {
    throw new Error(`Could not find coordinates for ${destination}`);
  }

  const properties = data.features[0].properties;

  return {
    destination: properties.city || properties.name || destination,
    latitude: properties.lat,
    longitude: properties.lon,
  };
}

module.exports = geocodingAgent;