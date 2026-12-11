import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Compass,
  Map,
  Calendar,
  Heart,
  Sparkles,
  Camera,
  Users,
  User,
  LogIn,
  LogOut,
  Bell,
  Briefcase,
  Sliders,
} from 'lucide-react';
import { getAllBookings, syncBookingsFromCloud, subscribeToCloudBookings } from '../lib/guideStore';

export default function Navbar({ user, onLogout }) {
  const { pathname } = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);
  const isGuide = user?.role === 'guide';

  useEffect(() => {
    const computeUnread = () => {
      if (!isGuide) {
        setUnreadCount(0);
        return;
      }
      const count = getAllBookings().filter(
        (b) =>
          String(b.guideId || '').trim().toLowerCase() ===
            String(user.id || '').trim().toLowerCase() && b.unreadByGuide
      ).length;
      setUnreadCount(count);
    };
    computeUnread();
    syncBookingsFromCloud().then(computeUnread);
    const unsub = subscribeToCloudBookings(computeUnread);
    window.addEventListener('ts-storage-sync', computeUnread);
    window.addEventListener('storage', computeUnread);
    return () => {
      window.removeEventListener('ts-storage-sync', computeUnread);
      window.removeEventListener('storage', computeUnread);
      unsub();
    };
  }, [user, isGuide]);

  const travelerNavItems = [
    { path: '/', label: 'Explore', icon: Compass },
    { path: '/map', label: 'Map', icon: Map },
    { path: '/scanner', label: 'Scan', icon: Camera },
    { path: '/planner', label: 'Trips', icon: Calendar },
    { path: '/guides', label: 'Guides', icon: Users },
    { path: '/saved', label: 'Saved', icon: Heart },
    { path: '/ai-guide', label: 'AI Guide', icon: Sparkles },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  const guideNavItems = [
    { path: '/profile', label: 'Guide Workspace', icon: Briefcase },
    { path: '/profile?tab=bookings', label: 'Booking Requests', icon: Bell },
    { path: '/profile?tab=settings', label: 'Rates & Profile', icon: Sliders },
  ];

  const navItems = isGuide ? guideNavItems : travelerNavItems;

  const mobileItems = isGuide
    ? [
        { path: '/profile', label: 'Workspace', icon: Briefcase },
        { path: '/profile?tab=bookings', label: 'Bookings', icon: Bell },
        { path: '/profile?tab=settings', label: 'Rates & Bio', icon: Sliders },
      ]
    : [
        { path: '/', label: 'Home', icon: Compass },
        { path: '/map', label: 'Map', icon: Map },
        { path: '/scanner', label: 'Scan', icon: Camera },
        { path: '/guides', label: 'Guides', icon: Users },
        { path: '/profile', label: 'Profile', icon: User },
      ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6F4EE]/95 backdrop-blur-md border-b border-[#123D35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          <Link to={isGuide ? '/profile' : '/'} className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#123D35]/15 bg-white p-0.5 shadow-xs shrink-0 flex items-center justify-center">
              <img
                src="/logo.jpg"
                alt="TravelSphere Logo"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#123D35] block leading-none">
                TravelSphere
              </span>
              <span className="text-[11px] font-semibold text-[#123D35]/60 tracking-wider uppercase mt-0.5 block">
                {isGuide ? 'Local Guide Partner Portal' : 'Discover · Explore · Experience'}
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1 bg-white/90 p-1.5 rounded-2xl border border-[#123D35]/10 shadow-xs">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active =
                path.includes('?')
                  ? `${pathname}${window.location.search}` === path
                  : pathname === path && !window.location.search;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all ${
                    active
                      ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                      : 'text-[#123D35]/75 hover:text-[#123D35] hover:bg-[#F6F4EE]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#DDAA62]' : ''}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {isGuide && (
              <Link
                to="/profile"
                title="Guide Booking Notifications"
                className="relative p-2.5 rounded-full bg-white border border-[#123D35]/15 text-[#123D35] hover:border-[#DDAA62] transition"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-[#123D35]/15 shadow-xs">
                <Link to="/profile" className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#123D35] text-[#DDAA62] text-xs font-extrabold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="hidden sm:block text-left">
                    <span className="text-xs font-bold text-[#123D35] max-w-[110px] truncate block leading-none">
                      {user.name}
                    </span>
                    <span className="text-[10px] font-mono font-extrabold text-[#123D35]/65 block">
                      {isGuide ? `GUIDE · ${user.id}` : 'TRAVELER'}
                    </span>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={onLogout}
                  aria-label="Sign Out"
                  title="Sign Out"
                  className="p-1.5 text-[#123D35]/60 hover:text-red-600 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 hover:bg-[#0B2621] transition shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5 text-[#DDAA62]" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <nav className="xl:hidden fixed bottom-3 inset-x-3 z-40 bg-[#123D35]/95 backdrop-blur-md text-[#F6F4EE] rounded-2xl shadow-xl px-1.5 py-2 flex justify-around border border-white/10">
        {mobileItems.map(({ path, label, icon: Icon }) => {
          const active = pathname === path.split('?')[0];
          return (
            <Link
              key={path}
              to={path}
              className={`relative flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-semibold transition ${
                active ? 'bg-[#DDAA62] text-[#123D35]' : 'text-[#F6F4EE]/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
              {path.startsWith('/profile') && unreadCount > 0 && (
                <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-red-500" />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
