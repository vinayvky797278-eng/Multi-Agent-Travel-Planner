const { parseTripRequest } = require("../services/gemini");

const geocodingAgent = require("./geocodingAgent");
const placesAgent = require("./placesAgent");
const routeAgent = require("./routeAgent");
const itineraryAgent = require("./itineraryAgent");
const budgetAgent = require("./budgetAgent");
const weatherAgent = require("./weatherAgent");

async function travelManager(request) {
  console.log("🤖 Travel Manager started");

  // 1. Parse user's natural-language request
  const tripRequest = await parseTripRequest(request);

  console.log("🧠 Gemini parsed request:", tripRequest);

  const {
    destination,
    duration,
  } = tripRequest;

  const travelers = tripRequest.travelers || 1;

  if (!destination || !duration) {
  throw new Error(
    "Could not understand destination, duration, or travelers"
  );
}

  // 2. Find destination coordinates
  const location = await geocodingAgent(destination);

  console.log("🌍 Destination coordinates:", location);

  // 3. Find places
  const placesResult = await placesAgent(
    destination,
    location.latitude,
    location.longitude
  );

  const places = placesResult.places;

  if (!places || places.length === 0) {
  throw new Error(
    `No tourist places found for ${destination}`
  );
}

  // 4. Calculate routes
  const routeMatrix = await routeAgent(places);

  // 5. Create itinerary
 const itinerary = itineraryAgent(
  destination,
  duration,
  places,
  routeMatrix
);

  // 6. Calculate budget
  const budget = budgetAgent(
    duration,
    travelers
  );

  // 7. Get weather
  const weather = await weatherAgent(
    location.latitude,
    location.longitude
  );

  return {
    destination,
    duration,
    travelers,
    location,
    places,
    routeMatrix,
    itinerary,
    budget,
    weather,
  };
}

module.exports = travelManager;