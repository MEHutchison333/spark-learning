import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyBFmW9QUxQDNA0L9xNHLLmJ4UIHjPnym-4");

async function listModels() {
  try {
    const models = await genAI.listModels();
    console.log("Available models for your key:");
    console.log(models);
  } catch (err) {
    console.error("Error listing models:", err);
  }
}

listModels();

