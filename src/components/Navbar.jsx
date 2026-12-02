import { Link, useLocation } from 'react-router-dom';
import { Compass, Calendar, Heart, Sparkles, MapPin } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();

  const navItems = [
    { path: '/', label: 'Explore', icon: Compass },
    { path: '/planner', label: 'Trip Planner', icon: Calendar },
    { path: '/saved', label: 'Saved', icon: Heart },
    { path: '/ai-guide', label: 'AI Guide', icon: Sparkles },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6F4EE]/90 backdrop-blur-md border-b border-[#123D35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[#123D35] text-[#DDAA62] flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#123D35] block leading-none">
                TravelSphere
              </span>
              <span className="text-[11px] font-medium text-[#123D35]/60 tracking-wider uppercase mt-0.5 block">
                Discover · Explore · Experience
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/80 p-1.5 rounded-2xl border border-[#123D35]/10 shadow-xs">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl transition-all ${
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

          {/* Location Pill */}
          <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2 rounded-full border border-[#123D35]/10 text-xs font-semibold text-[#123D35] shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" />
            <span>Warangal, Telangana</span>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Bar */}
      <nav className="md:hidden fixed bottom-3 inset-x-4 z-40 bg-[#123D35]/95 backdrop-blur-md text-[#F6F4EE] rounded-2xl shadow-xl px-2 py-2 flex justify-around border border-white/10">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition ${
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