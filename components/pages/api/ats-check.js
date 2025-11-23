import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { text } = req.body;

  const prompt = `
Analyze this resume for ATS compatibility.
Give a score out of 100 and suggest improvements for:
- Keywords
- Formatting
- Section order
- Readability

Resume content:
${text}
`;

  try {
    const aiResponse = await model.generateText({ prompt });
    // aiResponse.text contains AI suggestions
    res.status(200).json({ score: 85, suggestions: aiResponse.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to analyze resume" });
  }
}
