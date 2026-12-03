import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  Sparkles,
  Navigation,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function Planner({ tripIds, setTripIds }) {
  const stops = tripIds
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean);

  const available = DESTINATIONS.filter((d) => !tripIds.includes(d.id));

  const moveStop = (index, dir) => {
    const next = [...tripIds];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setTripIds(next);
  };

  const removeStop = (id) => {
    setTripIds(tripIds.filter((item) => item !== id));
  };

  const applyPreset = (ids) => {
    setTripIds(ids);
  };

  const timeSlots = ['08:30 AM', '10:30 AM', '03:30 PM', '05:30 PM', '07:00 PM', '08:00 PM'];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* Header + Presets */}
      <section className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
              Smart Route Builder
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Your Warangal & Hanamkonda Itinerary
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Sequence your stops or load a curated Kakatiya circuit in one tap.
            </p>
          </div>
          <div className="bg-white/10 px-4 py-3 rounded-2xl text-center shrink-0">
            <span className="block text-2xl font-extrabold text-[#DDAA62]">{stops.length}</span>
            <span className="text-[11px] uppercase tracking-wider text-white/80">Planned Stops</span>
          </div>
        </div>

        {/* One-Tap Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-semibold text-white/70 mr-1">Quick Circuits:</span>
          <button
            type="button"
            onClick={() =>
              applyPreset([
                'thousand-pillar-temple',
                'bhadrakali-temple',
                'warangal-fort',
                'waddepally-lake',
              ])
            }
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-3.5 py-1.5 rounded-full hover:opacity-90 transition"
          >
            Classic 1-Day Heritage Trail
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset([
                'kakatiya-zoological-park',
                'waddepally-lake',
                'kakatiya-musical-garden',
              ])
            }
            className="bg-white/15 text-white text-xs font-bold px-3.5 py-1.5 rounded-full hover:bg-white/25 transition"
          >
            Family & Nature Day
          </button>
        </div>
      </section>

      {/* Ordered Timeline */}
      <section className="space-y-3">
        {stops.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#123D35]/10 p-10 text-center space-y-3">
            <Calendar className="w-10 h-10 text-[#DDAA62] mx-auto" />
            <h2 className="text-lg font-extrabold text-[#123D35]">Your trip plan is empty</h2>
            <p className="text-sm text-[#123D35]/65">
              Pick a quick circuit above or add destinations from the list below.
            </p>
          </div>
        ) : (
          stops.map((stop, idx) => (
            <div
              key={stop.id}
              className="bg-white rounded-2xl border border-[#123D35]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#123D35] text-[#DDAA62] font-extrabold flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] uppercase">Stop</span>
                  <span className="text-sm leading-none">{idx + 1}</span>
                </div>
                <img
                  src={stop.image}
                  alt={stop.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 hidden sm:block"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35] bg-[#DDAA62]/25 px-2.5 py-0.5 rounded-full">
                    <Clock className="w-3 h-3" /> Suggested: {timeSlots[idx] || 'Flexible'} · {stop.estimatedDuration}
                  </span>
                  <Link
                    to={`/destination/${stop.id}`}
                    className="block text-base sm:text-lg font-extrabold text-[#123D35] hover:underline mt-1"
                  >
                    {stop.name}
                  </Link>
                  <span className="text-xs text-[#123D35]/65 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {stop.locality}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-end sm:self-center">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${stop.lat},${stop.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] hover:bg-[#DDAA62] transition"
                  title="Navigate to stop"
                >
                  <Navigation className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => moveStop(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] disabled:opacity-30"
                  title="Move Earlier"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStop(idx, 1)}
                  disabled={idx === stops.length - 1}
                  className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] disabled:opacity-30"
                  title="Move Later"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeStop(stop.id)}
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
                  title="Remove Stop"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Add More Stops */}
      {available.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#123D35]/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#123D35]">Add More Warangal Stops</h2>
            <Link
              to="/ai-guide"
              className="text-xs font-bold text-[#123D35] flex items-center gap-1 hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DDAA62]" /> Need AI suggestions?
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {available.map((place) => (
              <div
                key={place.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F6F4EE]"
              >
                <div>
                  <span className="font-bold text-sm text-[#123D35] block">{place.name}</span>
                  <span className="text-xs text-[#123D35]/60">
                    {place.locality} · {place.estimatedDuration}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setTripIds([...tripIds, place.id])}
                  className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5 text-[#DDAA62]" /> Add
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}