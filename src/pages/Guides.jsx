import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Star,
  CheckCircle2,
  MapPin,
  Calendar,
  ShieldCheck,
  BadgeCheck,
  X,
  Users,
} from 'lucide-react';
import { getAllGuides, createBooking } from '../lib/guideStore';

const GUIDE_FILTERS = ['All', 'Heritage Guide', 'Temple Guide', 'Food & Culture', 'Nature & Eco'];

export default function Guides({ user }) {
  const [guides, setGuides] = useState(() => getAllGuides());
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  // Booking Modal State
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [travelerName, setTravelerName] = useState(user?.name || '');
  const [travelerEmail, setTravelerEmail] = useState(user?.email || '');
  const [tripDate, setTripDate] = useState('2026-12-12');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('Warangal Fort, Thousand Pillar Temple & Bhadrakali Temple');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    const sync = () => setGuides(getAllGuides());
    window.addEventListener('ts-storage-sync', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('ts-storage-sync', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const filtered = guides.filter((g) => {
    const matchesCat = filter === 'All' || g.specialty === filter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.id.toLowerCase().includes(q) ||
      g.location.toLowerCase().includes(q) ||
      (g.tags || []).some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedGuide) return;
    const booking = await createBooking({
      guideId: selectedGuide.id,
      guideName: selectedGuide.name,
      travelerName: travelerName.trim() || 'Guest Traveler',
      travelerEmail: travelerEmail.trim() || 'traveler@travelsphere.in',
      date: tripDate,
      guests,
      notes,
      totalFee: selectedGuide.price,
    });
    setConfirmedBooking(booking);
    setSelectedGuide(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
            <ShieldCheck className="w-4 h-4" /> Verified Local Experts
          </span>
          <Link
            to="/login"
            className="text-xs font-extrabold bg-[#DDAA62] text-[#123D35] px-3.5 py-1.5 rounded-full hover:opacity-90 transition"
          >
            Are you a Local Guide? Register / View Bookings →
          </Link>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Connect with a Local Warangal Guide
        </h1>
        <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
          Every guide has a verified <strong>Guide ID</strong>. Book a guide to send an instant real-time notification directly to their Guide Dashboard.
        </p>

        <div className="bg-white rounded-2xl p-2 flex items-center gap-2 max-w-xl">
          <Search className="w-5 h-5 text-[#123D35]/50 ml-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by guide name, Guide ID (TS-WGL-101), or monument..."
            className="flex-1 bg-transparent text-sm text-[#123D35] px-2 py-2 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {GUIDE_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${
              filter === cat
                ? 'bg-[#123D35] text-[#F6F4EE]'
                : 'bg-white text-[#123D35] border border-[#123D35]/15'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {confirmedBooking && (
        <div className="bg-[#123D35] text-[#F6F4EE] p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-2 border-[#DDAA62]">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#DDAA62] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-white">
                Booking #{confirmedBooking.id} Sent to {confirmedBooking.guideName} ({confirmedBooking.guideId})!
              </h3>
              <p className="text-xs text-white/75">
                Date: {confirmedBooking.date} · Guests: {confirmedBooking.guests} · Status: <strong>Pending Guide Approval</strong>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmedBooking(null)}
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-4 py-2 rounded-xl self-start sm:self-center"
          >
            Done
          </button>
        </div>
      )}

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-3xl border border-[#123D35]/10 p-6 shadow-xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={guide.avatar}
                  alt={guide.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 border-2 border-[#DDAA62]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-extrabold text-[#123D35] truncate">{guide.name}</h2>
                    <span className="inline-flex items-center gap-1 bg-[#123D35] text-[#DDAA62] text-[11px] font-mono font-extrabold px-2.5 py-1 rounded-full shrink-0">
                      <BadgeCheck className="w-3.5 h-3.5" /> {guide.id}
                    </span>
                  </div>
                  <p className="text-xs text-[#123D35]/65 mt-0.5">
                    {(guide.languages || []).join(' · ')} · {guide.experience}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#123D35] mt-1.5">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#DDAA62]" fill="#DDAA62" />
                      {guide.rating} ({guide.reviews})
                    </span>
                    <span className="text-[#123D35]/60 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {guide.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(guide.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#F6F4EE] text-[#123D35] text-[11px] font-bold px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-[#123D35]/80 leading-relaxed">{guide.bio}</p>
            </div>

            <div className="pt-4 border-t border-[#123D35]/10 flex items-center justify-between gap-3">
              <div>
                <span className="text-xl font-extrabold text-[#123D35]">₹{guide.price}</span>
                <span className="text-xs text-[#123D35]/60"> / day</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedGuide(guide);
                  if (user?.name) setTravelerName(user.name);
                  if (user?.email) setTravelerEmail(user.email);
                }}
                className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Calendar className="w-4 h-4 text-[#DDAA62]" /> Book Guide Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmBooking}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-[#123D35]/15"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono font-extrabold text-[#DDAA62] bg-[#123D35] px-2.5 py-0.5 rounded-full">
                  {selectedGuide.id}
                </span>
                <h3 className="text-lg font-extrabold text-[#123D35] mt-1">
                  Book {selectedGuide.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="p-2 rounded-full bg-[#F6F4EE] text-[#123D35]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={travelerName}
                  onChange={(e) => setTravelerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Tour Date</label>
                  <input
                    type="date"
                    required
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#123D35]/20 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Group Size</label>
                  <div className="relative">
                    <Users className="w-3.5 h-3.5 text-[#123D35]/50 absolute left-3 top-3" />
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">
                  Places to Cover / Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-xs"
                />
              </div>
            </div>

            <div className="bg-[#F6F4EE] p-3.5 rounded-2xl flex items-center justify-between text-xs font-extrabold text-[#123D35]">
              <span>Estimated Full-Day Fee</span>
              <span className="text-base">₹{selectedGuide.price}</span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#123D35] text-[#F6F4EE] text-xs font-extrabold py-3.5 rounded-xl hover:bg-[#0B2621] transition"
            >
              Send Booking Notification to Guide
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
