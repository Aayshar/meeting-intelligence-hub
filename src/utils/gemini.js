export async function askGemini(prompt) {
  try {
    const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );
    const data = await response.json();
    console.log('Full API response:', JSON.stringify(data));
    if (data.error) {
      console.error('API Error:', data.error.message);
      return null;
    }
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (err) {
    console.error('Fetch error:', err);
    return null;
  }
}