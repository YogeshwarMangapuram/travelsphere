import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BadgeCheck,
  Bell,
  CheckCircle2,
  XCircle,
  Calendar,
  Users,
  MapPin,
  LogOut,
  ShieldCheck,
  User,
  PhoneCall,
  Share2,
  QrCode,
  AlertTriangle,
  IndianRupee,
  Save,
  MessageCircle,
  Mail,
} from 'lucide-react';
import {
  getAllGuides,
  getAllBookings,
  updateBookingStatus,
  markGuideBookingsRead,
  syncBookingsFromCloud,
  subscribeToCloudBookings,
  getCloudSyncStatus,
  registerOrUpdateGuide,
} from '../lib/guideStore';

function extractTravelerPhone(bk) {
  if (bk.travelerPhone) return bk.travelerPhone;
  const match = String(bk.notes || '').match(/\[Phone:\s*([^\]]+)\]/);
  return match ? match[1].trim() : '';
}

function cleanDigits(p) {
  return String(p || '').replace(/[^\d]/g, '');
}

export default function Profile({ user, onUserUpdate, onLogout, savedIds = [], tripIds = [] }) {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'all';

  const [bookings, setBookings] = useState(() => getAllBookings());
  const [emergencyContact, setEmergencyContact] = useState(
    () => localStorage.getItem('ts_emergency_contact') || '+91 98480 12345'
  );
  const [bloodGroup, setBloodGroup] = useState(
    () => localStorage.getItem('ts_blood_group') || 'O+'
  );
  const [sosStatus, setSosStatus] = useState('');
  const [cloudStatus, setCloudStatus] = useState(() => getCloudSyncStatus());

  // Guide editable profile state
  const [guidePrice, setGuidePrice] = useState(user?.price || 800);
  const [guidePhone, setGuidePhone] = useState(user?.phone || '+91 98491 10101');
  const [guideLocation, setGuideLocation] = useState(user?.location || 'Warangal & Hanamkonda');
  const [guideBio, setGuideBio] = useState(user?.bio || '');
  const [savedBanner, setSavedBanner] = useState('');

  useEffect(() => {
    if (user?.role === 'guide') {
      setGuidePrice(user.price || 800);
      setGuidePhone(user.phone || '+91 98491 10101');
      setGuideLocation(user.location || 'Warangal & Hanamkonda');
      setGuideBio(user.bio || '');
    }
  }, [user]);

  useEffect(() => {
    const sync = () => {
      setBookings(getAllBookings());
      setCloudStatus(getCloudSyncStatus());
    };
    syncBookingsFromCloud().then((list) => {
      setBookings(list);
      setCloudStatus(getCloudSyncStatus());
    });
    const unsub = subscribeToCloudBookings(setBookings);
    window.addEventListener('ts-storage-sync', sync);
    window.addEventListener('storage', sync);
    if (user?.role === 'guide' && user?.id) {
      markGuideBookingsRead(user.id);
    }
    return () => {
      window.removeEventListener('ts-storage-sync', sync);
      window.removeEventListener('storage', sync);
      unsub();
    };
  }, [user]);

  const handleSaveSafetyInfo = (nextContact, nextBlood) => {
    setEmergencyContact(nextContact);
    setBloodGroup(nextBlood);
    localStorage.setItem('ts_emergency_contact', nextContact);
    localStorage.setItem('ts_blood_group', nextBlood);
  };

  const handleSaveGuideSettings = async (e) => {
    e.preventDefault();
    const updatedGuide = {
      ...user,
      price: Number(guidePrice) || 800,
      phone: guidePhone.trim() || '+91 98491 10101',
      location: guideLocation.trim() || 'Warangal & Hanamkonda',
      bio: guideBio.trim(),
    };
    await registerOrUpdateGuide(updatedGuide);
    if (onUserUpdate) onUserUpdate(updatedGuide);
    setSavedBanner('Guide rate & contact info synced to live directory!');
    setTimeout(() => setSavedBanner(''), 3000);
  };

  const handleShareLiveSOS = () => {
    const passId = user?.id || 'TS-WGL-PASS';
    const holder = user?.name || 'TravelSphere Visitor';
    const sendWhatsApp = (coordsText) => {
      const msg = encodeURIComponent(
        `🚨 TravelSphere Emergency SOS\nTraveler: ${holder} (${passId})\nBlood Group: ${bloodGroup}\nLocation: ${coordsText}\nSent from TravelSphere Warangal Safety Pass`
      );
      window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer');
    };

    if ('geolocation' in navigator) {
      setSosStatus('Fetching live GPS coordinates...');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSosStatus('');
          const { latitude, longitude } = pos.coords;
          sendWhatsApp(`https://maps.google.com/?q=${latitude},${longitude}`);
        },
        () => {
          setSosStatus('');
          sendWhatsApp('Warangal / Hanamkonda Circuit (GPS signal restricted)');
        },
        { timeout: 5000 }
      );
    } else {
      sendWhatsApp('Warangal / Hanamkonda Circuit');
    }
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="bg-white rounded-3xl p-8 border border-[#123D35]/10 shadow-sm space-y-4">
          <h1 className="text-2xl font-extrabold text-[#123D35]">Sign In to TravelSphere</h1>
          <p className="text-sm text-[#123D35]/70">
            Access your Traveler profile, Digital Tourist Pass, or sign in with your verified Local Guide ID.
          </p>
          <Link
            to="/login"
            className="inline-block bg-[#123D35] text-[#F6F4EE] text-xs font-extrabold px-6 py-3.5 rounded-xl"
          >
            Open Traveler &amp; Guide Portal
          </Link>
        </div>
      </div>
    );
  }

  const isGuide = user.role === 'guide';
  const guideBookings = isGuide
    ? bookings.filter(
        (b) =>
          String(b.guideId || '').trim().toLowerCase() ===
          String(user.id || '').trim().toLowerCase()
      )
    : [];
  const acceptedBookings = guideBookings.filter((b) => b.status === 'Accepted');
  const pendingBookings = guideBookings.filter((b) => b.status === 'Pending');
  const totalEarnings = acceptedBookings.reduce((sum, b) => sum + (Number(b.totalFee) || 0), 0);

  const travelerBookings = !isGuide
    ? bookings.filter(
        (b) =>
          b.travelerName?.toLowerCase() === user.name?.toLowerCase() ||
          b.travelerEmail?.toLowerCase() === user.email?.toLowerCase()
      )
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* Header Card */}
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#DDAA62] text-[#123D35] text-2xl font-extrabold flex items-center justify-center shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">{user.name}</h1>
              <span className="inline-flex items-center gap-1 bg-white/15 text-[#DDAA62] text-xs font-mono font-extrabold px-3 py-1 rounded-full">
                {isGuide ? <BadgeCheck className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                {isGuide ? `Verified Guide · ${user.id}` : `Pass ID: ${user.id || 'TS-TRV'}`}
              </span>
            </div>
            <p className="text-xs text-white/75 mt-1">
              {user.email} · {user.location || user.city || 'Warangal, Telangana'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="bg-white/10 hover:bg-red-500/80 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 self-start sm:self-center transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Live Cloud Sync Diagnostic Banner */}
      <div
        className={`rounded-2xl px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 border ${
          cloudStatus.connected
            ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
            : 'bg-amber-50 text-amber-900 border-amber-300'
        }`}
      >
        <span className="font-bold">
          {cloudStatus.connected
            ? '● Live Cloud Sync Active — Cross-device bookings sync automatically every 4s'
            : `▲ Local-Only Mode: ${cloudStatus.error || 'Supabase not connected'}`}
        </span>
        <button
          type="button"
          onClick={() =>
            syncBookingsFromCloud().then((list) => {
              setBookings(list);
              setCloudStatus(getCloudSyncStatus());
            })
          }
          className="underline font-extrabold cursor-pointer"
        >
          Refresh Now
        </button>
      </div>

      {/* DEDICATED GUIDE PARTNER WORKSPACE */}
      {isGuide ? (
        <div className="space-y-6">
          {/* Guide KPI Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-[#123D35]">{pendingBookings.length}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Pending Requests</span>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-emerald-700">{acceptedBookings.length}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Confirmed Tours</span>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-[#123D35]">₹{totalEarnings}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Confirmed Earnings</span>
            </div>
          </div>

          {/* Guide Booking Requests */}
          {activeTab !== 'settings' && (
            <div className="bg-white rounded-3xl p-6 border border-[#123D35]/10 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#123D35] text-[#DDAA62] flex items-center justify-center">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#123D35]">
                      Incoming Traveler Bookings ({guideBookings.length})
                    </h2>
                    <p className="text-xs text-[#123D35]/65">
                      Manage requests &amp; contact travelers directly for Guide ID <strong>{user.id}</strong>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#123D35] bg-[#F6F4EE] px-3 py-1.5 rounded-full">
                  <ShieldCheck className="w-4 h-4 text-[#DDAA62]" /> ₹{user.price}/day
                </span>
              </div>

              {guideBookings.length === 0 ? (
                <div className="bg-[#F6F4EE] rounded-2xl p-8 text-center space-y-2">
                  <p className="text-sm font-extrabold text-[#123D35]">No booking requests yet</p>
                  <p className="text-xs text-[#123D35]/65">
                    When travelers book your Guide ID ({user.id}), their itinerary and contact details appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {guideBookings.map((bk) => {
                    const tPhone = extractTravelerPhone(bk);
                    const cleanNotes = String(bk.notes || '')
                      .replace(/\[Phone:[^\]]+\]/g, '')
                      .trim();
                    return (
                      <div
                        key={bk.id}
                        className="bg-[#F6F4EE] rounded-2xl p-4 sm:p-5 border border-[#123D35]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-extrabold text-[#123D35]">
                              #{bk.id}
                            </span>
                            <span
                              className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                bk.status === 'Accepted'
                                  ? 'bg-emerald-700 text-white'
                                  : bk.status === 'Declined'
                                  ? 'bg-red-600 text-white'
                                  : 'bg-[#DDAA62] text-[#123D35]'
                              }`}
                            >
                              {bk.status}
                            </span>
                          </div>
                          <h3 className="text-base font-extrabold text-[#123D35]">
                            Traveler: {bk.travelerName}
                          </h3>
                          <p className="text-xs text-[#123D35]/75 flex flex-wrap items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#123D35]" /> {bk.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-[#123D35]" /> {bk.guests} Guests
                            </span>
                            <span className="font-bold">Fee: ₹{bk.totalFee}</span>
                          </p>
                          {cleanNotes && (
                            <p className="text-xs text-[#123D35]/75 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#DDAA62] shrink-0" /> {cleanNotes}
                            </p>
                          )}

                          {/* Traveler Direct Contact Bar for Guide */}
                          <div className="flex flex-wrap items-center gap-2 pt-1.5">
                            {tPhone && (
                              <>
                                <a
                                  href={`tel:${tPhone}`}
                                  className="inline-flex items-center gap-1 bg-white text-[#123D35] border border-[#123D35]/15 text-[11px] font-extrabold px-2.5 py-1 rounded-lg"
                                >
                                  <PhoneCall className="w-3 h-3 text-[#DDAA62]" /> {tPhone}
                                </a>
                                <a
                                  href={`https://wa.me/${cleanDigits(tPhone)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 bg-emerald-700 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg"
                                >
                                  <MessageCircle className="w-3 h-3" /> WhatsApp Traveler
                                </a>
                              </>
                            )}
                            {bk.travelerEmail && (
                              <a
                                href={`mailto:${bk.travelerEmail}`}
                                className="inline-flex items-center gap-1 bg-white text-[#123D35] border border-[#123D35]/15 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                              >
                                <Mail className="w-3 h-3 text-[#DDAA62]" /> {bk.travelerEmail}
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(bk.id, 'Accepted')}
                            className="bg-[#123D35] hover:bg-[#0B2621] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#DDAA62]" /> Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(bk.id, 'Declined')}
                            className="bg-white hover:bg-red-50 text-red-700 border border-red-200 text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" /> Decline
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Guide Rates & Public Profile Editor */}
          {activeTab !== 'bookings' && (
            <form
              onSubmit={handleSaveGuideSettings}
              className="bg-white rounded-3xl p-6 border border-[#123D35]/10 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#123D35]">
                    Guide Service Settings, Rate &amp; Contact
                  </h2>
                  <p className="text-xs text-[#123D35]/65">
                    Shown to travelers browsing your guide listing and bookings
                  </p>
                </div>
                {savedBanner && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                    {savedBanner}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">
                    Daily Fee (₹ INR)
                  </label>
                  <div className="relative">
                    <IndianRupee className="w-3.5 h-3.5 text-[#123D35]/50 absolute left-3 top-3" />
                    <input
                      type="number"
                      value={guidePrice}
                      onChange={(e) => setGuidePrice(e.target.value)}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={guidePhone}
                    onChange={(e) => setGuidePhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">
                    Operating Circuit / Base Area
                  </label>
                  <input
                    type="text"
                    value={guideLocation}
                    onChange={(e) => setGuideLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">
                  Expertise &amp; Tour Bio
                </label>
                <textarea
                  rows={2}
                  value={guideBio}
                  onChange={(e) => setGuideBio(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-xs text-[#123D35]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4 text-[#DDAA62]" /> Save Guide Profile Changes
              </button>
            </form>
          )}
        </div>
      ) : (
        /* TRAVELER DASHBOARD */
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-[#123D35]">{savedIds.length}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Saved Places</span>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-[#123D35]">{tripIds.length}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Trip Stops</span>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-[#123D35]/10 text-center">
              <span className="text-2xl font-extrabold text-[#123D35]">{travelerBookings.length}</span>
              <span className="text-xs text-[#123D35]/65 block mt-1">Guide Bookings</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#123D35]/10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#123D35]">My Guide Bookings</h2>
              <Link to="/guides" className="text-xs font-extrabold text-[#123D35] underline">
                + Book a Guide
              </Link>
            </div>
            {travelerBookings.length === 0 ? (
              <p className="text-xs text-[#123D35]/65">
                No guide bookings yet. Visit the Guides page to book a verified local expert.
              </p>
            ) : (
              <div className="space-y-2.5">
                {travelerBookings.map((bk) => {
                  const gObj = getAllGuides().find((g) => g.id === bk.guideId);
                  const gPhone = bk.guidePhone || gObj?.phone || '+91 98491 10101';
                  const gEmail = bk.guideEmail || gObj?.email;
                  return (
                    <div
                      key={bk.id}
                      className="bg-[#F6F4EE] p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <h3 className="text-sm font-extrabold text-[#123D35]">
                          {bk.guideName} ({bk.guideId})
                        </h3>
                        <p className="text-xs text-[#123D35]/70">
                          Date: {bk.date} · {bk.guests} Guests · ₹{bk.totalFee}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {gPhone && (
                            <>
                              <a
                                href={`tel:${gPhone}`}
                                className="inline-flex items-center gap-1 bg-white text-[#123D35] border border-[#123D35]/15 text-[11px] font-extrabold px-2.5 py-1 rounded-lg"
                              >
                                <PhoneCall className="w-3 h-3 text-[#DDAA62]" /> {gPhone}
                              </a>
                              <a
                                href={`https://wa.me/${cleanDigits(gPhone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 bg-emerald-700 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg"
                              >
                                <MessageCircle className="w-3 h-3" /> WhatsApp Guide
                              </a>
                            </>
                          )}
                          {gEmail && (
                            <a
                              href={`mailto:${gEmail}`}
                              className="inline-flex items-center gap-1 bg-white text-[#123D35] border border-[#123D35]/15 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                            >
                              <Mail className="w-3 h-3 text-[#DDAA62]" /> {gEmail}
                            </a>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-extrabold px-3 py-1 rounded-full self-start sm:self-center ${
                          bk.status === 'Accepted'
                            ? 'bg-emerald-700 text-white'
                            : bk.status === 'Declined'
                            ? 'bg-red-600 text-white'
                            : 'bg-[#DDAA62] text-[#123D35]'
                        }`}
                      >
                        {bk.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Traveler Digital Tourist Pass & Emergency SOS */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#123D35]/10 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center border border-red-200">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                    Offline Ready · Greater Warangal &amp; Mulugu Safety
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#123D35]">
                    Digital Tourist Pass &amp; Emergency SOS
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShareLiveSOS}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{sosStatus || 'Share Live GPS SOS on WhatsApp'}</span>
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#123D35] to-[#0B2621] text-[#F6F4EE] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-2.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="bg-[#DDAA62] text-[#123D35] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                    Verified TravelSphere Pass
                  </span>
                  <span className="text-xs font-mono text-white/80">
                    {user.id || 'TS-WGL-PASS'}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white">{user.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-white/60 block mb-1">
                      Emergency Family Contact (Saved Offline)
                    </label>
                    <input
                      type="text"
                      value={emergencyContact}
                      onChange={(e) => handleSaveSafetyInfo(e.target.value, bloodGroup)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-white/60 block mb-1">
                      Blood Group
                    </label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => handleSaveSafetyInfo(emergencyContact, e.target.value)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                        <option key={bg} value={bg} className="text-[#123D35]">
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white text-[#123D35] p-3.5 rounded-2xl flex flex-col items-center justify-center shrink-0 self-center">
                <QrCode className="w-16 h-16 text-[#123D35]" />
                <span className="text-[10px] font-mono font-extrabold mt-1">
                  {user.id || 'TS-WGL'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="tel:100"
                className="bg-[#F6F4EE] hover:bg-[#DDAA62]/25 p-3.5 rounded-2xl flex items-center justify-between border border-[#123D35]/10 transition"
              >
                <div>
                  <span className="text-xs font-extrabold text-[#123D35] block">Warangal Police</span>
                  <span className="text-[11px] text-[#123D35]/65">24×7 Control Room</span>
                </div>
                <span className="inline-flex items-center gap-1 bg-[#123D35] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl">
                  <PhoneCall className="w-3.5 h-3.5 text-[#DDAA62]" /> 100
                </span>
              </a>

              <a
                href="tel:108"
                className="bg-[#F6F4EE] hover:bg-[#DDAA62]/25 p-3.5 rounded-2xl flex items-center justify-between border border-[#123D35]/10 transition"
              >
                <div>
                  <span className="text-xs font-extrabold text-[#123D35] block">Emergency Ambulance</span>
                  <span className="text-[11px] text-[#123D35]/65">MGM &amp; Hanamkonda</span>
                </div>
                <span className="inline-flex items-center gap-1 bg-[#123D35] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl">
                  <PhoneCall className="w-3.5 h-3.5 text-[#DDAA62]" /> 108
                </span>
              </a>

              <a
                href="tel:180042546464"
                className="bg-[#F6F4EE] hover:bg-[#DDAA62]/25 p-3.5 rounded-2xl flex items-center justify-between border border-[#123D35]/10 transition"
              >
                <div>
                  <span className="text-xs font-extrabold text-[#123D35] block">Telangana Tourism</span>
                  <span className="text-[11px] text-[#123D35]/65">Tourist Helpline</span>
                </div>
                <span className="inline-flex items-center gap-1 bg-[#123D35] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl">
                  <PhoneCall className="w-3.5 h-3.5 text-[#DDAA62]" /> Call
                </span>
              </a>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
