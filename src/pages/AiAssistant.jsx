import { useState } from 'react';
import { Sparkles, Send, Bot, User } from 'lucide-react';

const KNOWLEDGE_BASE = {
  EN: [
    {
      keys: ['fort', 'thoranam', 'rudrama', 'sound'],
      answer:
        'Warangal Fort (12th–13th century) is open 9:00 AM – 7:00 PM (Entry: ₹25). Visit around 4:30 PM to photograph the four Kakatiya Kala Thoranam stone arches and catch the 7:00 PM Sound & Light show.',
    },
    {
      keys: ['thousand', 'pillar', 'rudreswara', 'hanamkonda'],
      answer:
        'Thousand Pillar Temple in Hanamkonda (built 1163 CE by King Rudra Deva) is open 5:00 AM – 9:00 PM with free entry. Don’t miss the star-shaped platform and the monolithic black basalt Nandi.',
    },
    {
      keys: ['bhadrakali', 'temple', 'bund'],
      answer:
        'Bhadrakali Temple (625 CE) sits on a scenic hilltop between Hanamkonda and Warangal. Visit between 5:00 PM and 6:30 PM for evening darshan and a sunset walk along the Bhadrakali Bund promenade.',
    },
    {
      keys: ['1 day', 'one day', 'itinerary', 'plan', 'trip'],
      answer:
        'Ideal 1-Day Warangal Plan: 1) Thousand Pillar Temple (7:30 AM) → 2) Bhadrakali Temple (9:30 AM) → 3) Warangal Fort & Kala Thoranam (4:00 PM) → 4) Waddepally Lake Sunset (6:00 PM).',
    },
  ],
  TE: [
    {
      keys: ['fort', 'కోట', 'తోరణం'],
      answer:
        'వరంగల్ కోట ఉదయం 9:00 నుండి రాత్రి 7:00 వరకు తెరిచి ఉంటుంది (ప్రవేశ రుసుము ₹25). సాయంత్రం 4:30కి వెళితే కాకతీయ కళా తోరణం మరియు రాత్రి 7:00 గంటల సౌండ్ & లైట్ షో చూడవచ్చు.',
    },
    {
      keys: ['thousand', 'వేయి', 'స్తంభాల', 'గుడి'],
      answer:
        'హన్మకొండలోని వేయి స్తంభాల గుడి (క్రీ.శ. 1163లో రుద్రదేవుడు నిర్మించారు) ఉదయం 5:00 నుండి రాత్రి 9:00 వరకు తెరిచి ఉంటుంది. ప్రవేశం ఉచితం.',
    },
    {
      keys: ['1 day', 'ప్లాన్', 'ట్రిప్', 'రోజు'],
      answer:
        '1-రోజు వరంగల్ ప్లాన్: ఉదయం వేయి స్తంభాల గుడి → భద్రకాళి దేవాలయం → సాయంత్రం వరంగల్ కోట & కాకతీయ తోరణం → వడ్డేపల్లి చెరువు సూర్యాస్తమయం.',
    },
  ],
};

export default function AiAssistant() {
  const [lang, setLang] = useState('EN');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaskaram! Ask me anything about Warangal Fort, Thousand Pillar Temple, Bhadrakali Temple, timings, or a 1-day itinerary in English or తెలుగు.',
    },
  ]);

  const sendPrompt = (questionText) => {
    const q = (questionText || input).trim();
    if (!q) return;

    const lower = q.toLowerCase();
    const bank = KNOWLEDGE_BASE[lang];
    const match = bank.find((item) => item.keys.some((k) => lower.includes(k)));

    const reply = match
      ? match.answer
      : lang === 'EN'
      ? 'For Warangal & Hanamkonda, start early at Thousand Pillar Temple (Hanamkonda), visit Bhadrakali Temple by late morning, and explore Warangal Fort + Musical Garden after 4:00 PM.'
      : 'వరంగల్ & హన్మకొండ పర్యటన కోసం ఉదయం వేయి స్తంభాల గుడి, తర్వాత భద్రకాళి ఆలయం, సాయంత్రం 4:00 తర్వాత వరంగల్ కోట సందర్శించడం ఉత్తమం.';

    setMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', text: reply }]);
    if (!questionText) setInput('');
  };

  const quickChips =
    lang === 'EN'
      ? [
          'Best 1-day Warangal itinerary?',
          'Warangal Fort timings & entry fee',
          'Tell me about Thousand Pillar Temple',
          'Sunset spots near Hanamkonda',
        ]
      : [
          '1-రోజు వరంగల్ ట్రిప్ ప్లాన్ చెప్పు',
          'వరంగల్ కోట సమయాలు ఏమిటి?',
          'వేయి స్తంభాల గుడి విశేషాలు',
        ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-4">
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-5 sm:p-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">TravelSphere AI Guide</h1>
            <p className="text-xs text-white/75">Bilingual Kakatiya Heritage & Route Assistant</p>
          </div>
        </div>

        <div className="bg-black/25 p-1 rounded-full flex text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('EN')}
            className={`px-3 py-1 rounded-full ${
              lang === 'EN' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/75'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('TE')}
            className={`px-3 py-1 rounded-full ${
              lang === 'TE' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/75'
            }`}
          >
            తెలుగు
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="bg-white rounded-3xl border border-[#123D35]/10 p-5 space-y-4 min-h-[340px] max-h-[440px] overflow-y-auto">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}
          >
            {m.role === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-[#123D35] text-[#DDAA62] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[80%] text-sm px-4 py-3 rounded-2xl leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#123D35] text-[#F6F4EE]'
                  : 'bg-[#F6F4EE] text-[#123D35]'
              }`}
            >
              {m.text}
            </div>
            {m.role === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Prompt Pills */}
      <div className="flex flex-wrap gap-2">
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendPrompt(chip)}
            className="bg-white hover:bg-[#DDAA62]/20 text-[#123D35] border border-[#123D35]/15 text-xs font-semibold px-3.5 py-2 rounded-full transition"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt();
        }}
        className="bg-white rounded-2xl border border-[#123D35]/15 p-2 flex items-center gap-2 shadow-xs"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'EN'
              ? 'Ask about timings, history, or 1-day routes...'
              : 'సమయాలు, చరిత్ర లేదా 1-రోజు ప్లాన్ గురించి అడగండి...'
          }
          className="flex-1 bg-transparent text-sm text-[#123D35] px-3 py-2 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
        >
          <Send className="w-4 h-4 text-[#DDAA62]" /> Send
        </button>
      </form>
    </div>
  );
}