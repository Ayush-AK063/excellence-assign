import { GoogleGenerativeAI } from "@google/generative-ai";

// MAIN FUNCTION (exports)
export async function summarizeWithLLM(content) {
  if (!content) return "";
  return await summarizeWithGemini(content);
}

// GEMINI ONLY
async function summarizeWithGemini(content) {
  const apiKey = process.env.GEMINI_API_KEY;

  // Fallback simple summary if key missing
  if (!apiKey) {
    return (
      content.slice(0, 280) + (content.length > 280 ? "..." : "")
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);

    // model: "gemini-pro" (text model)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `Summarize the following article in 3-5 words just like a heading:\n\n${content}`;

    const result = await model.generateContent(prompt);
    console.log(result)

    return result.response.text().trim();
  } catch (error) {
    console.error("Gemini summarization failed:", error.message);

    return (
      content.slice(0, 280) + (content.length > 280 ? "..." : "")
    );
  }
}
