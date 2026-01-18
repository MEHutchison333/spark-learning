require('ts-node').register({});
const { generateLessons } = require('../lib/generateLessons');
const dotenv = require('dotenv');
dotenv.config();

async function main() {
  const prompt = process.argv.slice(2).join(' ') || 'Generate a short 5-step lesson plan about the water cycle for grade 5.';
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const useMock = process.env.MOCK === 'true';

  if (!apiKey && !useMock) {
    console.error('No GEMINI_API_KEY or GOOGLE_API_KEY found in environment.');
    console.error('Set one and re-run, or run with MOCK=true to use a fake response for local testing.');
    process.exit(1);
  }

  try {
    if (useMock) {
      console.log('MOCK MODE: returning a fake lesson plan');
      console.log('---\n' + `Lesson for prompt: "${prompt}"\n` + '1) Intro\n2) Hook\n3) Activity\n4) Assessment\n5) Reflection');
      return;
    }

    console.log('Calling generateLessons with prompt:', prompt);
    const text = await generateLessons(prompt);
    console.log('\n--- Response ---\n');
    console.log(text);
    console.log('\n--- End ---\n');
  } catch (err) {
    console.error('Error calling generateLessons:', err);
    process.exit(1);
  }
}

main();
