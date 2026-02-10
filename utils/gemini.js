import axios from "axios";

const askGemini = async (question) => {
  if (!process.env.GEMINI_API_KEY) {
    const err = new Error("Gemini API key not configured");
    err.status = 500;
    throw err;
  }

  try {
    const endpoint =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

    const response = await axios.post(
      `${endpoint}?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `${question}\nAnswer in ONE word only.`,
              },
            ],
          },
        ],
      },
      {
        timeout: 10000,
      }
    );

    const text =
      response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("Empty response from Gemini");
    }

    return text.trim().split(/\s+/)[0];
  } catch (error) {
    console.error(
      "Gemini API error:",
      error.response?.data || error.message
    );

    const err = new Error("AI service unavailable");
    err.status = 502;
    throw err;
  }
};

export default askGemini;