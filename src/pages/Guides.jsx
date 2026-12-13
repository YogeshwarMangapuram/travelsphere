import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  Phone,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { getAllGuides, createBooking } from '../lib/guideStore';

const GUIDE_FILTERS = ['All', 'Heritage Guide', 'Temple Guide', 'Food & Culture', 'Nature & Eco'];

function cleanPhoneDigits(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

export default function Guides({ user }) {
  const routerLocation = useLocation();
  const [guides, setGuides] = useState(() => getAllGuides());
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  // Load trip context passed from Smart Route Planner (/planner)
  const [tripContext, setTripContext] = useState(() => {
    if (routerLocation.state?.fromPlanner) return routerLocation.state;
    try {
      const saved = localStorage.getItem('ts_pending_trip_context');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Booking Modal State (auto-populated from user profile + Planner trip context)
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [travelerName, setTravelerName] = useState(user?.name || '');
  const [travelerEmail, setTravelerEmail] = useState(user?.email || '');
  const [travelerPhone, setTravelerPhone] = useState(
    () => user?.phone || localStorage.getItem('ts_traveler_phone') || ''
  );
  const [tripDate, setTripDate] = useState(() => {
    if (tripContext?.date) return tripContext.date;
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [guests, setGuests] = useState(() => tripContext?.guests || '2');
  const [daysCount, setDaysCount] = useState(() => Number(tripContext?.days) || 1);
  const [notes, setNotes] = useState(
    () =>
      tripContext?.places ||
      'Warangal Fort, Thousand Pillar Temple & Bhadrakali Temple'
  );
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (routerLocation.state?.fromPlanner) {
      const ctx = routerLocation.state;
      setTripContext(ctx);
      if (ctx.date) setTripDate(ctx.date);
      if (ctx.guests) setGuests(String(ctx.guests));
      if (ctx.days) setDaysCount(Number(ctx.days) || 1);
      if (ctx.places) setNotes(ctx.places);
    }
  }, [routerLocation.state]);

  useEffect(() => {
    if (user?.name) setTravelerName(user.name);
    if (user?.email) setTravelerEmail(user.email);
    if (user?.phone) setTravelerPhone(user.phone);
  }, [user]);

  useEffect(() => {
    const sync = () => setGuides(getAllGuides());
    window.addEventListener('ts-storage-sync', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('ts-storage-sync', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const openBookingModal = (guide) => {
    setSelectedGuide(guide);
    if (user?.name) setTravelerName(user.name);
    if (user?.email) setTravelerEmail(user.email);
    if (tripContext) {
      if (tripContext.date) setTripDate(tripContext.date);
      if (tripContext.guests) setGuests(String(tripContext.guests));
      if (tripContext.days) setDaysCount(Number(tripContext.days) || 1);
      if (tripContext.places) setNotes(tripContext.places);
    }
  };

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
    const cleanPhone = travelerPhone.trim();
    if (cleanPhone) {
      localStorage.setItem('ts_traveler_phone', cleanPhone);
    }
    const totalFee = Number(selectedGuide.price || 800) * Math.max(1, Number(daysCount) || 1);

    const booking = await createBooking({
      guideId: selectedGuide.id,
      guideName: selectedGuide.name,
      guidePhone: selectedGuide.phone || '+91 98491 10101',
      guideEmail: selectedGuide.email,
      travelerName: travelerName.trim() || 'Guest Traveler',
      travelerEmail: travelerEmail.trim() || 'traveler@travelsphere.in',
      travelerPhone: cleanPhone,
      date: tripDate,
      guests,
      notes,
      totalFee,
    });
    localStorage.removeItem('ts_pending_trip_context');
    setConfirmedBooking({
      ...booking,
      guidePhone: selectedGuide.phone || '+91 98491 10101',
      guideEmail: selectedGuide.email,
    });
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
          Every guide has a verified <strong>Guide ID</strong> and direct contact details. When you book, both you and your guide receive each other&apos;s phone &amp; email to coordinate seamlessly.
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

      {/* Imported Trip Context Banner from Trips Page */}
      {tripContext?.places && (
        <div className="bg-[#DDAA62]/20 border border-[#DDAA62] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-[#123D35] shrink-0 mt-0.5" />
            <div className="text-xs text-[#123D35]">
              <span className="font-extrabold block">
                Trip Details Linked from Your Itinerary ({tripContext.days || 1} Day · {tripContext.guests || 2} Guests · {tripContext.date})
              </span>
              <span className="text-[#123D35]/80">
                Stops: {tripContext.places} — Click <strong>Book Guide Now</strong> on any guide below and these details will auto-fill!
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setTripContext(null);
              localStorage.removeItem('ts_pending_trip_context');
            }}
            className="text-[11px] font-extrabold text-[#123D35]/70 hover:text-[#123D35] underline self-end sm:self-center cursor-pointer"
          >
            Clear Link
          </button>
        </div>
      )}

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {GUIDE_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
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
        <div className="bg-[#123D35] text-[#F6F4EE] p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 border-[#DDAA62]">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#DDAA62] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-sm text-white">
                Booking #{confirmedBooking.id} Sent to {confirmedBooking.guideName} ({confirmedBooking.guideId})!
              </h3>
              <p className="text-xs text-white/80">
                Date: {confirmedBooking.date} · Guests: {confirmedBooking.guests} · Total: ₹{confirmedBooking.totalFee} · Status: <strong>Pending Guide Approval</strong>
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {confirmedBooking.guidePhone && (
                  <>
                    <a
                      href={`tel:${confirmedBooking.guidePhone}`}
                      className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg"
                    >
                      <Phone className="w-3 h-3 text-[#DDAA62]" /> Call {confirmedBooking.guidePhone}
                    </a>
                    <a
                      href={`https://wa.me/${cleanPhoneDigits(confirmedBooking.guidePhone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg"
                    >
                      <MessageCircle className="w-3 h-3" /> WhatsApp Guide
                    </a>
                  </>
                )}
                {confirmedBooking.guideEmail && (
                  <a
                    href={`mailto:${confirmedBooking.guideEmail}`}
                    className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg"
                  >
                    <Mail className="w-3 h-3 text-[#DDAA62]" /> {confirmedBooking.guideEmail}
                  </a>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmedBooking(null)}
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-4 py-2 rounded-xl self-start sm:self-center cursor-pointer"
          >
            Done
          </button>
        </div>
      )}

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((guide) => {
          const guidePhone = guide.phone || '+91 98491 10101';
          return (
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

                {/* Direct Contact Bar for Travelers */}
                <div className="bg-[#F6F4EE] rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <a
                    href={`tel:${guidePhone}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#123D35] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DDAA62]" /> {guidePhone}
                  </a>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://wa.me/${cleanPhoneDigits(guidePhone)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-emerald-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg"
                    >
                      <MessageCircle className="w-3 h-3" /> WhatsApp
                    </a>
                    {guide.email && (
                      <a
                        href={`mailto:${guide.email}`}
                        className="inline-flex items-center gap-1 bg-white text-[#123D35] border border-[#123D35]/15 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                      >
                        <Mail className="w-3 h-3 text-[#DDAA62]" /> Email
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#123D35]/10 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xl font-extrabold text-[#123D35]">₹{guide.price}</span>
                  <span className="text-xs text-[#123D35]/60"> / day</span>
                </div>
                <button
                  type="button"
                  onClick={() => openBookingModal(guide)}
                  className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl flex items-center gap-2 transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#DDAA62]" /> Book Guide Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pre-Filled Booking Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmBooking}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-[#123D35]/15 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-extrabold text-[#DDAA62] bg-[#123D35] px-2.5 py-0.5 rounded-full">
                    {selectedGuide.id}
                  </span>
                  {tripContext?.fromPlanner && (
                    <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Auto-filled from Trip Plan
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-extrabold text-[#123D35] mt-1">
                  Book {selectedGuide.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="p-2 rounded-full bg-[#F6F4EE] text-[#123D35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">
                    Your Phone (for Guide)
                  </label>
                  <input
                    type="tel"
                    required
                    value={travelerPhone}
                    onChange={(e) => setTravelerPhone(e.target.value)}
                    placeholder="+91 98480 XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Tour Date</label>
                  <input
                    type="date"
                    required
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl border border-[#123D35]/20 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Group Size</label>
                  <div className="relative">
                    <Users className="w-3.5 h-3.5 text-[#123D35]/50 absolute left-2.5 top-3" />
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full pl-7 pr-2 py-2.5 rounded-xl border border-[#123D35]/20 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Days</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={daysCount}
                    onChange={(e) => setDaysCount(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">
                  Places to Cover / Itinerary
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
              <span>
                Guide Fee (₹{selectedGuide.price}/day × {Math.max(1, daysCount)}d)
              </span>
              <span className="text-base">
                ₹{Number(selectedGuide.price || 800) * Math.max(1, Number(daysCount) || 1)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#123D35] text-[#F6F4EE] text-xs font-extrabold py-3.5 rounded-xl hover:bg-[#0B2621] transition cursor-pointer"
            >
              Confirm &amp; Share Contact Details with Guide
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
