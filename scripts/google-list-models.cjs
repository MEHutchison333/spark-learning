const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const dotenv = require('dotenv');
dotenv.config();

(async () => {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!key) return console.error('No API key in env');
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
    console.log('Querying models list...');
    const res = await fetch(url);
    const body = await res.text();
    console.log('Status:', res.status);
    try { console.log(JSON.stringify(JSON.parse(body), null, 2)); } catch (e) { console.log(body); }
  } catch (err) {
    console.error('Error listing models:', err);
  }
})();
