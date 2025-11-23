import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { question } = req.body;

  if (!question) return res.status(400).json({ error: "Question required" });

  const prompt = `
You are an expert placement mentor for BTech students.
Answer the student's question clearly, providing advice about DSA, technical rounds, soft skills, motivation, and interview strategies.
Question: ${question}
`;

  try {
    const aiResponse = await model.generateText({ prompt });
    res.status(200).json({ answer: aiResponse.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ answer: "Failed to get AI response. Try again later." });
  }
}
