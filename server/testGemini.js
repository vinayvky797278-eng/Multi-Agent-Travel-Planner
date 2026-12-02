const { parseTripRequest } = require("./services/gemini");

async function test() {
  try {
    const result = await parseTripRequest(
      "I want to visit Goa for 5 days with 2 people"
    );

    console.log("Gemini result:");
    console.log(result);
  } catch (error) {
    console.error("Gemini test failed:", error);
  }
}

test();