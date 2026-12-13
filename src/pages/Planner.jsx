import { useState, useMemo, useEffect } from 'react';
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
  LocateFixed,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const STARTING_HUBS = [
  { id: 'kazipet', label: 'Kazipet Junction', lat: 17.9784, lng: 79.5122 },
  { id: 'warangal-rly', label: 'Warangal Railway Station', lat: 17.9689, lng: 79.6052 },
  { id: 'hanamkonda', label: 'Hanamkonda Bus Stand', lat: 18.0067, lng: 79.5563 },
  { id: 'nitw', label: 'NIT Warangal', lat: 17.9835, lng: 79.5308 },
  { id: 'subedari', label: 'Subedari / Hunter Road', lat: 17.9972, lng: 79.5518 },
  { id: 'mulugu', label: 'Mulugu Town', lat: 18.1924, lng: 79.9434 },
];

const QUICK_CIRCUITS = [
  {
    id: 'classic-heritage',
    label: 'Classic Heritage Trail',
    ids: [
      'thousand-pillar-temple',
      'bhadrakali-temple',
      'warangal-fort',
      'waddepally-lake',
    ],
  },
  {
    id: 'family-nature',
    label: 'Family & Nature Day',
    ids: [
      'kakatiya-zoological-park',
      'waddepally-lake',
      'kakatiya-musical-garden',
    ],
  },
  {
    id: 'ramappa-mulugu',
    label: 'UNESCO Ramappa & Mulugu Loop',
    ids: [
      'ramappa-temple',
      'laknavaram-lake',
      'kota-gullu-ghanpur',
    ],
  },
];

// Strict max passenger rules:
// Bike: max 1 person (>1 disabled)
// Auto: max 3 people (>3 disabled)
// Cab: max 6 people (>6 disabled)
// Tempo/SUV: 7 to 12 people
const TRANSPORT_MODES = [
  { id: 'bike', label: 'Bike', maxPeople: 1, ratePerKm: 6, minFare: 80, hint: 'Solo (1 person)' },
  { id: 'auto', label: 'Auto', maxPeople: 3, ratePerKm: 13, minFare: 120, hint: 'Up to 3 people' },
  { id: 'cab', label: 'Cab', maxPeople: 6, ratePerKm: 20, minFare: 260, hint: 'Up to 6 people' },
  { id: 'tempo', label: 'Tempo', maxPeople: 12, ratePerKm: 30, minFare: 450, hint: '7–12 people' },
];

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

