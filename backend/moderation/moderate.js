// import axios from "axios";
// import dotenv from "dotenv";

// dotenv.config();

// const badWords = ["idiot", "stupid", "hate", "kill", "dumb", "useless", "nonsense", "trash", "fool", "fuck"];

// export async function moderateMessage(message) {
//   const lowerMsg = message.toLowerCase();
//   const found = badWords.find((w) => lowerMsg.includes(w));
//   if (found) {
//     return {
//       safe: false,
//       reason: Avoid using words like "${found}".,
//     };
//   }

//   try {
//     const response = await axios.post(
//       https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY},
//       {
//         contents: [
//           {
//             parts: [
//               {
//                 text: `Analyze this message for offensive or unprofessional language: "${message}". 
// If the message is fine, reply only with "safe".
// If it’s inappropriate, reply only with "unsafe: <short reason>".`,
//               },
//             ],
//           },
//         ],
//       }
//     );

//     const output =
//       response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.toLowerCase() || "";

//     console.log("Gemini API Output:", output);

//     if (output.includes("unsafe")) {
//       return {
//         safe: false,
//         reason: output.replace("unsafe:", "").trim(),
//       };
//     } else {
//       return { safe: true };
//     }
//   } catch (error) {
//     console.error("Gemini moderation error:", error.response?.data || error.message);
//     return { safe: true };
//   }
// }



import dotenv from "dotenv";
dotenv.config();

export const moderateMessage = async (message) => {
  try {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent";

    const prompt = `
You are a content moderation system.
Check if the following message contains any offensive, hateful, explicit, or unprofessional language.

Message: "${message}"

If the message is fine, reply exactly with: safe
If it’s inappropriate, reply exactly with: unsafe: <short reason>
`;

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

    const output =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.toLowerCase() || "";

    console.log("Gemini Moderation Output:", output);

    if (output.startsWith("unsafe")) {
      return {
        safe: false,
        reason: output.replace("unsafe:", "").trim(),
      };
    }

    return { safe: true };
  } catch (error) {
    console.error("Error in moderateMessage:", error.message);
    // fallback — if Gemini API fails, allow message
    return { safe: true };
  }
};