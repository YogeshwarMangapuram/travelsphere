import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Send,
  MapPin,
  Clock,
  ArrowRight,
  Volume2,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const SUGGESTIONS = [
  {
    en: 'Plan a 2-day Warangal & Ramappa trip with budget',
    te: 'బడ్జెట్‌తో 2-రోజుల వరంగల్ & రామప్ప టూర్ ప్లాన్ చేయండి',
  },
  {
    en: 'Compare Ramappa Temple vs Thousand Pillar Temple',
    te: 'రామప్ప ఆలయం vs వేయి స్తంభాల గుడి పోలిక చెప్పండి',
  },
  {
    en: 'Explain Kakatiya Sandbox Architecture in simple terms',
    te: 'కాకతీయ శాండ్‌బాక్స్ టెక్నాలజీ గురించి సులభంగా వివరించండి',
  },
  {
    en: 'How does TravelSphere Route Planner & SOS work?',
    te: 'TravelSphere రూట్ ప్లానర్ & SOS ఎలా పనిచేస్తాయి?',
  },
  {
    en: 'Write a short Instagram caption for Warangal Fort',
    te: 'వరంగల్ కోట కోసం ఒక మంచి ఇన్‌స్టాగ్రామ్ క్యాప్షన్ రాయండి',
  },
  {
    en: 'Best sunset spots & famous Telangana food in Warangal?',
    te: 'వరంగల్‌లో ఉత్తమ సూర్యాస్తమయ ప్రదేశాలు & ప్రసిద్ధ వంటకాలు ఏవి?',
  },
];

function findMentionedDestination(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  return (
    DESTINATIONS.find((place) => {
      const cleanName = place.name.toLowerCase();
      const shortName = cleanName.split('(')[0].split('&')[0].trim();
      const idPhrase = place.id.replace(/-/g, ' ');
      return (
        q.includes(shortName) ||
        q.includes(idPhrase) ||
        (place.teluguName && q.includes(place.teluguName.toLowerCase()))
      );
    }) || null
  );
}

