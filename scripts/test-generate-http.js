const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const prompt = process.argv.slice(2).join(' ') || 'Generate a short 5-step lesson plan about the water cycle for grade 5.';
const url = process.env.BASE_URL || 'http://localhost:3000/api/generate';

(async () => {
  console.log('POST', url, 'prompt:', prompt);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });

    const text = await res.text();
    console.log('Status:', res.status);
    // Try to parse JSON, otherwise print raw
    try {
      const data = JSON.parse(text);
      console.log('Response JSON:', JSON.stringify(data, null, 2));
    } catch (e) {
      console.log('Response text:', text);
    }
  } catch (err) {
    console.error('Error calling API:', err);
    process.exit(1);
  }
})();
