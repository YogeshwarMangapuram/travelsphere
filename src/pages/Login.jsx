import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  User,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  BadgeCheck,
  MapPin,
  IndianRupee,
} from 'lucide-react';
import {
  DEFAULT_GUIDES,
  generateGuideId,
  getAllGuides,
  registerOrUpdateGuide,
} from '../lib/guideStore';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [role, setRole] = useState('traveler'); // 'traveler' | 'guide'
  const [mode, setMode] = useState('signin'); // 'signin' | 'register'

  // Shared fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guideIdInput, setGuideIdInput] = useState('TS-WGL-101');

  // Guide-specific fields
  const [specialty, setSpecialty] = useState('Heritage Guide');
  const [location, setLocation] = useState('Hanamkonda & Fort Warangal');
  const [languages, setLanguages] = useState('Telugu, English, Hindi');
  const [price, setPrice] = useState('800');
  const [bio, setBio] = useState(
    'Verified Warangal local guide offering personalized heritage walks, temple history, and food trails.'
  );

  const allGuides = getAllGuides();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (role === 'traveler') {
      const userObj = {
        id: `TRV-${Date.now().toString().slice(-4)}`,
        role: 'traveler',
        name: name.trim() || 'Yogeshwar Mangapuram',
        email: email.trim() || 'yogeshwar@travelsphere.in',
        city: 'Warangal, Telangana',
      };
      onLogin(userObj);
      navigate('/');
      return;
    }

    // Guide Sign-In by existing Guide ID
    if (mode === 'signin') {
      const existing = allGuides.find(
        (g) => g.id.toLowerCase() === guideIdInput.trim().toLowerCase()
      );
      if (existing) {
        onLogin({ ...existing, role: 'guide' });
        navigate('/profile');
        return;
      }
    }

    // New Guide Registration -> generates unique Guide ID (e.g. TS-WGL-4821)
    const newId = generateGuideId();
    const guideObj = {
      id: newId,
      role: 'guide',
      name: name.trim() || 'Local Expert',
      email: email.trim() || `${newId.toLowerCase()}@travelsphere.in`,
      specialty,
      location: location.trim() || 'Warangal & Hanamkonda',
      languages: languages
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
      tags: [specialty, 'Warangal Fort', 'Thousand Pillar Temple'],
      price: Number(price) || 750,
      rating: '5.0',
      reviews: 1,
      experience: 'Verified Local',
      verified: true,
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio,
    };

    await registerOrUpdateGuide(guideObj);
    onLogin(guideObj);
    navigate('/profile');
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#F6F4EE] flex items-center justify-center px-4 py-8 pb-28">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-5 bg-white rounded-[2rem] overflow-hidden border border-[#123D35]/10 shadow-xl">
        {/* Left Brand & Instant Guide ID Login Panel */}
        <div className="lg:col-span-2 bg-[#123D35] text-[#F6F4EE] p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-white leading-tight">
              TravelSphere Portal
            </h1>
            <p className="text-xs text-white/75 leading-relaxed">
              Sign in as a <strong>Traveler</strong> or tap any verified <strong>Guide ID</strong> below to open that guide’s live booking inbox.
            </p>
          </div>

          <div className="space-y-2 bg-white/10 p-3.5 rounded-2xl border border-white/10">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DDAA62] block">
              1-Tap Verified Guide Logins (10 Guides)
            </span>
            <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
              {DEFAULT_GUIDES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    onLogin({ ...g, role: 'guide' });
                    navigate('/profile');
                  }}
                  className="w-full text-left bg-black/25 hover:bg-black/45 px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-white block truncate">{g.name}</span>
                    <span className="text-[10px] text-white/60 block truncate">
                      {g.specialty} · ₹{g.price}/day
                    </span>
                  </div>
                  <span className="font-mono text-[#DDAA62] font-extrabold shrink-0">
                    {g.id}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Interactive Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 p-6 sm:p-9 space-y-5">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-2 bg-[#F6F4EE] p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => setRole('traveler')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                role === 'traveler'
                  ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                  : 'text-[#123D35]/70'
              }`}
            >
              <User className="w-4 h-4 text-[#DDAA62]" /> Traveler Account
            </button>
            <button
              type="button"
              onClick={() => setRole('guide')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                role === 'guide'
                  ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                  : 'text-[#123D35]/70'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#DDAA62]" /> Local Guide Portal
            </button>
          </div>

          {role === 'guide' && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`px-3.5 py-1.5 rounded-full font-bold ${
                  mode === 'signin'
                    ? 'bg-[#DDAA62] text-[#123D35]'
                    : 'bg-[#F6F4EE] text-[#123D35]/70'
                }`}
              >
                Sign In with Guide ID
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`px-3.5 py-1.5 rounded-full font-bold ${
                  mode === 'register'
                    ? 'bg-[#DDAA62] text-[#123D35]'
                    : 'bg-[#F6F4EE] text-[#123D35]/70'
                }`}
              >
                Register New Guide (Generate ID)
              </button>
            </div>
          )}

          {role === 'guide' && mode === 'signin' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                  Select or Type Verified Guide ID
                </label>
                <div className="relative">
                  <BadgeCheck className="w-4 h-4 text-[#DDAA62] absolute left-3.5 top-3.5" />
                  <select
                    value={guideIdInput}
                    onChange={(e) => setGuideIdInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#123D35]/20 text-sm font-mono font-bold text-[#123D35] bg-white focus:outline-none focus:border-[#123D35]"
                  >
                    {allGuides.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.id} — {g.name} ({g.specialty})
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-[11px] text-[#123D35]/60 mt-2">
                  Every guide ID (`TS-WGL-101` to `TS-WGL-110` plus newly registered guides) opens that guide’s dedicated notification inbox and Accept/Decline dashboard.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'guide' ? 'e.g., Kiran Kumar' : 'e.g., Yogeshwar'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              {role === 'guide' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#123D35] mb-1">
                        Specialty
                      </label>
                      <select
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] bg-white"
                      >
                        <option>Heritage Guide</option>
                        <option>Temple Guide</option>
                        <option>Food & Culture</option>
                        <option>Nature & Eco</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#123D35] mb-1">
                        Daily Fee (₹ INR)
                      </label>
                      <div className="relative">
                        <IndianRupee className="w-3.5 h-3.5 text-[#123D35]/50 absolute left-3 top-3" />
                        <input
                          type="number"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#123D35] mb-1">
                        Base Area
                      </label>
                      <div className="relative">
                        <MapPin className="w-3.5 h-3.5 text-[#DDAA62] absolute left-3 top-3" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#123D35] mb-1">
                        Languages Spoken
                      </label>
                      <input
                        type="text"
                        value={languages}
                        onChange={(e) => setLanguages(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#123D35] mb-1">
                      Guide Bio & Expertise
                    </label>
                    <textarea
                      rows={2}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-xs text-[#123D35]"
                    />
                  </div>
                </>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
          >
            <Sparkles className="w-4 h-4 text-[#DDAA62]" />
            <span>
              {role === 'guide'
                ? mode === 'register'
                  ? 'Register & Generate Verified Guide ID'
                  : 'Access Guide Dashboard'
                : 'Continue to TravelSphere'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
