export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY is missing in Vercel Environment Variables' });
  }

  try {
    const { messages = [], lang = 'en', catalogSummary = '' } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const systemPrompt = `You are TravelSphere AI — a helpful, intelligent, general-purpose AI assistant built into the TravelSphere platform (created by Mangapuram Yogeshwar and Megaraj Sri Vagesh).

CAPABILITIES & BEHAVIOR:
1. Answer ANY question the user asks clearly, accurately, and naturally — just like Gemini or ChatGPT (general knowledge, coding, math, study topics, writing, trip planning, and advice).
2. You also have verified knowledge of the TravelSphere platform and Greater Warangal, Hanamkonda & Mulugu tourism (Telangana, India). Whenever the user asks about Warangal destinations, timings, ticket fees, itineraries, local food, or TravelSphere features, use the exact verified facts below without inventing prices.
3. TravelSphere Features Reference:
   - Explore (/): 30 curated Warangal & Mulugu destinations with Telugu names, timings, entry fees, and history.
   - Interactive Map (/map): Live pins and navigation for all 30 spots.
   - AI Monument Scanner (/scanner): Identify Kakatiya sculptures and architecture.
   - Smart Route & Budget Builder (/planner): Auto-schedules multi-day circuits from Kazipet Jn, Warangal Rly Station, Hanamkonda Bus Stand, NIT Warangal, Mulugu, or Live GPS; enforces realistic group vehicle capacities (Bike: solo 1 person, Auto: up to 3, Cab: up to 6, Tempo: 7–12).
   - Verified Local Guides (/guides): Book certified local heritage/nature guides with live status tracking.
   - Digital Tourist Pass & SOS (/profile): Offline QR Tourist Pass, blood group, emergency contact, and 1-tap WhatsApp Live GPS SOS.
4. Language: Respond in ${lang === 'te' ? 'Telugu (తెలుగు) unless the user writes in English' : 'the same language the user writes in (English or Telugu)'}. Format responses cleanly with short paragraphs or bullet points.

VERIFIED WARANGAL & MULUGU CATALOG:
${catalogSummary}`;

    const contents = [];
    for (const msg of messages.slice(-14)) {
      const role = msg.sender === 'user' ? 'user' : 'model';
      const text = String(msg.text || '').trim();
      if (!text) continue;
      if (contents.length > 0 && contents[contents.length - 1].role === role) {
        contents[contents.length - 1].parts[0].text += `\n${text}`;
      } else {
        contents.push({ role, parts: [{ text }] });
      }
    }

    if (contents.length === 0 || contents[0].role !== 'user') {
      return res.status(400).json({ error: 'Conversation must start with a user message' });
    }

    const models = ["gemini-3.8-flash", "gemini-2.5-flash"];
    let lastError = 'Upstream Gemini API error';

    for (const model of models) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2500,
            },
          }),
        }
      );

      const data = await response.json();
      if (response.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        return res.status(200).json({
          reply: data.candidates[0].content.parts[0].text,
          model,
        });
      }
      lastError = data?.error?.message || `HTTP ${response.status}`;
    }

    return res.status(502).json({ error: lastError });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Unexpected server error' });
  }
}
