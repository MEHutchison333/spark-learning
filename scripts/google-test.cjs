const dotenv = require('dotenv');
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) {
  console.error('No GEMINI_API_KEY or GOOGLE_API_KEY found in environment');
  process.exit(1);
}

(async () => {
  try {
    const { ChatSession } = require('@google/generative-ai');
    const model = process.argv[2] || 'models/gemini-2.5-pro';
    const prompt = process.argv.slice(3).join(' ') || 'Generate a short 5-step lesson plan about the water cycle for grade 5.';

    console.log('Calling Google Generative API with model:', model);
    const session = new ChatSession(apiKey, model);
    const res = await session.sendMessage(prompt);
    const anyRes = res;
    const text = (typeof anyRes.text === 'function' ? anyRes.text() : anyRes.text) ?? JSON.stringify(res);
    console.log('\n--- Response ---\n');
    console.log(text);
    console.log('\n--- End ---\n');
  } catch (err) {
    console.error('Error calling Google SDK:', err);
    process.exit(1);
  }
})();
