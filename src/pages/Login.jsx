import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Mail, Lock, User, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name to create an account.');
      return;
    }

    const displayName =
      mode === 'signup'
        ? name.trim()
        : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    onLogin({
      name: displayName,
      email: email.trim(),
      role: 'Explorer',
      joinedAt: new Date().toLocaleDateString(),
    });
    navigate('/');
  };

  const handleDemoLogin = () => {
    onLogin({
      name: 'Yogeshwar Mangapuram',
      email: 'explorer@travelsphere.in',
      role: 'Verified Traveler',
      joinedAt: 'Dec 2026',
    });
    navigate('/');
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-10 pb-28">
      <div className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-[#123D35] text-[#F6F4EE] p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Your Personal Warangal & Kakatiya Companion
            </h1>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Sign in to save your favorite heritage monuments, build custom 1-day routes, and unlock bilingual English & Telugu guidance.
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#DDAA62]" />
              <span>12+ Curated Warangal & Mulugu Landmarks</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#DDAA62]" />
              <span>Instant Trip Sync & Offline Shortlist</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          {/* Mode Tabs */}
          <div className="flex bg-[#F6F4EE] p-1 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold transition ${
                mode === 'login' ? 'bg-[#123D35] text-[#F6F4EE]' : 'text-[#123D35]/70'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold transition ${
                mode === 'signup' ? 'bg-[#123D35] text-[#F6F4EE]' : 'text-[#123D35]/70'
              }`}
            >
              Create Account
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#123D35]">
              {mode === 'login' ? 'Welcome Back, Traveler' : 'Join TravelSphere'}
            </h2>
            <p className="text-xs text-[#123D35]/65 mt-1">
              {mode === 'login'
                ? 'Enter your credentials to access your saved itineraries.'
                : 'Create a free traveler account in seconds.'}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold uppercase text-[#123D35]/65 mb-1.5">
                  Full Name
                </label>
                <div className="flex items-center bg-[#F6F4EE] rounded-xl px-3.5 border border-[#123D35]/10">
                  <User className="w-4 h-4 text-[#123D35]/50" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Yogeshwar Mangapuram"
                    className="w-full bg-transparent text-sm text-[#123D35] px-3 py-3 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase text-[#123D35]/65 mb-1.5">
                Email Address
              </label>
              <div className="flex items-center bg-[#F6F4EE] rounded-xl px-3.5 border border-[#123D35]/10">
                <Mail className="w-4 h-4 text-[#123D35]/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-sm text-[#123D35] px-3 py-3 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#123D35]/65 mb-1.5">
                Password
              </label>
              <div className="flex items-center bg-[#F6F4EE] rounded-xl px-3.5 border border-[#123D35]/10">
                <Lock className="w-4 h-4 text-[#123D35]/50" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-[#123D35] px-3 py-3 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#123D35] text-[#F6F4EE] text-sm font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-[#0B2621] transition"
            >
              <span>{mode === 'login' ? 'Sign In to TravelSphere' : 'Create Free Account'}</span>
              <ArrowRight className="w-4 h-4 text-[#DDAA62]" />
            </button>
          </form>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#123D35]/10 w-full" />
            <span className="bg-white px-3 text-[11px] font-bold uppercase text-[#123D35]/45">
              Or Instant Access
            </span>
            <div className="border-t border-[#123D35]/10 w-full" />
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full bg-[#DDAA62]/25 hover:bg-[#DDAA62]/40 text-[#123D35] text-xs font-extrabold py-3.5 rounded-xl transition"
          >
            Continue with Demo Explorer Account
          </button>
        </div>
      </div>
    </div>
  );
}