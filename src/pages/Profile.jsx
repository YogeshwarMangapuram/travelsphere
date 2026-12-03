import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Globe, Heart, Calendar, ShieldCheck, LogIn } from 'lucide-react';

export default function Profile({ savedIds, tripIds }) {
  const [preferredLang, setPreferredLang] = useState('English');
  const [guestName, setGuestName] = useState('Warangal Explorer');
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleAuthPreview = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatusMsg(`Magic link ready for ${email} (connect VITE_SUPABASE_URL in .env to enable live cloud sync).`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* User Summary Card */}
      <section className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center font-extrabold text-xl shrink-0">
            <User className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#DDAA62]">
              TravelSphere Traveler Profile
            </span>
            <h1 className="text-2xl font-extrabold text-white">{guestName}</h1>
            <p className="text-xs text-white/75">Local Device Session · Warangal First Edition</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            to="/saved"
            className="bg-white/10 hover:bg-white/15 px-4 py-2.5 rounded-2xl text-center"
          >
            <span className="block text-lg font-extrabold text-[#DDAA62]">{savedIds.length}</span>
            <span className="text-[11px] text-white/80 flex items-center gap-1">
              <Heart className="w-3 h-3" /> Saved
            </span>
          </Link>
          <Link
            to="/planner"
            className="bg-white/10 hover:bg-white/15 px-4 py-2.5 rounded-2xl text-center"
          >
            <span className="block text-lg font-extrabold text-[#DDAA62]">{tripIds.length}</span>
            <span className="text-[11px] text-white/80 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Trip Stops
            </span>
          </Link>
        </div>
      </section>

      {/* Preferences Card */}
      <section className="bg-white rounded-3xl border border-[#123D35]/10 p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-[#123D35] flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#DDAA62]" /> App Preferences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#123D35]/60 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full bg-[#F6F4EE] text-[#123D35] text-sm font-medium px-4 py-2.5 rounded-xl border border-[#123D35]/10 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#123D35]/60 mb-1.5">
              Default AI Guide Language
            </label>
            <select
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value)}
              className="w-full bg-[#F6F4EE] text-[#123D35] text-sm font-medium px-4 py-2.5 rounded-xl border border-[#123D35]/10 focus:outline-none"
            >
              <option value="English">English</option>
              <option value="Telugu">తెలుగు (Telugu)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Supabase Cloud Sync Card */}
      <section className="bg-white rounded-3xl border border-[#123D35]/10 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-[#123D35] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-lg font-extrabold text-[#123D35]">Cloud Account Sync</h2>
            <p className="text-xs sm:text-sm text-[#123D35]/70">
              Sign in with your email to sync your Warangal shortlist and itineraries across devices via Supabase Auth.
            </p>
          </div>
        </div>

        <form onSubmit={handleAuthPreview} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 bg-[#F6F4EE] text-[#123D35] text-sm px-4 py-3 rounded-xl border border-[#123D35]/10 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#123D35] text-[#F6F4EE] text-sm font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#0B2621] transition"
          >
            <LogIn className="w-4 h-4 text-[#DDAA62]" /> Send Login Link
          </button>
        </form>

        {statusMsg && (
          <p className="text-xs font-medium text-[#123D35] bg-[#DDAA62]/20 px-4 py-2.5 rounded-xl">
            {statusMsg}
          </p>
        )}
      </section>
    </div>
  );
}