// Inline formatter for **bold** and `code`
function renderInline(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-[#123D35]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="bg-[#123D35]/10 text-[#123D35] px-1.5 py-0.5 rounded text-[11px] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Full Markdown block formatter (Tables, Headings, Bullets, Numbered Lists, Dividers)
function FormattedMessage({ text }) {
  const lines = String(text || '').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} className="border-[#123D35]/10 my-2.5" />);
      i += 1;
      continue;
    }

    // Markdown Table block
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      const parsedRows = tableLines
        .filter((row) => !/^\|[\s:-]+\|$/.test(row.replace(/\|/g, '|').replace(/[^|:\s-]/g, 'x')) && !/^\|(\s*:?-+:?\s*\|)+$/.test(row))
        .map((row) =>
          row
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim())
        );

      if (parsedRows.length > 0) {
        const [header, ...body] = parsedRows;
        blocks.push(
          <div
            key={`tbl-${i}`}
            className="overflow-x-auto my-2.5 rounded-xl border border-[#123D35]/15 bg-white shadow-2xs"
          >
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#123D35] text-[#F6F4EE]">
                  {header.map((col, cIdx) => (
                    <th key={cIdx} className="px-3 py-2 font-extrabold whitespace-nowrap">
                      {col.replace(/\*\*/g, '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#123D35]/10">
                {body.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#F6F4EE]/60' : 'bg-white'}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-2 align-top text-[#123D35]/90">
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Headings (#, ##, ###)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      blocks.push(
        <h3
          key={`h-${i}`}
          className="text-sm sm:text-base font-extrabold text-[#123D35] pt-2 pb-0.5"
        >
          {renderInline(headingMatch[2])}
        </h3>
      );
      i += 1;
      continue;
    }

    // Bullet list items (- or * or •)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1 my-1.5">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list items (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1 my-1.5">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    blocks.push(
      <p key={`p-${i}`} className="leading-relaxed my-1">
        {renderInline(trimmed)}
      </p>
    );
    i += 1;
  }

  return <div className="space-y-1">{blocks}</div>;
}

export default function AiAssistant() {
  const [lang, setLang] = useState('en');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const feedRef = useRef(null);

  const initialGreeting = {
    sender: 'ai',
    text: 'Namaskaram! I am TravelSphere AI. Ask me anything — from Warangal & Mulugu itineraries, monument history, and local food to general knowledge, coding, writing, or TravelSphere site features.',
    matchedPlace: null,
  };

  const [messages, setMessages] = useState([initialGreeting]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/[•*#`|:-]/g, ' '));
    utter.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
  };

  const copyText = (text, idx) => {
    navigator.clipboard?.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const sendMessage = async (questionText) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    const userMsg = { sender: 'user', text: clean };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const matchedPlace = findMentionedDestination(clean);

    try {
      const catalogSummary = DESTINATIONS.map(
        (d) =>
          `${d.name} (${d.locality}) | ${d.category} | Timings: ${d.timings} | Fee: ${d.entryFee} | Best: ${d.bestTime}`
      ).join('\n');

      const conversationPayload = nextHistory
        .filter((_, idx) => idx > 0)
        .map((m) => ({ sender: m.sender, text: m.text }));

      const res = await fetch('/api/ai-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversationPayload,
          lang,
          catalogSummary,
        }),
      });

      const data = await res.json();

      if (res.ok && data?.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: data.reply,
            matchedPlace,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `AI connection note: ${data?.error || 'Could not reach Gemini API'}.`,
            matchedPlace,
          },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Network error reaching /api/ai-guide (${err?.message || 'offline'}).`,
          matchedPlace,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      {/* Header */}
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-white">
                TravelSphere AI
              </h1>
              <span className="bg-white/15 text-[#DDAA62] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                Gemini Powered
              </span>
            </div>
            <p className="text-xs text-white/75 mt-0.5">
              Ask Anything · Warangal & Mulugu Expert · Multi-Turn Memory · English & తెలుగు
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMessages([initialGreeting])}
            title="New Chat"
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> New Chat
          </button>

          <div className="flex items-center bg-black/25 p-1 rounded-full">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === 'en' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('te')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === 'te' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </div>

      {/* Chat Feed */}
      <div
        ref={feedRef}
        className="bg-white rounded-3xl border border-[#123D35]/10 p-5 sm:p-6 min-h-[340px] max-h-[540px] overflow-y-auto space-y-4 shadow-xs"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[94%] sm:max-w-[86%] rounded-2xl px-4 py-3.5 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#123D35] text-white font-medium'
                  : 'bg-[#F6F4EE] text-[#123D35] border border-[#123D35]/10'
              }`}
            >
              {msg.sender === 'ai' ? (
                <FormattedMessage text={msg.text} />
              ) : (
                <div>{msg.text}</div>
              )}

              {msg.sender === 'ai' && (
                <div className="mt-3 pt-2.5 border-t border-[#123D35]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(msg.text)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35]/70 hover:text-[#123D35] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#DDAA62]" /> Listen
                    </button>
                    <button
                      type="button"
                      onClick={() => copyText(msg.text, idx)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35]/70 hover:text-[#123D35] cursor-pointer"
                    >
                      {copiedIdx === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#DDAA62]" /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  {msg.matchedPlace && (
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35]/70">
                        <MapPin className="w-3 h-3 text-[#DDAA62]" /> {msg.matchedPlace.locality}
                        <Clock className="w-3 h-3 text-[#DDAA62] ml-1" />{' '}
                        {msg.matchedPlace.estimatedDuration}
                      </span>
                      <Link
                        to={`/destination/${msg.matchedPlace.id}`}
                        className="inline-flex items-center gap-1 bg-[#123D35] text-[#F6F4EE] text-[11px] font-extrabold px-3 py-1.5 rounded-lg"
                      >
                        Open Guide <ArrowRight className="w-3 h-3 text-[#DDAA62]" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start">
            <div className="bg-[#F6F4EE] text-[#123D35]/75 text-xs font-bold px-4 py-3 rounded-2xl border border-[#123D35]/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DDAA62] animate-ping" />
              Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Starter Prompts */}
      <div className="space-y-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#123D35]/60 px-1 block">
          {lang === 'te' ? 'ఉదాహరణ ప్రశ్నలు (నొక్కండి):' : 'Try Asking Anything:'}
        </span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((item, idx) => {
            const label = lang === 'te' ? item.te : item.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => sendMessage(label)}
                className="bg-white hover:bg-[#123D35] hover:text-white text-[#123D35] text-xs font-bold px-3.5 py-2 rounded-full border border-[#123D35]/15 transition shadow-2xs text-left cursor-pointer"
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
              ? 'ఏదైనా ప్రశ్న అడగండి...'
              : 'Ask anything — travel, coding, study, history, or Warangal guides...'
          }
          className="flex-1 bg-transparent text-sm text-[#123D35] px-3 py-2 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5 text-[#DDAA62]" /> Send
        </button>
      </form>
    </div>
  );
}
