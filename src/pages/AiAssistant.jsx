import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send, Globe, ArrowUpRight } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const STARTERS = {
  en: [
    'Plan a 3-hour heritage trip in Warangal',
    'Tell me the history of Thousand Pillar Temple',
    'Best places for a family visit in Hanamkonda',
    'What is Kakatiya Kala Thoranam?',
  ],
  te: [
    'వరంగల్‌లో 3 గంటల హెరిటేజ్ ట్రిప్ ప్లాన్ చెప్పండి',
    'వెయ్యి స్తంభాల గుడి చరిత్ర వివరించండి',
    'హన్మకొండలో కుటుంబంతో చూడదగ్గ ప్రదేశాలు ఏవి?',
    'కాకతీయ కళా తోరణం ప్రత్యేకత ఏమిటి?',
  ],
};

function generateGroundedReply(question, lang) {
  const q = question.toLowerCase();

  if (lang === 'te') {
    if (q.includes('3') || q.includes('ప్లాన్') || q.includes('trip')) {
      return {
        text: 'వరంగల్ & హన్మకొండలో 3 గంటల హెరిటేజ్ ప్లాన్:\n1. వెయ్యి స్తంభాల గుడి (హన్మకొండ) – ఉదయం దర్శనం మరియు కాకతీయ శిల్పకళ వీక్షణ (సుమారు 1 గంట).\n2. భద్రకాళి ఆలయం & చెరువు – ప్రశాంతమైన సరస్సు దృశ్యాలు (1 గంట).\n3. వరంగల్ కోట & కాకతీయ కళా తోరణం – చారిత్రక రాతి ద్వారాలు (1–1.5 గంటలు).',
        relatedIds: ['thousand-pillar-temple', 'bhadrakali-temple', 'warangal-fort'],
      };
    }
    if (q.includes('వెయ్యి') || q.includes('thousand')) {
      return {
        text: 'వెయ్యి స్తంభాల గుడి (రుద్రేశ్వర స్వామి ఆలయం) క్రీ.శ. 1163లో కాకతీయ రాజు రుద్రదేవునిచే హన్మకొండలో నిర్మించబడింది. ఇది శివుడు, విష్ణువు మరియు సూర్యునికి అంకితం చేయబడిన త్రికూటాలయం.',
        relatedIds: ['thousand-pillar-temple'],
      };
    }
    if (q.includes('తోరణం') || q.includes('thoranam') || q.includes('కోట')) {
      return {
        text: 'కాకతీయ కళా తోరణం 12వ శతాబ్దంలో ఒకే భారీ గ్రానైట్ రాళ్లతో చెక్కబడిన చారిత్రక ద్వారం. ఇది వరంగల్ కోటలో ఉంది మరియు తెలంగాణ రాష్ట్ర అధికారిక చిహ్నంగా గుర్తించబడింది.',
        relatedIds: ['kakatiya-kala-thoranam', 'warangal-fort'],
      };
    }
    return {
      text: 'నమస్కారం! నేను వరంగల్ & హన్మకొండ ప్రయాణ సహాయకుడిని. వరంగల్ కోట, వెయ్యి స్తంభాల గుడి, భద్రకాళి ఆలయం, వడ్డేపల్లి చెరువు లేదా కాకతీయ జూలాజికల్ పార్క్ గురించి అడగండి.',
      relatedIds: ['warangal-fort', 'thousand-pillar-temple'],
    };
  }

  if (q.includes('3-hour') || q.includes('plan') || q.includes('itinerary')) {
    return {
      text: 'Here is a practical 3-hour Warangal & Hanamkonda heritage loop:\n• Stop 1: Thousand Pillar Temple (Hanamkonda) — Explore the 1163 CE star-shaped Kakatiya architecture (~1 hr).\n• Stop 2: Bhadrakali Temple — Visit the hilltop shrine overlooking Bhadrakali Lake (~45 mins).\n• Stop 3: Warangal Fort & Kakatiya Kala Thoranam — Walk through the 12th-century stone gateways (~1.5 hrs).',
      relatedIds: ['thousand-pillar-temple', 'bhadrakali-temple', 'warangal-fort'],
    };
  }
  if (q.includes('thousand') || q.includes('pillar')) {
    return {
      text: 'Built in 1163 CE by Kakatiya King Rudra Deva in Hanamkonda, the Thousand Pillar Temple (Rudreshwara Swamy Temple) is a star-shaped Trikutalayam dedicated to Shiva, Vishnu, and Surya, renowned for its monolithic Nandi and perforated stone screens.',
      relatedIds: ['thousand-pillar-temple'],
    };
  }
  if (q.includes('family') || q.includes('zoo') || q.includes('lake')) {
    return {
      text: 'For a relaxed family outing in Hanamkonda, consider Kakatiya Zoological Park on Hunter Road (wildlife & green trails) followed by an evening walk at Waddepally Lake or Padmakshi Temple.',
      relatedIds: ['kakatiya-zoological-park', 'waddepally-lake', 'padmakshi-temple'],
    };
  }
  if (q.includes('thoranam') || q.includes('fort')) {
    return {
      text: 'Kakatiya Kala Thoranam is a set of four 12th-century monolithic granite arches inside the Warangal Fort complex. Originally framing the Swayambhu Shiva temple, it now serves as the official state emblem of Telangana.',
      relatedIds: ['kakatiya-kala-thoranam', 'warangal-fort'],
    };
  }

  return {
    text: 'I can help you explore verified Warangal and Hanamkonda landmarks including Warangal Fort, Thousand Pillar Temple, Bhadrakali Temple, Waddepally Lake, and Kakatiya Zoological Park. Try asking for a 3-hour itinerary or monument history!',
    relatedIds: ['warangal-fort', 'bhadrakali-temple'],
  };
}

