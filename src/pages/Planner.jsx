import { useState } from 'react';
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
  Wallet,
  Car,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function parseEntryFee(feeText) {
  if (!feeText || /free/i.test(feeText)) return 0;
  const match = String(feeText).match(/₹\s*(\d+)/) || String(feeText).match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

export default function Planner({ tripIds, setTripIds }) {
  const [travelers, setTravelers] = useState(2);
  const [transport, setTransport] = useState('auto'); // 'auto' | 'cab' | 'bike'
  const [includeGuide, setIncludeGuide] = useState(false);

  const stops = tripIds
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean);

  const available = DESTINATIONS.filter((d) => !tripIds.includes(d.id));

  // Calculate total circuit distance starting & ending at Hanamkonda / Kazipet Hub (17.984, 79.531)
  const totalKm = (() => {
    if (stops.length === 0) return 0;
    let dist = 0;
    let prevLat = 17.984;
    let prevLng = 79.531;
    for (const s of stops) {
      if (s.lat && s.lng) {
        dist += haversineKm(prevLat, prevLng, s.lat, s.lng) * 1.25; // road winding factor
        prevLat = s.lat;
        prevLng = s.lng;
      }
    }
    dist += haversineKm(prevLat, prevLng, 17.984, 79.531) * 1.25;
    return Math.max(4, Math.round(dist));
  })();

  const ratePerKm = transport === 'cab' ? 18 : transport === 'auto' ? 12 : 4;
  const transportCost = stops.length === 0 ? 0 : Math.max(120, Math.round(totalKm * ratePerKm));
  const perPersonTicketSum = stops.reduce((acc, s) => acc + parseEntryFee(s.entryFee), 0);
  const ticketsTotal = perPersonTicketSum * travelers;
  const guideCost = includeGuide && stops.length > 0 ? 800 : 0;
  const grandTotal = transportCost + ticketsTotal + guideCost;
  const perPersonSplit = Math.round(grandTotal / Math.max(1, travelers));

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
              Smart Route & Budget Builder
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Your Warangal & Hanamkonda Itinerary
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Sequence your stops, estimate auto/cab fares, and calculate per-person costs live.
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
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-3.5 py-1.5 rounded-full hover:opacity-90 transition cursor-pointer"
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
            className="bg-white/15 text-white text-xs font-bold px-3.5 py-1.5 rounded-full hover:bg-white/25 transition cursor-pointer"
          >
            Family & Nature Day
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset([
                'ramappa-temple',
                'laknavaram-lake',
                'kota-gullu-ghanpur',
              ])
            }
            className="bg-white/15 text-white text-xs font-bold px-3.5 py-1.5 rounded-full hover:bg-white/25 transition cursor-pointer"
          >
            UNESCO Ramappa & Mulugu Loop
          </button>
        </div>
      </section>

      {/* Smart Trip Budget & Fare Estimator Card */}
      {stops.length > 0 && (
        <section className="bg-white rounded-3xl border border-[#123D35]/10 p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#123D35] text-[#DDAA62] flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#123D35]">
                  Smart Trip Budget & Fare Estimator
                </h2>
                <p className="text-xs text-[#123D35]/65">
                  Estimated ~{totalKm} km round-trip circuit from Hanamkonda / Kazipet
                </p>
              </div>
            </div>

            <div className="bg-[#123D35] text-[#F6F4EE] px-4 py-2 rounded-2xl text-right">
              <span className="text-[10px] uppercase tracking-wider text-[#DDAA62] block font-bold">
                Estimated Split ({travelers} {travelers === 1 ? 'Person' : 'People'})
              </span>
              <span className="text-xl font-extrabold">₹{perPersonSplit} / person</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Travelers Counter */}
            <div className="bg-[#F6F4EE] p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#123D35]">
                <Users className="w-4 h-4 text-[#DDAA62]" />
                <span>Group Size</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTravelers(Math.max(1, travelers - 1))}
                  className="w-7 h-7 rounded-lg bg-white text-[#123D35] font-extrabold border border-[#123D35]/15 cursor-pointer"
                >
                  -
                </button>
                <span className="text-sm font-extrabold text-[#123D35] w-5 text-center">
                  {travelers}
                </span>
                <button
                  type="button"
                  onClick={() => setTravelers(Math.min(10, travelers + 1))}
                  className="w-7 h-7 rounded-lg bg-white text-[#123D35] font-extrabold border border-[#123D35]/15 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Transport Mode */}
            <div className="bg-[#F6F4EE] p-4 rounded-2xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#123D35]">
                <Car className="w-4 h-4 text-[#DDAA62]" />
                <span>Ride</span>
              </div>
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#123D35]/10">
                {[
                  { id: 'bike', label: 'Bike' },
                  { id: 'auto', label: 'Auto' },
                  { id: 'cab', label: 'Cab' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setTransport(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                      transport === m.id
                        ? 'bg-[#123D35] text-white'
                        : 'text-[#123D35]/70'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Local Guide Toggle */}
            <button
              type="button"
              onClick={() => setIncludeGuide(!includeGuide)}
              className={`p-4 rounded-2xl flex items-center justify-between border transition cursor-pointer ${
                includeGuide
                  ? 'bg-[#123D35] text-white border-[#123D35]'
                  : 'bg-[#F6F4EE] text-[#123D35] border-transparent'
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-extrabold">
                <ShieldCheck className="w-4 h-4 text-[#DDAA62]" />
                <span>Verified Local Guide</span>
              </span>
              <span className="text-xs font-bold">
                {includeGuide ? '+ ₹800' : 'Optional'}
              </span>
            </button>
          </div>

          {/* Cost Breakdown Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">Entry Tickets</span>
              <strong className="text-[#123D35] text-sm">₹{ticketsTotal}</strong>
            </div>
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">Est. {transport.toUpperCase()} Fare</span>
              <strong className="text-[#123D35] text-sm">₹{transportCost}</strong>
            </div>
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">Local Guide</span>
              <strong className="text-[#123D35] text-sm">₹{guideCost}</strong>
            </div>
            <div className="bg-[#DDAA62]/25 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/75 block font-semibold">Total Group Budget</span>
              <strong className="text-[#123D35] text-sm font-extrabold">₹{grandTotal}</strong>
            </div>
          </div>
        </section>
      )}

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
                    <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {stop.locality} · Entry: {stop.entryFee || 'Free'}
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
                  className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 shrink-0 cursor-pointer"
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
