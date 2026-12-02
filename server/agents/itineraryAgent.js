function itineraryAgent(
  destination,
  duration,
  places,
  routeMatrix
) {
  console.log(`🗓️ Itinerary Agent: Planning ${duration} days`);

  if (!places || places.length === 0) {
    return [];
  }

  const totalPlaces = places.length;

  // We cannot have more useful days than places
  const actualDays = Math.min(duration, totalPlaces);

  /*
   * ------------------------------------------------
   * STEP 1: Distribute places evenly across days
   * ------------------------------------------------
   *
   * Example:
   *
   * 10 places / 7 days
   *
   * Day 1 → 2
   * Day 2 → 2
   * Day 3 → 2
   * Day 4 → 1
   * Day 5 → 1
   * Day 6 → 1
   * Day 7 → 1
   */

  const basePlacesPerDay = Math.floor(
    totalPlaces / actualDays
  );

  const extraPlaces = totalPlaces % actualDays;

  const groups = [];
  let placeIndex = 0;

  for (let day = 0; day < actualDays; day++) {
    const placesForThisDay =
      basePlacesPerDay +
      (day < extraPlaces ? 1 : 0);

    const dayPlaces = places.slice(
      placeIndex,
      placeIndex + placesForThisDay
    );

    groups.push(dayPlaces);

    placeIndex += placesForThisDay;
  }

  /*
   * ------------------------------------------------
   * STEP 2: Optimize order inside each day
   * ------------------------------------------------
   *
   * We use Route Matrix distances to find
   * the nearest next place.
   */

  function getDistance(placeA, placeB) {
    const indexA = places.indexOf(placeA);
    const indexB = places.indexOf(placeB);

    const distance =
      routeMatrix?.sources_to_targets?.[indexA]?.[indexB]
        ?.distance;

    return distance ?? Infinity;
  }

  function optimizeDay(dayPlaces) {
    if (dayPlaces.length <= 1) {
      return dayPlaces;
    }

    const optimized = [];

    const remaining = [...dayPlaces];

    // Start with the first place
    let current = remaining.shift();

    optimized.push(current);

    while (remaining.length > 0) {
      let nearestIndex = 0;
      let shortestDistance = Infinity;

      for (let i = 0; i < remaining.length; i++) {
        const distance = getDistance(
          current,
          remaining[i]
        );

        if (distance < shortestDistance) {
          shortestDistance = distance;
          nearestIndex = i;
        }
      }

      const nextPlace = remaining.splice(
        nearestIndex,
        1
      )[0];

      optimized.push(nextPlace);

      current = nextPlace;
    }

    return optimized;
  }

  /*
   * ------------------------------------------------
   * STEP 3: Build final itinerary
   * ------------------------------------------------
   */

  const itinerary = groups.map(
    (dayPlaces, index) => {
      const optimizedPlaces =
        optimizeDay(dayPlaces);

      console.log(
        `📅 Day ${index + 1}:`,
        optimizedPlaces.map(
          (place) => place.name
        )
      );

      return {
        day: index + 1,

        title: `Day ${index + 1} - Explore ${destination}`,

        places: optimizedPlaces.map(
          (place) => ({
            name: place.name,
            latitude: place.latitude,
            longitude: place.longitude,
          })
        ),

        activities: [
          "Sightseeing",
          "Local food",
        ],

        route: {
          available: !!routeMatrix,
        },
      };
    }
  );

  return itinerary;
}

module.exports = itineraryAgent;