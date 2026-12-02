function budgetAgent(duration, travelers = 1) {
  console.log("💰 Budget Agent: Calculating estimated budget");

  const hotel = duration * 2000 * travelers;
  const food = duration * 1000 * travelers;
  const travel = 6000 * travelers;
  const activities = duration * 500 * travelers;

  const total = hotel + food + travel + activities;

  return {
    hotel,
    food,
    travel,
    activities,
    total,
  };
}

module.exports = budgetAgent;