function parseDurationHours(durationText) {
  if (!durationText) return 1.5;
  const nums = [...String(durationText).matchAll(/(\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
  if (nums.length === 0) return 1.5;
  if (/min/i.test(durationText) && !/hr|hour/i.test(durationText)) {
    return Math.max(0.5, nums[0] / 60);
  }
  if (nums.length >= 2) return (nums[0] + nums[1]) / 2;
  return nums[0];
}

function formatClock(decimalHours) {
  const totalMins = Math.round(decimalHours * 60);
  const h24 = Math.floor(totalMins / 60) % 24;
  const mins = totalMins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
}

export default function Planner({ tripIds, setTripIds }) {
  const [travelers, setTravelers] = useState(2);
  const [transport, setTransport] = useState('auto');
  const [includeGuide, setIncludeGuide] = useState(false);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [startHubId, setStartHubId] = useState('kazipet');
  const [customGps, setCustomGps] = useState(null);
  const [gpsStatus, setGpsStatus] = useState('');

  // Automatically upgrade vehicle if current selection exceeds maxPeople for group size
  useEffect(() => {
    const current = TRANSPORT_MODES.find((m) => m.id === transport);
    if (!current || travelers > current.maxPeople) {
      const nextValid = TRANSPORT_MODES.find((m) => travelers <= m.maxPeople);
      if (nextValid) setTransport(nextValid.id);
    }
  }, [travelers, transport]);

  const stops = useMemo(
    () => tripIds.map((id) => DESTINATIONS.find((d) => d.id === id)).filter(Boolean),
    [tripIds]
  );

  const available = useMemo(
    () => DESTINATIONS.filter((d) => !tripIds.includes(d.id)),
    [tripIds]
  );

  const activeCircuitId = useMemo(() => {
    const match = QUICK_CIRCUITS.find(
      (c) => c.ids.length === tripIds.length && c.ids.every((id, i) => id === tripIds[i])
    );
    return match ? match.id : null;
  }, [tripIds]);

  const origin = useMemo(() => {
    if (startHubId === 'gps' && customGps) return customGps;
    return STARTING_HUBS.find((h) => h.id === startHubId) || STARTING_HUBS[0];
  }, [startHubId, customGps]);

  const handleUseMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('GPS unavailable');
      return;
    }
    setGpsStatus('Locating...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCustomGps({
          id: 'gps',
          label: `Live GPS (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setStartHubId('gps');
        setGpsStatus('');
      },
      () => {
        setGpsStatus('GPS blocked');
        setTimeout(() => setGpsStatus(''), 2500);
      },
      { timeout: 6000 }
    );
  };

  // Multi-day scheduler + leg-by-leg distance from selected origin
  const { scheduledStops, totalDays, totalKm } = useMemo(() => {
    if (stops.length === 0) {
      return { scheduledStops: [], totalDays: 0, totalKm: 0 };
    }

    let distSum = 0;
    let prevLat = origin.lat;
    let prevLng = origin.lng;
    let currentDay = 1;
    let currentClock = 8.5; // 8:30 AM start
    const MAX_END_CLOCK = 19.5; // 7:30 PM end

    const items = stops.map((stop, idx) => {
      const legKm =
        stop.lat && stop.lng
          ? Math.max(1, Math.round(haversineKm(prevLat, prevLng, stop.lat, stop.lng) * 1.25))
          : 4;
      distSum += legKm;
      const driveHours = Math.max(0.2, legKm / 35);
      const visitHours = parseDurationHours(stop.estimatedDuration);

      if (idx > 0 && currentClock + driveHours + visitHours > MAX_END_CLOCK) {
        currentDay += 1;
        currentClock = 8.5;
        const nextDayLeg =
          stop.lat && stop.lng
            ? Math.max(2, Math.round(haversineKm(origin.lat, origin.lng, stop.lat, stop.lng) * 1.25))
            : 5;
        distSum += nextDayLeg;
      } else {
        currentClock += driveHours;
      }

      const startTimeStr = formatClock(currentClock);
      const endTimeStr = formatClock(currentClock + visitHours);
      currentClock += visitHours + 0.25;

      if (stop.lat && stop.lng) {
        prevLat = stop.lat;
        prevLng = stop.lng;
      }

      return {
        ...stop,
        day: currentDay,
        legKm,
        timeWindow: `${startTimeStr} – ${endTimeStr}`,
      };
    });

    // Return leg back to user's starting point
    distSum += Math.max(2, Math.round(haversineKm(prevLat, prevLng, origin.lat, origin.lng) * 1.25));

    return {
      scheduledStops: items,
      totalDays: currentDay,
      totalKm: Math.max(4, Math.round(distSum)),
    };
  }, [stops, origin]);

  const modeSpec = TRANSPORT_MODES.find((m) => m.id === transport) || TRANSPORT_MODES[1];
  const transportCost =
    stops.length === 0 ? 0 : Math.max(modeSpec.minFare, Math.round(totalKm * modeSpec.ratePerKm));

  const perPersonTicketSum = stops.reduce((acc, s) => acc + parseEntryFee(s.entryFee), 0);
  const ticketsTotal = perPersonTicketSum * travelers;
  const guideCost = 0;
  const grandTotal = transportCost + ticketsTotal;
  const perPersonSplit = Math.round(grandTotal / Math.max(1, travelers));

  const fullRouteMapUrl = useMemo(() => {
    if (stops.length === 0) return '#';
    const originCoord = `${origin.lat},${origin.lng}`;
    const lastStop = stops[stops.length - 1];
    const destCoord = `${lastStop.lat},${lastStop.lng}`;
    const waypoints = stops
      .slice(0, -1)
      .map((s) => `${s.lat},${s.lng}`)
      .join('|');
    const wpParam = waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : '';
    return `https://www.google.com/maps/dir/?api=1&origin=${originCoord}&destination=${destCoord}${wpParam}`;
  }, [stops, origin]);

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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* Header + Dynamic Quick Circuits */}
      <section className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
              Smart Route & Budget Builder
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {stops.length > 0
                ? `${totalDays}-Day Warangal & Mulugu Itinerary`
                : 'Your Warangal & Hanamkonda Itinerary'}
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Sequence your stops, pick your starting point, and estimate realistic group fares live.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="bg-white/10 px-4 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-extrabold text-[#DDAA62]">
                {Math.max(1, totalDays)}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-white/80">
                {totalDays > 1 ? 'Days Needed' : 'Day Trip'}
              </span>
            </div>
            <div className="bg-white/10 px-4 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-extrabold text-[#DDAA62]">{stops.length}</span>
              <span className="text-[11px] uppercase tracking-wider text-white/80">
                Planned Stops
              </span>
            </div>
          </div>
        </div>

        {/* One-Tap Quick Circuits — Yellow Highlight Follows Active Circuit */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-semibold text-white/70 mr-1">Quick Circuits:</span>
          {QUICK_CIRCUITS.map((circuit) => {
            const isSelected = activeCircuitId === circuit.id;
            return (
              <button
                key={circuit.id}
                type="button"
                onClick={() => setTripIds(circuit.ids)}
                className={`text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#DDAA62] text-[#123D35] font-extrabold shadow-xs'
                    : 'bg-white/15 text-white font-bold hover:bg-white/25'
                }`}
              >
                {circuit.label}
              </button>
            );
          })}
          {stops.length > 0 && (
            <button
              type="button"
              onClick={() => setTripIds([])}
              className="text-xs font-bold px-3 py-1.5 rounded-full bg-red-500/20 text-red-200 hover:bg-red-500/35 inline-flex items-center gap-1 transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          )}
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
                  Estimated ~{totalKm} km round-trip circuit from <strong>{origin.label}</strong>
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

          {/* Starting Location Picker ("Where are you starting from?") */}
          <div className="bg-[#F6F4EE] p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#123D35]">
              <MapPin className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Where are you starting from?</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 flex-1 sm:justify-end">
              <select
                value={startHubId}
                onChange={(e) => setStartHubId(e.target.value)}
                className="bg-white border border-[#123D35]/15 rounded-xl px-3 py-2 text-xs font-bold text-[#123D35] focus:outline-none"
              >
                {STARTING_HUBS.map((hub) => (
                  <option key={hub.id} value={hub.id}>
                    {hub.label}
                  </option>
                ))}
                {customGps && <option value="gps">{customGps.label}</option>}
              </select>
              <button
                type="button"
                onClick={handleUseMyLocation}
                className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center gap-1.5 hover:bg-[#0B2621] transition cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#DDAA62]" />
                <span>{gpsStatus || 'My Live Location'}</span>
              </button>
            </div>
          </div>

          {/* Group Size, Vehicle Capacity Rules & Guide Toggle */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Travelers Counter */}
            <div className="bg-[#F6F4EE] p-4 rounded-2xl flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#123D35]">
                  <Users className="w-4 h-4 text-[#DDAA62]" />
                  <span>Group Size</span>
                </div>
                <span className="text-[11px] text-[#123D35]/65 block mt-0.5">
                  {modeSpec.label} ({modeSpec.hint})
                </span>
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
                  onClick={() => setTravelers(Math.min(12, travelers + 1))}
                  className="w-7 h-7 rounded-lg bg-white text-[#123D35] font-extrabold border border-[#123D35]/15 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Ride Selector with Automatic Disabling Based on Group Size */}
            <div className="bg-[#F6F4EE] p-4 rounded-2xl flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#123D35]">
                <span className="flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-[#DDAA62]" />
                  <span>Ride</span>
                </span>
                <span className="text-[11px] text-[#123D35]/65">₹{modeSpec.ratePerKm}/km</span>
              </div>
              <div className="grid grid-cols-4 gap-1 bg-white p-1 rounded-xl border border-[#123D35]/10">
                {TRANSPORT_MODES.map((m) => {
                  const disabled = travelers > m.maxPeople;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setTransport(m.id)}
                      title={disabled ? `Disabled: max ${m.maxPeople} person(s)` : m.hint}
                      className={`py-1.5 rounded-lg text-[11px] font-extrabold transition ${
                        disabled
                          ? 'opacity-35 cursor-not-allowed line-through text-[#123D35]/40'
                          : transport === m.id
                          ? 'bg-[#123D35] text-white cursor-pointer'
                          : 'text-[#123D35]/75 hover:text-[#123D35] cursor-pointer'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Local Guide Toggle (Scales by Days) */}
            <button
              type="button"
              onClick={() => setIncludeGuide(!includeGuide)}
              className={`p-4 rounded-2xl flex items-center justify-between border transition cursor-pointer text-left ${
                includeGuide
                  ? 'bg-[#123D35] text-white border-[#123D35]'
                  : 'bg-[#F6F4EE] text-[#123D35] border-transparent'
              }`}
            >
              <div>
                <span className="flex items-center gap-2 text-xs font-extrabold">
                  <ShieldCheck className="w-4 h-4 text-[#DDAA62]" />
                  <span>Verified Local Guide</span>
                </span>
                <span
                  className={`text-[11px] block mt-0.5 ${
                    includeGuide ? 'text-white/75' : 'text-[#123D35]/65'
                  }`}
                >
                  {includeGuide ? 'Selected · Choose guide below' : 'Optional · Rates vary by guide'}
                </span>
              </div>
              <span className="text-xs font-extrabold">
                {includeGuide ? 'Added ✓' : 'Optional'}
              </span>
            </button>
          </div>

          {/* Cost Breakdown Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">Entry Tickets ({travelers}×)</span>
              <strong className="text-[#123D35] text-sm">₹{ticketsTotal}</strong>
            </div>
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">
                Est. {modeSpec.label.toUpperCase()} Fare ({totalKm} km)
              </span>
              <strong className="text-[#123D35] text-sm">₹{transportCost}</strong>
            </div>
            <div className="bg-[#F6F4EE]/70 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/60 block">
                Local Guide ({Math.max(1, totalDays)}d)
              </span>
              <strong className="text-[#123D35] text-sm">₹{guideCost}</strong>
            </div>
            <div className="bg-[#DDAA62]/25 px-3.5 py-2.5 rounded-xl">
              <span className="text-[#123D35]/75 block font-semibold">Total Group Budget</span>
              <strong className="text-[#123D35] text-sm font-extrabold">₹{grandTotal}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#123D35]/10">
            <a
              href={fullRouteMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#DDAA62] hover:bg-[#c9964e] text-[#123D35] text-xs sm:text-sm font-extrabold px-5 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <Navigation className="w-4 h-4 text-[#123D35]" />
              Open Full Route from {origin.label} in Google Maps
            </a>

            {includeGuide && (
              <Link
                to="/guides"
                state={{
                  fromPlanner: true,
                  date: startDate,
                  guests: String(travelers),
                  days: Math.max(1, totalDays),
                  origin: origin.label,
                  places: stops.map((s) => s.name).join(', '),
                }}
                onClick={() => {
                  localStorage.setItem(
                    'ts_pending_trip_context',
                    JSON.stringify({
                      fromPlanner: true,
                      date: startDate,
                      guests: String(travelers),
                      days: Math.max(1, totalDays),
                      origin: origin.label,
                      places: stops.map((s) => s.name).join(', '),
                    })
                  );
                }}
                className="bg-[#123D35] text-[#F6F4EE] text-xs font-extrabold px-4 py-2.5 rounded-xl hover:bg-[#0B2621] transition"
              >
                Book Verified Guide Now →
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Day-by-Day Ordered Timeline */}
      <section className="space-y-3">
        {scheduledStops.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#123D35]/10 p-10 text-center space-y-3">
            <Calendar className="w-10 h-10 text-[#DDAA62] mx-auto" />
            <h2 className="text-lg font-extrabold text-[#123D35]">Your trip plan is empty</h2>
            <p className="text-sm text-[#123D35]/65">
              Pick a quick circuit above or add destinations from the list below.
            </p>
          </div>
        ) : (
          scheduledStops.map((stop, idx) => {
            const showDayHeader = idx === 0 || scheduledStops[idx - 1].day !== stop.day;
            return (
              <div key={stop.id} className="space-y-2.5">
                {showDayHeader && (
                  <div className="flex items-center justify-between pt-2 px-1">
                    <span className="bg-[#123D35] text-[#DDAA62] text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                      Day {stop.day} Schedule
                    </span>
                    <span className="text-xs font-semibold text-[#123D35]/60">
                      Starts at 08:30 AM from {stop.day === 1 ? origin.label : 'Base Stay'}
                    </span>
                  </div>
                )}

                <div className="bg-white rounded-2xl border border-[#123D35]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#123D35] text-[#DDAA62] font-extrabold flex flex-col items-center justify-center shrink-0">
                      <span className="text-[10px] uppercase">Stop</span>
                      <span className="text-sm leading-none">{idx + 1}</span>
                    </div>
                    <img
                      src={stop.image}
                      alt={stop.name}
                      onError={(e) => {
                        if (stop.fallbackImage && e.currentTarget.src !== stop.fallbackImage) {
                          e.currentTarget.src = stop.fallbackImage;
                        }
                      }}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 hidden sm:block"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35] bg-[#DDAA62]/25 px-2.5 py-0.5 rounded-full">
                          <Clock className="w-3 h-3" /> {stop.timeWindow} ({stop.estimatedDuration})
                        </span>
                        <span className="text-[11px] font-semibold text-[#123D35]/60 bg-[#F6F4EE] px-2 py-0.5 rounded-full">
                          +{stop.legKm} km drive
                        </span>
                      </div>
                      <Link
                        to={`/destination/${stop.id}`}
                        className="block text-base sm:text-lg font-extrabold text-[#123D35] hover:underline mt-1"
                      >
                        {stop.name}
                      </Link>
                      <span className="text-xs text-[#123D35]/65 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {stop.locality} · Entry:{' '}
                        {stop.entryFee || 'Free'}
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
                      className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] disabled:opacity-30 cursor-pointer"
                      title="Move Earlier"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveStop(idx, 1)}
                      disabled={idx === scheduledStops.length - 1}
                      className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] disabled:opacity-30 cursor-pointer"
                      title="Move Later"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeStop(stop.id)}
                      className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
                      title="Remove Stop"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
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
