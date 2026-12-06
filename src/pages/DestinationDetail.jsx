import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Ticket,
  Sparkles,
  Navigation,
  PlusCircle,
  Bookmark,
  CheckCircle2,
  Sun,
  Volume2,
  Square,
  Utensils,
  Users,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function DestinationDetail({ savedIds = [], onToggleSave, onAddToTrip }) {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState("en");

  const place = DESTINATIONS.find((d) => d.id === id) || DESTINATIONS[0];
  if (!place) return null;

  const isSaved = savedIds.includes(place.id);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
  const nearbyPlaces = DESTINATIONS.filter(
    (d) => d.id !== place.id && d.category === place.category
  ).slice(0, 3);

  const toggleAudioGuide = () => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${place.name}. Located in ${place.locality}. ${place.summary} ${place.history}`
    );
    utter.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };


  const stopAllAudio = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (typeof window !== "undefined" && window.__tsAudio) {
      window.__tsAudio.pause();
      window.__tsAudio.currentTime = 0;
      window.__tsAudio = null;
    }
    setIsSpeaking(false);
  };

  const playTeluguCloudChunks = (fullText) => {
    const chunks = fullText
      .split(/[।.?!\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    let idx = 0;
    const playNext = () => {
      if (idx >= chunks.length) {
        setIsSpeaking(false);
        window.__tsAudio = null;
        return;
      }
      const chunk = chunks[idx++];
      const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=te&q=${encodeURIComponent(chunk)}`;
      const audio = new Audio(url);
      window.__tsAudio = audio;
      audio.onended = playNext;
      audio.onerror = () => {
        // Offline fallback: speak Romanized Telugu summary using Indian voice so it never fails silently
        if ("speechSynthesis" in window) {
          const fallbackText = `${place.name}. Idi ${place.locality} lo unna mukhyamaina Kakatiya charitraka pradesham. Sandarshana samayalu: ${place.timings}. Pravesha rusumu: ${place.entryFee}.`;
          const utt = new SpeechSynthesisUtterance(fallbackText);
          utt.lang = "en-IN";
          utt.rate = 0.92;
          utt.onend = () => setIsSpeaking(false);
          utt.onerror = () => setIsSpeaking(false);
          window.speechSynthesis.speak(utt);
        } else {
          setIsSpeaking(false);
        }
      };
      audio.play().catch(() => audio.onerror());
    };

    setIsSpeaking(true);
    playNext();
  };

  const speakHistory = (targetLang) => {
    const wasSameActive = isSpeaking && targetLang === voiceLang;
    stopAllAudio();
    if (wasSameActive) return;

    setVoiceLang(targetLang);

    const text =
      targetLang === "te"
        ? place.teluguHistory ||
          `${place.teluguName || place.name}. ఇది ${place.locality || "వరంగల్"} ప్రాంతంలో ఉన్న ప్రముఖ పర్యాటక ప్రదేశం. దీని చారిత్రక నేపథ్యం: ${place.era || "కాకతీయ కాలం"}. దర్శన సమయాలు: ${place.timings || "ఉదయం 6 నుండి సాయంత్రం 6 వరకు"}. ప్రవేశ రుసుము: ${place.entryFee || "ఉచితం"}.`
        : `${place.name}. Located in ${place.locality}. ${place.history || place.summary} Visiting timings: ${place.timings}. Entry fee: ${place.entryFee}.`;

    const run = () => {
      const voices = typeof window !== "undefined" && "speechSynthesis" in window
        ? window.speechSynthesis.getVoices()
        : [];

      if (targetLang === "te") {
        const teVoice = voices.find((v) => v.lang.toLowerCase().startsWith("te"));
        if (teVoice) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.voice = teVoice;
          utterance.lang = teVoice.lang;
          utterance.rate = 0.92;
          utterance.onend = () => setIsSpeaking(false);
          utterance.onerror = () => playTeluguCloudChunks(text);
          setIsSpeaking(true);
          window.speechSynthesis.speak(utterance);
        } else {
          playTeluguCloudChunks(text);
        }
        return;
      }

      if (!("speechSynthesis" in window)) return;
      const utterance = new SpeechSynthesisUtterance(text);
      const enVoice =
        voices.find((v) => v.lang.toLowerCase().includes("en-in")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en"));
      if (enVoice) utterance.voice = enVoice;
      utterance.lang = "en-IN";
      utterance.rate = 0.96;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    };

    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        run();
      };
      setTimeout(run, 120);
    } else {
      run();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#123D35] bg-white px-4 py-2 rounded-full border border-[#123D35]/10 hover:bg-[#123D35] hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Explore
        </Link>

        <div className="inline-flex items-center bg-[#123D35] text-[#F6F4EE] rounded-full p-1 shadow-xs border border-[#123D35]/15">
          <button
            type="button"
            onClick={() => speakHistory(voiceLang)}
            className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-extrabold rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-[#DDAA62]" />
            <span>
              {isSpeaking
                ? voiceLang === "te"
                  ? "ఆపండి (Stop)"
                  : "Stop Voice"
                : "Listen to History (AI Voice)"}
            </span>
          </button>
          <div className="flex items-center bg-black/25 rounded-full p-0.5 ml-1">
            <button
              type="button"
              onClick={() => speakHistory("en")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition cursor-pointer ${
                voiceLang === "en"
                  ? "bg-[#DDAA62] text-[#123D35]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => speakHistory("te")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition cursor-pointer ${
                voiceLang === "te"
                  ? "bg-[#DDAA62] text-[#123D35]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-md">
        <div className="relative h-64 sm:h-96 bg-[#123D35]">
          <img
            src={place.image}
            alt={place.name}
            onError={(e) => {
              if (place.fallbackImage && e.currentTarget.src !== place.fallbackImage) {
                e.currentTarget.src = place.fallbackImage;
              }
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <button
            type="button"
            onClick={() => onToggleSave(place.id)}
            className={`absolute top-5 right-5 px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 backdrop-blur-md transition ${
              isSaved
                ? 'bg-[#DDAA62] text-[#123D35]'
                : 'bg-black/45 text-white hover:bg-black/70'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved in Shortlist' : 'Save Place'}
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
            <span className="inline-block bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-3 py-1 rounded-full">
              {place.category} · {place.era}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold">{place.name}</h1>
            <p className="text-sm text-[#DDAA62] font-semibold">{place.teluguName}</p>
          </div>
        </div>

        {/* Interactive Tabs matching Reference Screenshot */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-[#123D35]/10 overflow-x-auto">
          {['Overview', 'History', 'Visitor Info', 'Nearby Places'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-3 text-xs sm:text-sm font-extrabold border-b-2 whitespace-nowrap transition ${
                activeTab === tab
                  ? 'border-[#123D35] text-[#123D35]'
                  : 'border-transparent text-[#123D35]/55 hover:text-[#123D35]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content + Action Sidebar */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            {activeTab === 'Overview' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F6F4EE] p-3.5 rounded-2xl">
                    <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> Locality
                    </span>
                    <span className="text-sm font-extrabold text-[#123D35] mt-1 block">
                      {place.locality}
                    </span>
                  </div>
                  <div className="bg-[#F6F4EE] p-3.5 rounded-2xl">
                    <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-[#DDAA62]" /> Best Window
                    </span>
                    <span className="text-sm font-extrabold text-[#123D35] mt-1 block">
                      {place.bestTime}
                    </span>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#123D35]/85 leading-relaxed">
                  {place.summary}
                </p>
                {place.localFood && (
                  <div className="bg-[#DDAA62]/20 p-4 rounded-2xl flex items-start gap-3">
                    <Utensils className="w-5 h-5 text-[#123D35] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-extrabold uppercase text-[#123D35]">
                        Local Food & Specialty
                      </span>
                      <p className="text-sm text-[#123D35]/85 mt-0.5">{place.localFood}</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'History' && (
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-[#123D35]">Historical Significance</h2>
                <p className="text-sm sm:text-base text-[#123D35]/85 leading-relaxed">
                  {place.history}
                </p>
              </div>
            )}

            {activeTab === 'Visitor Info' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-[#F6F4EE] p-4 rounded-2xl">
                    <span className="text-xs font-bold text-[#123D35]/60 flex items-center gap-1">
                      <Clock className="w-4 h-4 text-[#DDAA62]" /> Timings
                    </span>
                    <p className="text-sm font-extrabold text-[#123D35] mt-1">{place.timings}</p>
                  </div>
                  <div className="bg-[#F6F4EE] p-4 rounded-2xl">
                    <span className="text-xs font-bold text-[#123D35]/60 flex items-center gap-1">
                      <Ticket className="w-4 h-4 text-[#DDAA62]" /> Entry Fee
                    </span>
                    <p className="text-sm font-extrabold text-[#123D35] mt-1">{place.entryFee}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {(place.tips || []).map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#123D35]/85 bg-[#F6F4EE] p-3.5 rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#123D35] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'Nearby Places' && (
              <div className="space-y-3">
                <h2 className="text-lg font-extrabold text-[#123D35]">
                  Similar & Nearby {place.category} Spots
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {nearbyPlaces.map((np) => (
                    <Link
                      key={np.id}
                      to={`/destination/${np.id}`}
                      className="bg-[#F6F4EE] rounded-2xl overflow-hidden border border-[#123D35]/10 hover:border-[#DDAA62] transition"
                    >
                      <img
                        src={np.image}
                        alt={np.name}
                        onError={(e) => {
                          if (np.fallbackImage) e.currentTarget.src = np.fallbackImage;
                        }}
                        className="w-full h-24 object-cover"
                      />
                      <div className="p-3">
                        <span className="text-xs font-extrabold text-[#123D35] line-clamp-1">
                          {np.name}
                        </span>
                        <span className="text-[11px] text-[#123D35]/65 block mt-0.5">
                          {np.locality}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Sidebar */}
          <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
                Quick Actions
              </span>
              <h3 className="text-xl font-extrabold text-white">Plan Your Visit</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Recommended duration: <strong>{place.estimatedDuration}</strong> · {place.distanceFromStation}
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onAddToTrip(place.id)}
                className="w-full bg-[#DDAA62] text-[#123D35] text-xs font-extrabold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition"
              >
                <PlusCircle className="w-4 h-4" /> Add to My Trip Plan
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Navigation className="w-4 h-4 text-[#DDAA62]" /> Get Directions (Maps)
              </a>

              <Link
                to="/guides"
                className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Users className="w-4 h-4 text-[#DDAA62]" /> Book a Local Guide
              </Link>

              <Link
                to="/ai-guide"
                className="w-full border border-white/20 hover:bg-white/10 text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-[#DDAA62]" /> Ask AI About This Place
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
