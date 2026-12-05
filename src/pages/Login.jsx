import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  User,
  ShieldCheck,
  ArrowRight,
  BadgeCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  MapPin,
  IndianRupee,
  CheckCircle2,
} from 'lucide-react';
import {
  generateGuideId,
  getAllGuides,
  registerOrUpdateGuide,
  syncGuidesFromCloud,
} from '../lib/guideStore';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [role, setRole] = useState('traveler'); // 'traveler' | 'guide'
  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Auth fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [guideIdInput, setGuideIdInput] = useState('');

  // Guide registration fields
  const [specialty, setSpecialty] = useState('Heritage Guide');
  const [location, setLocation] = useState('Hanamkonda & Fort Warangal');
  const [languages, setLanguages] = useState('Telugu, English, Hindi');
  const [price, setPrice] = useState('800');
  const [bio, setBio] = useState(
    'Verified Warangal local guide offering personalized heritage walks, temple history, and local food trails.'
  );

  const handleRoleChange = async (nextRole) => {
    if (nextRole === 'guide') await syncGuidesFromCloud();
    setRole(nextRole);
    setMode('signin');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (role === 'traveler') {
      const displayName =
        name.trim() ||
        (email.includes('@') ? email.split('@')[0].replace(/[._]/g, ' ') : 'Yogeshwar');
      const formattedName = displayName
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

      onLogin({
        id: `TRV-${Date.now().toString().slice(-4)}`,
        role: 'traveler',
        name: formattedName,
        email: email.trim() || 'traveler@travelsphere.in',
        city: 'Warangal, Telangana',
      });
      navigate('/');
      return;
    }

    // Guide Sign In
    if (mode === 'signin') {
      const cleanId = guideIdInput.trim().toUpperCase();
      const existing = getAllGuides().find(
        (g) => g.id.toUpperCase() === cleanId || g.email.toLowerCase() === cleanId.toLowerCase()
      );
      if (!existing) {
        setError('Invalid Guide ID or Email. Please check your credentials or register as a new guide.');
        return;
      }
      onLogin({ ...existing, role: 'guide' });
      navigate('/profile');
      return;
    }

    // Guide Registration
    const newId = generateGuideId();
    const guideObj = {
      id: newId,
      role: 'guide',
      name: name.trim(),
      email: email.trim(),
      specialty,
      location: location.trim() || 'Warangal & Hanamkonda',
      languages: languages
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
      tags: [specialty, 'Warangal Fort', 'Thousand Pillar Temple'],
      price: Number(price) || 800,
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
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-[2rem] overflow-hidden border border-[#123D35]/10 shadow-xl">
        {/* Left Visual Brand Panel */}
        <div className="lg:col-span-5 relative bg-[#123D35] text-[#F6F4EE] p-8 flex flex-col justify-between overflow-hidden min-h-[260px]">
          <img
            src="/places/warangal-fort.jpg"
            alt="Warangal Fort"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#123D35]/85 via-[#123D35]/90 to-[#0B2621]" />

          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shadow-md">
              <Compass className="w-6 h-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Your Gateway to Kakatiya Heritage
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Sign in to sync your saved Warangal destinations, build custom routes, and connect with verified local guides.
            </p>
          </div>

          <div className="relative z-10 space-y-2.5 pt-6 border-t border-white/15 text-xs text-white/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>30 Curated Warangal & Mulugu Landmarks</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Verified Local Guide Booking & Live Alerts</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Bilingual English & తెలుగు AI Assistant</span>
            </div>
          </div>
        </div>

        {/* Right Authentication Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 p-7 sm:p-10 space-y-5">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-1.5 bg-[#F6F4EE] p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => handleRoleChange('traveler')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                role === 'traveler'
                  ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                  : 'text-[#123D35]/70 hover:text-[#123D35]'
              }`}
            >
              <User className="w-4 h-4 text-[#DDAA62]" /> Traveler
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('guide')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                role === 'guide'
                  ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                  : 'text-[#123D35]/70 hover:text-[#123D35]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#DDAA62]" /> Local Guide
            </button>
          </div>

          {/* Heading & Sign In / Create Account Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div>
              <h2 className="text-xl font-extrabold text-[#123D35]">
                {role === 'traveler'
                  ? mode === 'signin'
                    ? 'Welcome Back'
                    : 'Create Traveler Account'
                  : mode === 'signin'
                  ? 'Guide Partner Sign In'
                  : 'Register as Local Guide'}
              </h2>
              <p className="text-xs text-[#123D35]/65 mt-0.5">
                {role === 'traveler'
                  ? 'Enter your credentials to access your trips'
                  : 'Sign in with your verified Guide ID to manage bookings'}
              </p>
            </div>

            <div className="flex items-center gap-1 bg-[#F6F4EE] p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  mode === 'signin'
                    ? 'bg-white text-[#123D35] shadow-2xs'
                    : 'text-[#123D35]/65'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  mode === 'register'
                    ? 'bg-white text-[#123D35] shadow-2xs'
                    : 'text-[#123D35]/65'
                }`}
              >
                {role === 'guide' ? 'Register' : 'Sign Up'}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          {/* TRAVELER FORM */}
          {role === 'traveler' && (
            <div className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] focus:outline-none focus:border-[#123D35]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] focus:outline-none focus:border-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] focus:outline-none focus:border-[#123D35]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-[#123D35]/45 hover:text-[#123D35]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GUIDE SIGN IN FORM */}
          {role === 'guide' && mode === 'signin' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                  Guide ID or Registered Email
                </label>
                <div className="relative">
                  <BadgeCheck className="w-4 h-4 text-[#DDAA62] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={guideIdInput}
                    onChange={(e) => setGuideIdInput(e.target.value)}
                    placeholder="e.g. TS-WGL-101"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#123D35]/20 text-sm font-mono font-bold text-[#123D35] focus:outline-none focus:border-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] focus:outline-none focus:border-[#123D35]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-[#123D35]/45 hover:text-[#123D35]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GUIDE REGISTRATION FORM */}
          {role === 'guide' && mode === 'register' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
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
                    placeholder="guide@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Specialty</label>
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
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Base Area</label>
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
                    Create Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">
                  Languages & Expertise Bio
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-xs text-[#123D35]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer"
          >
            <span>
              {role === 'traveler'
                ? mode === 'signin'
                  ? 'Sign In to TravelSphere'
                  : 'Create Traveler Account'
                : mode === 'signin'
                ? 'Sign In to Guide Dashboard'
                : 'Generate Guide ID & Register'}
            </span>
            <ArrowRight className="w-4 h-4 text-[#DDAA62]" />
          </button>
        </form>
      </div>
    </div>
  );
}
