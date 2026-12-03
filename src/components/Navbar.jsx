import { Link, useLocation } from 'react-router-dom';
import { Compass, Map, Calendar, Heart, Sparkles, User, MapPin } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();

  const navItems = [
    { path: '/', label: 'Explore', icon: Compass },
    { path: '/map', label: 'Map', icon: Map },
    { path: '/planner', label: 'Trips', icon: Calendar },
    { path: '/saved', label: 'Saved', icon: Heart },
    { path: '/ai-guide', label: 'AI Guide', icon: Sparkles },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur-md border-b border-[#123D35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          {/* Brand Emblem */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[#123D35] text-[#DDAA62] flex items-center justify-center shadow-xs group-hover:scale-105 transition">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#123D35] block leading-none">
                TravelSphere
              </span>
              <span className="text-[11px] font-semibold text-[#123D35]/60 tracking-wider uppercase mt-0.5 block">
                Discover · Explore · Experience
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/90 p-1.5 rounded-2xl border border-[#123D35]/10 shadow-xs">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-xl transition-all ${
                    active
                      ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                      : 'text-[#123D35]/75 hover:text-[#123D35] hover:bg-[#F6F4EE]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#DDAA62]' : ''}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Active Region Pill */}
          <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2 rounded-full border border-[#123D35]/10 text-xs font-bold text-[#123D35] shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" />
            <span>Warangal · Hanamkonda</span>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Floating Bottom Bar */}
      <nav className="lg:hidden fixed bottom-3 inset-x-3 z-40 bg-[#123D35]/95 backdrop-blur-md text-[#F6F4EE] rounded-2xl shadow-xl px-1.5 py-2 flex justify-around border border-white/10">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-semibold transition ${
                active ? 'bg-[#DDAA62] text-[#123D35]' : 'text-[#F6F4EE]/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}