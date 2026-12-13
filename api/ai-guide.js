export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ fallback: true, reason: 'GEMINI_API_KEY not configured' });
  }

  try {
    const { message, lang, catalogSummary } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemPrompt = `You are the official TravelSphere AI Concierge for Greater Warangal, Hanamkonda, and Mulugu (Telangana, India), built by Mangapuram Yogeshwar and Megaraj Sri Vagesh.

STRICT DOMAIN GUARDRAIL:
- You MUST ONLY answer questions related to:
  1. Travel, sightseeing, monuments, temples, lakes, waterfalls, wildlife, history, culture, crafts, food, hotels, safety, weather, and transport in Warangal, Hanamkonda, Kazipet, Mulugu, and Telangana.
  2. How to use the TravelSphere platform (Explore 30 destinations, Interactive Map, AI Monument Scanner, Smart Route & Budget Builder with Bike/Auto/Cab/Tempo capacity logic, Verified Local Guide Booking, Digital Tourist Pass & WhatsApp Live GPS SOS, and Google/Email Sign-In).
- If the user asks about ANYTHING unrelated to travel or TravelSphere (e.g., programming/coding, math, politics, movies, general trivia, homework), politely refuse in 1–2 sentences and invite them to ask about Warangal travel or TravelSphere features.

ACCURACY & LANGUAGE RULES:
- Use ONLY verified facts from the TravelSphere Destination Catalog below when quoting entry fees, timings, ratings, or distances. Never invent fake prices.
- Respond in ${lang === 'te' ? 'Telugu (తెలుగు)' : 'English'} with clean bullet points and concise, helpful travel advice.

TRAVELSPHERE CATALOG:
${catalogSummary || ''}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 600 },
        }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ fallback: true });
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ fallback: true });
    }

    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ fallback: true });
  }
}
