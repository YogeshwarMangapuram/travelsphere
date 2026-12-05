import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send, MapPin, Clock, Ticket, ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const SUGGESTIONS = [
  {
    en: 'Best 1-day Warangal itinerary?',
    te: '1-రోజు వరంగల్ టూర్ ప్లాన్ చెప్పండి?',
    replyEn:
      '1-Day Greater Warangal Circuit:\n• 06:30 AM – Thousand Pillar Temple (Hanamkonda): Beat crowds & admire the Nandi monolith.\n• 08:30 AM – Bhadrakali Temple & Lake Bund: Morning darshan and lakeside walk.\n• 10:30 AM – Padmakshi Temple & Siddheshwara Temple.\n• 01:00 PM – Lunch at Hanamkonda Chowrasta (try hot Sarvapindi & Telangana meals).\n• 03:30 PM – Warangal Fort, Kakatiya Kala Thoranam & Khush Mahal.\n• 06:30 PM – Warangal Fort Sound & Light Show or Kakatiya Musical Garden.',
    replyTe:
      '1-రోజు వరంగల్ ప్రయాణ ప్రణాళిక:\n• ఉదయం 6:30 – వేయి స్తంభాల గుడి (హన్మకొండ) దర్శనం.\n• ఉదయం 8:30 – భద్రకాళి ఆలయం & చెరువు కట్ట.\n• ఉదయం 10:30 – పద్మాక్షి గుట్ట & సిద్ధేశ్వర ఆలయం.\n• మధ్యాహ్నం 1:00 – హన్మకొండ చౌరస్తాలో సర్వపిండి & తెలంగాణ భోజనం.\n• మధ్యాహ్నం 3:30 – వరంగల్ కోట, కాకతీయ కళా తోరణం & ఖుష్ మహల్.\n• సాయంత్రం 6:30 – కోటలో సౌండ్ & లైట్ షో లేదా కాకతీయ మ్యూజికల్ గార్డెన్.',
  },
  {
    en: '2-day Warangal, Ramappa & Laknavaram plan?',
    te: '2-రోజుల వరంగల్, రామప్ప & లక్నవరం ప్లాన్?',
    replyEn:
      '2-Day Heritage & Nature Circuit:\n• Day 1 (City Heritage): Thousand Pillar Temple → Bhadrakali Temple → Padmakshi Temple → Warangal Fort & Kala Thoranam → Musical Garden.\n• Day 2 (Mulugu Forest Circuit): Drive 70 km to UNESCO Ramappa Temple (6:30 AM) → Ramappa Lake → Laknavaram Lake & 160m Hanging Bridge (lunch & boating) → Bogatha Waterfall (monsoon/winter).',
    replyTe:
      '2-రోజుల వారసత్వ & ప్రకృతి యాత్ర:\n• మొదటి రోజు (నగర దర్శనం): వేయి స్తంభాల గుడి → భద్రకాళి ఆలయం → పద్మాక్షి గుట్ట → వరంగల్ కోట → మ్యూజికల్ గార్డెన్.\n• రెండవ రోజు (ములుగు అటవీ యాత్ర): ఉదయం 6:30కి యునెస్కో రామప్ప ఆలయం (70 కి.మీ) → రామప్ప చెరువు → లక్నవరం చెరువు & వేలాడే వంతెన → బొగత జలపాతం.',
  },
  {
    en: 'Warangal Fort timings & Sound & Light Show?',
    te: 'వరంగల్ కోట సమయాలు & సౌండ్ అండ్ లైట్ షో వివరాలు?',
    replyEn:
      'Warangal Fort & Kakatiya Kala Thoranam:\n• Monument Timings: 8:00 AM – 6:00 PM (Open all days).\n• Entry Fee: ₹15–₹25 for Indian visitors (Free for children under 15); ₹200–₹300 for foreign tourists.\n• Sound & Light Show: Evening show around 6:30 PM (Telugu) & 7:30 PM (English/Telugu), ₹40 Adults / ₹20 Children.\n• Must-See: The four 12th-century monolithic Kala Thoranam gateways, Swayambhu Temple ruins, and Khush Mahal.',
    replyTe:
      'వరంగల్ కోట & కాకతీయ కళా తోరణం వివరాలు:\n• సమయాలు: ఉదయం 8:00 నుండి సాయంత్రం 6:00 వరకు (ప్రతిరోజూ).\n• ప్రవేశ రుసుము: భారతీయులకు ₹15–₹25 (15 ఏళ్ల లోపు పిల్లలకు ఉచితం); విదేశీయులకు ₹200–₹300.\n• సౌండ్ & లైట్ షో: సాయంత్రం 6:30 (తెలుగు) & 7:30 (ఇంగ్లీష్/తెలుగు), పెద్దలకు ₹40 / పిల్లలకు ₹20.',
  },
  {
    en: 'Ramappa Temple (UNESCO) timings & floating bricks?',
    te: 'రామప్ప ఆలయ సమయాలు & తేలియాడే ఇటుకల ప్రత్యేకత?',
    replyEn:
      'Ramappa Temple (Rudreshwara Swamy, Palampet):\n• Timings: 6:00 AM – 6:00 PM daily (Morning Abhishekam around 7:00 AM; Evening Aarti at 5:30 PM).\n• Entry Fee: Free darshan for all visitors.\n• Architectural Marvel: Built in 1213 AD under Ganapati Deva and named after chief sculptor Ramappa. Its vimana tower uses porous lightweight "floating bricks" that float on water, resting on an earthquake-resistant sandbox foundation.',
    replyTe:
      'రామప్ప ఆలయం (రుద్రేశ్వర స్వామి, పాలంపేట):\n• సమయాలు: ప్రతిరోజూ ఉదయం 6:00 నుండి సాయంత్రం 6:00 వరకు.\n• ప్రవేశ రుసుము: ఉచిత దర్శనం.\n• ప్రత్యేకత: 1213వ సంవత్సరంలో నిర్మించబడిన యునెస్కో ప్రపంచ వారసత్వ కట్టడం. దీని గోపురం నీటిపై తేలియాడే తేలికపాటి ఇటుకలతో (Floating Bricks) మరియు భూకంపాలను తట్టుకునే శాండ్‌బాక్స్ టెక్నాలజీతో నిర్మించబడింది.',
  },
  {
    en: 'Tell me about Thousand Pillar Temple',
    te: 'వేయి స్తంభాల గుడి విశేషాలు చెప్పండి',
    replyEn:
      'Thousand Pillar Temple (Rudreswara Swamy Temple, Hanamkonda):\n• Timings: 5:00 AM – 9:00 PM daily | Entry: Free.\n• Built in 1163 AD by Kakatiya King Rudra Deva in star-shaped Trikutalayam style dedicated to Shiva, Vishnu, and Surya.\n• Highlights: 1,000 intricately carved pillars aligned so no pillar blocks your view of the sanctum, plus a glossy 6-foot monolithic black basalt Nandi.',
    replyTe:
      'వేయి స్తంభాల గుడి (రుద్రేశ్వర స్వామి ఆలయం, హన్మకొండ):\n• సమయాలు: ఉదయం 5:00 నుండి రాత్రి 9:00 వరకు | ప్రవేశం: ఉచితం.\n• 1163 ADలో కాకతీయ రాజు రుద్రదేవుడు నక్షత్ర ఆకారపు త్రికూటాలయ శైలిలో నిర్మించారు. నల్ల గ్రానైట్‌తో చెక్కిన ఏకశిలా నంది విగ్రహం ఇక్కడ ప్రధాన ఆకర్షణ.',
  },
  {
    en: 'Laknavaram Lake boating & suspension bridge?',
    te: 'లక్నవరం చెరువు బోటింగ్ & వేలాడే వంతెన వివరాలు?',
    replyEn:
      'Laknavaram Lake & Hanging Bridge (Govindaraopet, ~70 km from Warangal):\n• Timings: 8:00 AM – 5:30 PM (extended on weekends).\n• Entry & Boating: ₹10 entry; ₹50 shared boat ride; ~₹300 speedboat.\n• Highlights: Walk across the 160-meter yellow suspension bridge connecting forested islands, enjoy lakeside Telangana meals, and combine with Ramappa Temple (15 km away).',
    replyTe:
      'లక్నవరం చెరువు & వేలాడే వంతెన (వరంగల్ నుండి 70 కి.మీ):\n• సమయాలు: ఉదయం 8:00 నుండి సాయంత్రం 5:30 వరకు.\n• రుసుము: ప్రవేశం ₹10; బోటింగ్ ₹50 నుండి ప్రారంభం.\n• ప్రత్యేకత: అటవీ ద్వీపాలను కలిపే 160 మీటర్ల వేలాడే వంతెనపై నడక మరియు బోటింగ్ ప్రధాన ఆకర్షణలు.',
  },
  {
    en: 'Sunset spots near Hanamkonda',
    te: 'హన్మకొండ దగ్గర సూర్యాస్తమయ ప్రదేశాలు ఏవి?',
    replyEn:
      'Top Sunset Spots in Warangal & Hanamkonda:\n1. Bhadrakali Bund Promenade: Golden reflections behind Bhadrakali Temple and giant rock formations (5:15 PM – 6:15 PM).\n2. Waddepally Lake Bund: Quiet lakeside walkway right in Hanamkonda.\n3. Ekashila Hillock (Warangal Fort): 360° panoramic view of the old fort walls at dusk.\n4. Ramappa Lake Bund: Scenic sunset over forested hills after temple darshan.',
    replyTe:
      'హన్మకొండ & వరంగల్‌లో ఉత్తమ సూర్యాస్తమయ ప్రదేశాలు:\n1. భద్రకాళి చెరువు కట్ట: ఆలయ వెనుక నీటిలో బంగారు సూర్యాస్తమయ దృశ్యం.\n2. వడ్డేపల్లి చెరువు కట్ట: హన్మకొండలో ప్రశాంతమైన సాయంత్రపు నడకకు అనువైనది.\n3. ఏకశిల గుట్ట (వరంగల్ కోట): కోట గోడల పైనుండి 360° వీక్షణ.',
  },
  {
    en: 'Best waterfalls & wildlife near Warangal?',
    te: 'వరంగల్ దగ్గర జలపాతాలు & వన్యప్రాణి కేంద్రాలు?',
    replyEn:
      'Nature, Waterfalls & Wildlife Circuits:\n• Bogatha Waterfall (120 km): Known as the "Niagara of Telangana" — best from August to January.\n• Bheemuni Paadam Waterfall (52 km, Gudur): Scenic multi-tier cascade inside lush forest.\n• Pakhal Lake & Wildlife Sanctuary (50 km): 13th-century Kakatiya lake surrounded by teak forests and spotted deer.\n• Kakatiya Zoological Park (Hanamkonda): Family-friendly wildlife park within city limits.',
    replyTe:
      'వరంగల్ సమీపంలోని జలపాతాలు & వన్యప్రాణి కేంద్రాలు:\n• బొగత జలపాతం (120 కి.మీ): "తెలంగాణ నయాగరా"గా ప్రసిద్ధి (ఆగస్టు–జనవరి ఉత్తమం).\n• భీముని పాదం జలపాతం (52 కి.మీ, గూడూరు).\n• పాకాల చెరువు & వన్యప్రాణి అభయారణ్యం (50 కి.మీ).\n• కాకతీయ జూలాజికల్ పార్క్ (హన్మకొండ).',
  },
  {
    en: 'Famous Telangana food & local crafts?',
    te: 'వరంగల్ ప్రసిద్ధ వంటకాలు & హస్తకళలు ఏవి?',
    replyEn:
      'Must-Try Food & GI-Tagged Crafts:\n• Food: Crispy Sarvapindi (rice-flour & chana dal pancake) around Hanamkonda Chowrasta, Sakinalu, Jonna Rotte, and spicy Telangana Kodi Kura.\n• Crafts: GI-tagged Warangal Durries (handwoven cotton & wool rugs from Kothawada) and Pembarthi Brassware (sheet-metal temple art near Jangaon).',
    replyTe:
      'తప్పక రుచి చూడవలసిన వంటకాలు & హస్తకళలు:\n• వంటకాలు: హన్మకొండ చౌరస్తాలో వేడివేడి సర్వపిండి, సకినాలు, జొన్న రొట్టె & తెలంగాణ కోడి కూర.\n• హస్తకళలు: GI ట్యాగ్ పొందిన వరంగల్ తివాచీలు (Durries) మరియు పెంబర్తి ఇత్తడి కళాఖండాలు.',
  },
  {
    en: 'How to reach Warangal from Hyderabad?',
    te: 'హైదరాబాద్ నుండి వరంగల్ ఎలా చేరుకోవాలి?',
    replyEn:
      'Hyderabad to Warangal / Hanamkonda (145 km):\n• By Train (Fastest): 2.5 to 3 hours to Kazipet Jn (KZJ) or Warangal (WL) via Secunderabad.\n• By Road / Bus: ~3 hours via NH-163 (Bhongir – Jangaon – Kazipet – Hanamkonda). Frequent TSRTC Super Luxury & Rajdhani buses run from Uppal & MGBS.',
    replyTe:
      'హైదరాబాద్ నుండి వరంగల్ ప్రయాణ మార్గాలు (145 కి.మీ):\n• రైలు ద్వారా: సికింద్రాబాద్ నుండి కాజీపేట (KZJ) లేదా వరంగల్ (WL) స్టేషన్లకు 2.5 – 3 గంటలు.\n• రోడ్డు / బస్సు ద్వారా: NH-163 ద్వారా సుమారు 3 గంటలు (ఉప్పల్ & MGBS నుండి నిరంతరం TSRTC బస్సులు ఉన్నాయి).',
  },
];

