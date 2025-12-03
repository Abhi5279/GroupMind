import { getGeminiResponse } from "../utils/gemini.js";

export const splitTaskAI = async (req, res) => {
  try {
    const { taskDescription, members } = req.body;
    const prompt = `
    Split the following project into subtasks and assign them to the most suitable members.
    Task: ${taskDescription}
    Members: ${JSON.stringify(members)}
    Output JSON: [{ "title": "", "assignedTo": "memberId" }]
    `;

    const aiResponse = await getGeminiResponse(prompt);
    res.json(JSON.parse(aiResponse));
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
