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
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function DestinationDetail({ savedIds, onToggleSave, onAddToTrip }) {
  const { id } = useParams();
  const place = DESTINATIONS.find((d) => d.id === id) || DESTINATIONS[0];
  const isSaved = savedIds.includes(place.id);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#123D35] bg-white px-4 py-2 rounded-full border border-[#123D35]/10 hover:bg-[#123D35] hover:text-white transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Warangal Guide
      </Link>

      {/* Hero Banner */}
      <div className="bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-md">
        <div className="relative h-64 sm:h-96 bg-[#123D35]">
          <img
            src={place.image}
            alt={place.name}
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

        {/* Key Facts Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-[#F6F4EE]/60 border-b border-[#123D35]/10">
          <div className="bg-white p-3.5 rounded-2xl border border-[#123D35]/10">
            <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> Locality
            </span>
            <span className="text-sm font-extrabold text-[#123D35] mt-1 block">
              {place.locality}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-[#123D35]/10">
            <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#DDAA62]" /> Timings
            </span>
            <span className="text-xs font-extrabold text-[#123D35] mt-1 block">
              {place.timings}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-[#123D35]/10">
            <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
              <Ticket className="w-3.5 h-3.5 text-[#DDAA62]" /> Entry Fee
            </span>
            <span className="text-xs font-extrabold text-[#123D35] mt-1 block">
              {place.entryFee}
            </span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-[#123D35]/10">
            <span className="text-[11px] font-bold uppercase text-[#123D35]/55 flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-[#DDAA62]" /> Best Window
            </span>
            <span className="text-sm font-extrabold text-[#123D35] mt-1 block">
              {place.bestTime}
            </span>
          </div>
        </div>

        {/* History + Visitor Tips */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-extrabold text-[#123D35]">Historical Significance</h2>
            <p className="text-sm sm:text-base text-[#123D35]/85 leading-relaxed">
              {place.history}
            </p>

            <div className="pt-2 space-y-2.5">
              <h3 className="text-base font-extrabold text-[#123D35]">Smart Visitor Tips</h3>
              <ul className="space-y-2">
                {place.tips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#123D35]/80 bg-[#F6F4EE] p-3 rounded-xl"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#123D35] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Sidebar */}
          <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
                Plan Your Stop
              </span>
              <h3 className="text-xl font-extrabold text-white">Ready to Visit?</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Recommended visit duration: <strong>{place.estimatedDuration}</strong>. Add this stop to your Warangal itinerary or launch navigation.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onAddToTrip(place.id)}
                className="w-full bg-[#DDAA62] text-[#123D35] text-xs font-extrabold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#DDAA62]/90 transition"
              >
                <PlusCircle className="w-4 h-4" /> Add to My Trip Plan
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Navigation className="w-4 h-4 text-[#DDAA62]" /> Open Google Maps
              </a>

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