function buildSmartReply(rawQuery, lang) {
  const q = rawQuery.trim().toLowerCase();

  // 1. Exact or strong match against curated bilingual Q&A
  const exactQa = SUGGESTIONS.find(
    (s) => s.en.toLowerCase() === q || s.te.toLowerCase() === q
  );
  if (exactQa) {
    return {
      text: lang === 'te' ? exactQa.replyTe : exactQa.replyEn,
      matchedPlace: null,
    };
  }

  // 2. Dynamic lookup across all 30 Warangal destinations
  const matchedPlace = DESTINATIONS.find((place) => {
    const cleanName = place.name.toLowerCase();
    const shortName = cleanName.split('(')[0].split('&')[0].trim();
    const idWords = place.id.replace(/-/g, ' ');
    return (
      q.includes(shortName) ||
      (place.teluguName && q.includes(place.teluguName.toLowerCase())) ||
      idWords.split(' ').filter((w) => w.length > 4).some((w) => q.includes(w))
    );
  });

  if (matchedPlace) {
    const enText =
      `${matchedPlace.name} (${matchedPlace.locality}):\n` +
      `• Category & Era: ${matchedPlace.category} · ${matchedPlace.era}\n` +
      `• Timings: ${matchedPlace.timings}\n` +
      `• Entry Fee: ${matchedPlace.entryFee}\n` +
      `• Best Time: ${matchedPlace.bestTime} (${matchedPlace.estimatedDuration})\n` +
      `• Highlights: ${matchedPlace.summary}` +
      (matchedPlace.localFood ? `\n• Local Food Tip: ${matchedPlace.localFood}` : '');

    const teText =
      `${matchedPlace.teluguName || matchedPlace.name} (${matchedPlace.locality}):\n` +
      `• సమయాలు: ${matchedPlace.timings}\n` +
      `• ప్రవేశ రుసుము: ${matchedPlace.entryFee}\n` +
      `• ఉత్తమ సమయం: ${matchedPlace.bestTime}\n` +
      `• వివరాలు: ${matchedPlace.summary}`;

    return {
      text: lang === 'te' ? teText : enText,
      matchedPlace,
    };
  }

  // 3. Topic keyword fallbacks
  if (q.includes('itinerary') || q.includes('plan') || q.includes('1-day') || q.includes('1 day')) {
    return { text: lang === 'te' ? SUGGESTIONS[0].replyTe : SUGGESTIONS[0].replyEn, matchedPlace: null };
  }
  if (q.includes('2-day') || q.includes('2 day') || q.includes('ramappa')) {
    return { text: lang === 'te' ? SUGGESTIONS[1].replyTe : SUGGESTIONS[1].replyEn, matchedPlace: null };
  }
  if (q.includes('fort') || q.includes('thoranam') || q.includes('light show')) {
    return { text: lang === 'te' ? SUGGESTIONS[2].replyTe : SUGGESTIONS[2].replyEn, matchedPlace: null };
  }
  if (q.includes('sunset') || q.includes('evening')) {
    return { text: lang === 'te' ? SUGGESTIONS[6].replyTe : SUGGESTIONS[6].replyEn, matchedPlace: null };
  }
  if (q.includes('waterfall') || q.includes('wildlife') || q.includes('bogatha') || q.includes('pakhal')) {
    return { text: lang === 'te' ? SUGGESTIONS[7].replyTe : SUGGESTIONS[7].replyEn, matchedPlace: null };
  }
  if (q.includes('food') || q.includes('sarvapindi') || q.includes('craft') || q.includes('durries')) {
    return { text: lang === 'te' ? SUGGESTIONS[8].replyTe : SUGGESTIONS[8].replyEn, matchedPlace: null };
  }
  if (q.includes('hyderabad') || q.includes('reach') || q.includes('train') || q.includes('bus')) {
    return { text: lang === 'te' ? SUGGESTIONS[9].replyTe : SUGGESTIONS[9].replyEn, matchedPlace: null };
  }

  return {
    text:
      lang === 'te'
        ? 'నేను వరంగల్ & హన్మకొండలోని 30 పర్యాటక ప్రదేశాల సమయాలు, ప్రవేశ రుసుములు, 1-రోజు / 2-రోజుల టూర్ ప్లాన్లు మరియు ప్రసిద్ధ వంటకాల గురించి చెప్పగలను. క్రింది ప్రశ్నలలో ఒకదానిని ఎంచుకోండి లేదా ఏదైనా ఆలయం/కోట పేరు టైప్ చేయండి!'
        : 'I have verified timings, entry fees, routes, and history for all 30 Greater Warangal & Mulugu destinations! Tap any suggested question below or type the name of any monument, temple, lake, or waterfall.',
    matchedPlace: null,
  };
}

