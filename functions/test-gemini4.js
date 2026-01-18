import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyBFmW9QUxQDNA0L9xNHLLmJ4UIHjPnym-4");

async function main() {
  try {
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-pro", apiVersion: "v1" });

    const chat = model.startChat();
    const result = await chat.sendMessage("Create a short reading comprehension lesson plan for grade 3 students.");
    const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || null;

    console.log("Gemini response:\n", text);
  } catch (err) {
    console.error("Gemini error:", err);
  }
}

main();

