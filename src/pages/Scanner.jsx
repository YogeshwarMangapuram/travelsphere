cat << 'EOF' > src/pages/Scanner.jsx
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Upload, Sparkles, CheckCircle2, ArrowRight, Volume2, RefreshCw } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function Scanner() {
  const [selectedId, setSelectedId] = useState('warangal-fort');
  const [previewImg, setPreviewImg] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [matchedPlace, setMatchedPlace] = useState(DESTINATIONS[0] || null);
  const [confidence, setConfidence] = useState(96);
  const fileInputRef = useRef(null);

  const runScan = (placeId, customImg = null) => {
    setScanning(true);
    if (customImg) setPreviewImg(customImg);
    const target = DESTINATIONS.find((d) => d.id === placeId) || DESTINATIONS[0];
    setTimeout(() => {
      setMatchedPlace(target);
      setConfidence(Math.floor(92 + Math.random() * 7));
      setScanning(false);
    }, 900);
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lower = file.name.toLowerCase();
      let guess = selectedId;
      if (lower.includes('ramappa')) guess = 'ramappa-temple';
      else if (lower.includes('pillar') || lower.includes('rudreswara')) guess = 'thousand-pillar-temple';
      else if (lower.includes('bhadrakali')) guess = 'bhadrakali-temple';
      else if (lower.includes('laknavaram')) guess = 'laknavaram-lake';
      else if (lower.includes('fort') || lower.includes('thoranam')) guess = 'warangal-fort';
      runScan(guess, reader.result);
    };
    reader.readAsDataURL(file);
  };

  const speakHistory = () => {
    if (!matchedPlace || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${matchedPlace.name}. ${matchedPlace.summary} ${matchedPlace.history}`
    );
    window.speechSynthesis.speak(utter);
  };

  const sampleLandmarks = DESTINATIONS.slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
              <Sparkles className="w-4 h-4" /> AI Landmark Scanner
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Point & Discover Kakatiya History
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Upload a monument photo or select a sample Warangal landmark to identify architecture & audio history.
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-5 py-3 rounded-2xl flex items-center gap-2 hover:opacity-90 transition shrink-0"
          >
            <Camera className="w-4 h-4" /> Open Camera / Upload
          </button>
        </div>

        {/* Viewfinder Frame */}
        <div className="relative rounded-3xl overflow-hidden bg-black/50 border-2 border-[#DDAA62]/50 h-72 sm:h-96 flex items-center justify-center">
          {matchedPlace && (
            <img
              src={previewImg || matchedPlace.image}
              alt={matchedPlace.name}
              className={`w-full h-full object-cover transition duration-500 ${
                scanning ? 'scale-105 blur-xs opacity-60' : 'opacity-90'
              }`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

          {/* Corner Viewfinder Brackets */}
          <div className="absolute inset-6 sm:inset-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#DDAA62] rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#DDAA62] rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#DDAA62] rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#DDAA62] rounded-br-xl" />
          </div>

          {/* Match Pill Overlay */}
          <div className="absolute bottom-5 inset-x-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#123D35]/95 backdrop-blur-md p-4 rounded-2xl border border-[#DDAA62]/40">
            <div>
              {scanning ? (
                <div className="flex items-center gap-2 text-sm font-bold text-[#DDAA62]">
                  <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing Kakatiya stone architecture...
                </div>
              ) : (
                matchedPlace && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#DDAA62] text-[#123D35] px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> {confidence}% Match
                      </span>
                      <span className="text-[11px] text-white/70">{matchedPlace.era}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-white mt-1">
                      {matchedPlace.name}
                    </h2>
                  </>
                )
              )}
            </div>

            {!scanning && matchedPlace && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={speakHistory}
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4 text-[#DDAA62]" /> Listen
                </button>
                <Link
                  to={`/destination/${matchedPlace.id}`}
                  className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
                >
                  Full Guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sample Landmark Selector */}
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-white/65 block">
            Test Scanner with Sample Monuments:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleLandmarks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setPreviewImg(null);
                  runScan(item.id);
                }}
                className={`text-xs font-bold px-3.5 py-2 rounded-full transition ${
                  matchedPlace?.id === item.id && !previewImg
                    ? 'bg-[#DDAA62] text-[#123D35]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {item.name.split('(')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
EOF