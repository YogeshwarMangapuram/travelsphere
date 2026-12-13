import { useState, useEffect } from 'react';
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
  Loader2,
} from 'lucide-react';
import {
  supabase,
  generateGuideId,
  getAllGuides,
  registerOrUpdateGuide,
  syncGuidesFromCloud,
  saveAccountToCloud,
  fetchAccountByEmail,
  signInWithGoogleOAuth,
} from '../lib/guideStore';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [role, setRole] = useState('traveler');
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [guideIdInput, setGuideIdInput] = useState('');

  const [specialty, setSpecialty] = useState('Heritage Guide');
  const [location, setLocation] = useState('Hanamkonda & Fort Warangal');
  const [languages, setLanguages] = useState('Telugu, English, Hindi');
  const [price, setPrice] = useState('800');
  const [guidePhone, setGuidePhone] = useState('');
  const [bio, setBio] = useState(
    'Verified Warangal local guide offering personalized heritage walks, temple history, and local food trails.'
  );

  // Respect the exact role the user chose when clicking "Continue with Google"
  useEffect(() => {
    if (!supabase) return;
    let mounted = true;

    const handleOAuthSession = async (session) => {
      if (!session?.user || !mounted) return;
      const gUser = session.user;
      const userEmail = (gUser.email || '').trim().toLowerCase();
      const fullName =
        gUser.user_metadata?.full_name ||
        gUser.user_metadata?.name ||
        userEmail.split('@')[0] ||
        'Traveler';

      const intendedRole = localStorage.getItem('ts_pending_oauth_role') || 'traveler';
      localStorage.removeItem('ts_pending_oauth_role');

      await syncGuidesFromCloud();
      const existingGuide = getAllGuides().find(
        (g) => g.email?.trim().toLowerCase() === userEmail
      );
      const existingAcc = await fetchAccountByEmail(userEmail);

      // If user explicitly chose Local Guide on the login screen
      if (intendedRole === 'guide') {
        const guideProfile = existingGuide || {
          id: existingAcc?.guide_id || generateGuideId(),
          role: 'guide',
          name: existingAcc?.name || fullName,
          email: userEmail,
          specialty: 'Heritage Guide',
          location: existingAcc?.city || 'Warangal & Hanamkonda',
          languages: ['Telugu', 'English'],
          tags: ['Heritage Guide', 'Warangal Fort'],
          price: 800,
          rating: '5.0',
          reviews: 1,
          experience: 'Verified Local',
          verified: true,
          avatar:
            gUser.user_metadata?.avatar_url ||
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
          bio: 'Verified Warangal local guide.',
        };
        await registerOrUpdateGuide(guideProfile);
        await saveAccountToCloud({ ...guideProfile, role: 'guide', provider: 'google' });
        onLogin({
          ...guideProfile,
          role: 'guide',
          hasGuideProfile: true,
          provider: 'google',
        });
        navigate('/profile');
        return;
      }

      // Otherwise user explicitly chose Traveler — open Traveler Mode even if email also has a guide profile
      const travelerId =
        existingAcc?.id && !existingAcc.id.startsWith('TS-WGL-')
          ? existingAcc.id
          : `TRV-${Date.now().toString().slice(-4)}`;

      const travelerObj = {
        id: travelerId,
        guideId: existingGuide?.id || null,
        hasGuideProfile: Boolean(existingGuide),
        role: 'traveler',
        name: existingAcc?.name || fullName,
        email: userEmail,
        city: existingAcc?.city || 'Warangal, Telangana',
        provider: 'google',
      };
      await saveAccountToCloud(travelerObj);
      onLogin(travelerObj);
      navigate('/');
    };

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session) handleOAuthSession(data.session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        handleOAuthSession(session);
      }
    });

    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, [navigate, onLogin]);

  const handleGoogleClick = async () => {
    setError('');
    setLoadingGoogle(true);
    try {
      await signInWithGoogleOAuth(role);
    } catch (err) {
      setLoadingGoogle(false);
      setError(
        err?.message?.includes('not enabled')
          ? 'Google Sign-In is disabled in Supabase. Enable Google under Authentication → Providers.'
          : err?.message || 'Unable to start Google Sign-In.'
      );
    }
  };

  const handleRoleChange = async (nextRole) => {
    if (nextRole === 'guide') await syncGuidesFromCloud();
    setRole(nextRole);
    setMode('signin');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await syncGuidesFromCloud();

      if (role === 'traveler') {
        const cleanEmail = email.trim().toLowerCase();
        const existing = await fetchAccountByEmail(cleanEmail);
        const linkedGuide = getAllGuides().find(
          (g) => g.email?.trim().toLowerCase() === cleanEmail
        );

        if (mode === 'signin') {
          if (!existing && !linkedGuide) {
            setError('No account found with this email. Click "Sign Up" to create your account first.');
            setSubmitting(false);
            return;
          }
          if (existing?.password && existing.password !== password) {
            setError('Incorrect password. Please try again.');
            setSubmitting(false);
            return;
          }
          const travelerSession = {
            id:
              existing?.id && !existing.id.startsWith('TS-WGL-')
                ? existing.id
                : `TRV-${Date.now().toString().slice(-4)}`,
            guideId: linkedGuide?.id || null,
            hasGuideProfile: Boolean(linkedGuide),
            role: 'traveler',
            name: existing?.name || linkedGuide?.name || cleanEmail.split('@')[0],
            email: cleanEmail,
            password: existing?.password || password,
            city: existing?.city || 'Warangal, Telangana',
            provider: existing?.provider || 'email',
          };
          await saveAccountToCloud(travelerSession);
          onLogin(travelerSession);
          navigate('/');
          return;
        }

        // Traveler Sign Up — block duplicate emails
        if (existing) {
          setError('An account with this email already exists. Click "Sign In" instead.');
          setSubmitting(false);
          return;
        }
        if (password.length < 6) {
          setError('Please choose a password with at least 6 characters.');
          setSubmitting(false);
          return;
        }

        const formattedName = name
          .trim()
          .split(/\s+/)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');

        const travelerObj = {
          id: `TRV-${Date.now().toString().slice(-4)}`,
          guideId: linkedGuide?.id || null,
          hasGuideProfile: Boolean(linkedGuide),
          role: 'traveler',
          name: formattedName,
          email: cleanEmail,
          password,
          city: 'Warangal, Telangana',
          provider: 'email',
        };
        await saveAccountToCloud(travelerObj);
        onLogin(travelerObj);
        navigate('/');
        return;
      }

      // GUIDE SIGN IN
      if (mode === 'signin') {
        const cleanId = guideIdInput.trim();
        const existing = getAllGuides().find(
          (g) =>
            g.id.toUpperCase() === cleanId.toUpperCase() ||
            g.email.toLowerCase() === cleanId.toLowerCase()
        );
        if (!existing) {
          setError('Guide ID or Email not found. Check your ID or click "Register" to create a guide profile.');
          setSubmitting(false);
          return;
        }
        const cloudAcc = await fetchAccountByEmail(existing.email);
        if (cloudAcc?.password && cloudAcc.password !== password) {
          setError('Incorrect guide password. Please try again.');
          setSubmitting(false);
          return;
        }
        const guideSession = { ...existing, role: 'guide', hasGuideProfile: true };
        await saveAccountToCloud({ ...guideSession, password: cloudAcc?.password || password });
        onLogin(guideSession);
        navigate('/profile');
        return;
      }

      // GUIDE REGISTRATION — allow an existing traveler email to activate a guide profile once, block duplicate guide profiles
      const cleanGuideEmail = email.trim().toLowerCase();
      const dupGuide = getAllGuides().find(
        (g) => g.email?.trim().toLowerCase() === cleanGuideEmail
      );

      if (dupGuide) {
        setError(
          `This email already has Guide ID ${dupGuide.id}. Switch to "Sign In" above.`
        );
        setSubmitting(false);
        return;
      }
      if (password.length < 6) {
        setError('Please choose a password with at least 6 characters.');
        setSubmitting(false);
        return;
      }

      const newId = generateGuideId();
      const guideObj = {
        id: newId,
        role: 'guide',
        hasGuideProfile: true,
        name: name.trim(),
        email: cleanGuideEmail,
        password,
        specialty,
        location: location.trim() || 'Warangal & Hanamkonda',
        languages: languages
          .split(',')
          .map((l) => l.trim())
          .filter(Boolean),
        tags: [specialty, 'Warangal Fort', 'Thousand Pillar Temple'],
        phone: guidePhone.trim() || '+91 98491 10101',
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
      await saveAccountToCloud(guideObj);
      onLogin(guideObj);
      navigate('/profile');
    } catch (err) {
      setError(err?.message || 'Authentication error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#F6F4EE] flex items-center justify-center px-4 py-8 pb-28">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-[2rem] overflow-hidden border border-[#123D35]/10 shadow-xl">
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
              {role === 'guide'
                ? 'Local Guide Partner Workspace'
                : 'Your Gateway to Kakatiya Heritage'}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {role === 'guide'
                ? 'Dedicated portal for verified Warangal guides to receive live booking alerts, accept trips, and manage daily rates.'
                : 'Sign in with Google or email to sync your Warangal trips and connect with verified local guides.'}
            </p>
          </div>

          <div className="relative z-10 space-y-2.5 pt-6 border-t border-white/15 text-xs text-white/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Use One Email for Both Traveler & Guide Modes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Separate Traveler & Guide Workspaces</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#DDAA62] shrink-0" />
              <span>Real-Time Booking Notifications</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 p-7 sm:p-10 space-y-5">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-1.5 bg-[#F6F4EE] p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => handleRoleChange('traveler')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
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
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
                role === 'guide'
                  ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                  : 'text-[#123D35]/70 hover:text-[#123D35]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#DDAA62]" /> Local Guide
            </button>
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={loadingGoogle}
            className="w-full bg-white hover:bg-[#F6F4EE] text-[#123D35] border border-[#123D35]/20 text-xs font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 transition shadow-2xs cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>
              {loadingGoogle
                ? 'Redirecting to Google...'
                : `Continue with Google (${role === 'guide' ? 'Guide' : 'Traveler'})`}
            </span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#123D35]/10 w-full" />
            <span className="bg-white px-3 text-[11px] font-bold text-[#123D35]/45 uppercase">
              or with email
            </span>
            <div className="border-t border-[#123D35]/10 w-full" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-[#123D35]">
              {role === 'traveler'
                ? mode === 'signin'
                  ? 'Traveler Sign In'
                  : 'Create Traveler Account'
                : mode === 'signin'
                ? 'Guide Partner Sign In'
                : 'Register as Local Guide'}
            </h2>

            <div className="flex items-center gap-1 bg-[#F6F4EE] p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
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
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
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

          {role === 'traveler' && (
            <div className="space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#123D35]/45 hover:text-[#123D35]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {role === 'guide' && mode === 'signin' && (
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">
                  Guide ID or Registered Email
                </label>
                <div className="relative">
                  <BadgeCheck className="w-4 h-4 text-[#DDAA62] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={guideIdInput}
                    onChange={(e) => setGuideIdInput(e.target.value)}
                    placeholder="e.g. TS-WGL-101"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#123D35]/20 text-sm font-mono font-bold text-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123D35] mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#123D35]/45 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#123D35]/45 hover:text-[#123D35]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {role === 'guide' && mode === 'register' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#123D35] mb-1">Specialty</label>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35] bg-white"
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
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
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
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-3">
                <label className="block text-xs font-bold text-[#123D35] mb-1">Contact Phone / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={guidePhone}
                  onChange={(e) => setGuidePhone(e.target.value)}
                  placeholder="+91 98491 XXXXX"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#123D35]/20 text-sm text-[#123D35]"
                />
              </div>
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
            disabled={submitting}
            className="w-full bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#DDAA62]" />
            ) : (
              <>
                <span>
                  {role === 'traveler'
                    ? mode === 'signin'
                      ? 'Sign In to TravelSphere'
                      : 'Create Traveler Account'
                    : mode === 'signin'
                    ? 'Sign In to Guide Workspace'
                    : 'Generate Guide ID & Register'}
                </span>
                <ArrowRight className="w-4 h-4 text-[#DDAA62]" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