export default function AiAssistant() {
  const [language, setLanguage] = useState('en');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Welcome to TravelSphere AI! Ask me about Warangal & Hanamkonda history, architecture, or quick trip plans in English or Telugu.',
      relatedIds: [],
    },
  ]);

  const sendMessage = (promptText) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    const reply = generateGroundedReply(trimmed, language);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply.text, relatedIds: reply.relatedIds },
    ]);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      {/* Header & Language Toggle */}
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
            <Sparkles className="w-3.5 h-3.5" /> Grounded Travel Assistant
          </div>
          <h1 className="text-2xl font-extrabold text-white">Ask TravelSphere AI</h1>
          <p className="text-xs text-white/75">
            Responses are grounded in verified Warangal & Hanamkonda destination records.
          </p>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-xl self-start">
          <Globe className="w-4 h-4 text-[#DDAA62] ml-2" />
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              language === 'en' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('te')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              language === 'te' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
            }`}
          >
            తెలుగు
          </button>
        </div>
      </div>

      {/* Prompt Starter Cards */}
      <div className="flex flex-wrap gap-2">
        {STARTERS[language].map((starter) => (
          <button
            key={starter}
            type="button"
            onClick={() => sendMessage(starter)}
            className="bg-white hover:bg-[#DDAA62]/20 text-[#123D35] text-xs font-semibold px-3.5 py-2 rounded-full border border-[#123D35]/15 transition text-left"
          >
            {starter}
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <div className="bg-white rounded-3xl border border-[#123D35]/10 p-4 sm:p-6 space-y-4 min-h-[320px]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#123D35] text-[#F6F4EE]'
                  : 'bg-[#F6F4EE] text-[#123D35] border border-[#123D35]/10'
              }`}
            >
              {msg.text}
            </div>

            {/* Linked Destination Suggestion Cards */}
            {msg.relatedIds?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {msg.relatedIds.map((id) => {
                  const place = DESTINATIONS.find((d) => d.id === id);
                  if (!place) return null;
                  return (
                    <Link
                      key={id}
                      to={`/destination/${place.id}`}
                      className="inline-flex items-center gap-1.5 bg-white border border-[#123D35]/20 hover:border-[#123D35] text-xs font-bold text-[#123D35] px-3 py-1.5 rounded-xl transition"
                    >
                      <span>{place.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#DDAA62]" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-[#123D35]/15 shadow-sm"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            language === 'en'
              ? 'Ask about Warangal temples, forts, or trip ideas...'
              : 'వరంగల్ ప్రదేశాల గురించి అడగండి...'
          }
          className="flex-1 bg-transparent px-3 py-2 text-sm text-[#123D35] focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#123D35] text-[#F6F4EE] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 hover:bg-[#0B2621] transition"
        >
          <span>Send</span>
          <Send className="w-4 h-4 text-[#DDAA62]" />
        </button>
      </form>
    </div>
  );
}