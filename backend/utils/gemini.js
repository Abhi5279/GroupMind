import dotenv from "dotenv";
dotenv.config();

export const getGeminiResponse = async (prompt) => {
  try {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent";

    const body = {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    };

    const response = await fetch(`${url}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data);
      throw new Error(
        data?.error?.message || "Failed to fetch response from Gemini"
      );
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
    return text;
  } catch (error) {
    console.error("Error in getGeminiResponse:", error.message);
    throw error;
  }
};
