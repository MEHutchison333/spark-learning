// Note: This function is kept for backwards compatibility with test scripts
// but the main app uses the direct Google SDK approach in app/api/generate/route.ts

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
console.log("Loaded GEMINI_API_KEY:", GEMINI_API_KEY ? "set" : "not set");

export async function generateLessons(prompt: string) {
  try {
    const response = await fetch("http://localhost:3000/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) throw new Error("API request failed");
    const data = await response.json();
    return data.lesson || "No lesson generated";
  } catch (error) {
    console.error("Error calling generateLessons:", error);
    throw error;
  }
}

