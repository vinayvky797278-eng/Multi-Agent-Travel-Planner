require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function parseTripRequest(request) {
  const prompt = `
Extract travel information from the user's request.

Return ONLY valid JSON.
Do NOT use markdown.
Do NOT use \`\`\`json.
Do NOT add explanations.

Required fields:

- destination: string
- duration: number of days
- travelers: number of travelers

Rules:

1. Extract the exact destination from the user's request.
2. Extract the number of days.
3. Extract the number of travelers if explicitly mentioned.
4. If the user says "family" without specifying a number, use 4 travelers.
5. Never return null for duration if the number of days is present in the request.

Example:

User:
"I want to visit Goa for 5 days with 2 people"

Return:
{
  "destination": "Goa",
  "duration": 5,
  "travelers": 2
}

User:
"I want to visit Kerala for 7 days with my family"

Return:
{
  "destination": "Kerala",
  "duration": 7,
  "travelers": 4
}

User request:
"${request}"
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,

    config: {
      responseMimeType: "application/json",
    },
  });

  let text = response.text.trim();

  console.log("Gemini raw response:", text);

  // Remove markdown code fences if Gemini still returns them
  text = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const result = JSON.parse(text);

  // Safety fallback for duration
  if (!result.duration) {
    const durationMatch = request.match(
      /(\d+)\s*(day|days)/i
    );

    if (durationMatch) {
      result.duration = Number(durationMatch[1]);
    }
  }

  return result;
}

module.exports = {
  parseTripRequest,
};