export default function AiAssistant() {
  const [lang, setLang] = useState('en');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaskaram! Ask me anything about Warangal Fort, Ramappa Temple, Thousand Pillar Temple, Laknavaram Lake, timings, or 1-day & 2-day itineraries in English or తెలుగు.',
      matchedPlace: null,
    },
  ]);

  const sendMessage = (questionText) => {
    const clean = questionText.trim();
    if (!clean) return;
    const reply = buildSmartReply(clean, lang);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: clean },
      { sender: 'ai', text: reply.text, matchedPlace: reply.matchedPlace },
    ]);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      {/* Header */}
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-5 sm:p-6 flex items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-white">
              TravelSphere AI Guide
            </h1>
            <p className="text-xs text-white/75">
              Bilingual Kakatiya Heritage & 30-Destination Route Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center bg-black/25 p-1 rounded-full">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${
              lang === 'en' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('te')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${
              lang === 'te' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
            }`}
          >
            తెలుగు
          </button>
        </div>
      </div>

      {/* Chat Feed */}
      <div className="bg-white rounded-3xl border border-[#123D35]/10 p-5 sm:p-6 min-h-[280px] max-h-[440px] overflow-y-auto space-y-4 shadow-xs">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#123D35] text-white font-medium'
                  : 'bg-[#F6F4EE] text-[#123D35] border border-[#123D35]/10'
              }`}
            >
              {msg.text}

              {msg.matchedPlace && (
                <div className="mt-3 pt-3 border-t border-[#123D35]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-[11px] font-bold text-[#123D35]/75">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" />
                      {msg.matchedPlace.locality}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#DDAA62]" />
                      {msg.matchedPlace.estimatedDuration}
                    </span>
                  </div>
                  <Link
                    to={`/destination/${msg.matchedPlace.id}`}
                    className="inline-flex items-center gap-1 bg-[#123D35] text-[#F6F4EE] text-[11px] font-extrabold px-3 py-1.5 rounded-lg"
                  >
                    Open Full Guide <ArrowRight className="w-3 h-3 text-[#DDAA62]" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 10 Curated Quick-Tap Suggestion Questions */}
      <div className="space-y-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#123D35]/60 px-1 block">
          {lang === 'te' ? 'త్వరిత ప్రశ్నలు (నొక్కండి):' : 'Popular Questions (Tap for Instant Answer):'}
        </span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((item, idx) => {
            const label = lang === 'te' ? item.te : item.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => sendMessage(label)}
                className="bg-white hover:bg-[#123D35] hover:text-white text-[#123D35] text-xs font-bold px-3.5 py-2 rounded-full border border-[#123D35]/15 transition shadow-2xs text-left"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="bg-white rounded-2xl p-2 border border-[#123D35]/15 flex items-center gap-2 shadow-sm"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'te'
              ? 'ఏదైనా ఆలయం, కోట లేదా రూట్ గురించి అడగండి...'
              : 'Ask about any of the 30 places, timings, tickets, or itineraries...'
          }
          className="flex-1 bg-transparent text-sm text-[#123D35] px-3 py-2 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl flex items-center gap-1.5 transition"
        >
          <Send className="w-3.5 h-3.5 text-[#DDAA62]" /> Send
        </button>
      </form>
    </div>
  );
}
