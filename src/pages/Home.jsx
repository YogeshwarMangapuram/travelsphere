import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  Sparkles,
  Compass,
  Calendar,
  Map,
  Camera,
  Users,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { DESTINATIONS, CATEGORIES } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function Home({ user, savedIds = [], onToggleSave, onAddToTrip }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const safeList = Array.isArray(DESTINATIONS) ? DESTINATIONS.filter(Boolean) : [];

  const filteredDestinations = useMemo(() => {
    return safeList.filter((place) => {
      const matchesCategory =
        selectedCategory === 'All' || place.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        (place.name || '').toLowerCase().includes(q) ||
        (place.locality || '').toLowerCase().includes(q) ||
        (place.summary || '').toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [safeList, query, selectedCategory]);

  const quickActions = [
    { label: 'Explore Nearby', to: '/map', icon: Map, bg: 'bg-[#123D35] text-[#DDAA62]' },
    { label: 'Scan a Place', to: '/scanner', icon: Camera, bg: 'bg-[#DDAA62] text-[#123D35]' },
    { label: 'Ask AI Guide', to: '/ai-guide', icon: Sparkles, bg: 'bg-[#123D35] text-[#DDAA62]' },
    { label: 'Plan a Trip', to: '/planner', icon: Calendar, bg: 'bg-[#123D35] text-[#DDAA62]' },
    { label: 'Find a Guide', to: '/guides', icon: Users, bg: 'bg-[#123D35] text-[#DDAA62]' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Greeting + Hero Banner matching Reference Design */}
      <section className="relative rounded-[2rem] overflow-hidden bg-[#123D35] text-[#F6F4EE] shadow-xl p-6 sm:p-10">
        <img
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1800&q=85"
          alt="Warangal Kakatiya Heritage"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2621]/95 via-[#123D35]/85 to-[#123D35]/45" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-[#DDAA62]">
            <MapPin className="w-3.5 h-3.5" /> Warangal & Hanamkonda, Telangana
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#DDAA62]">
              Namaskaram{user?.name ? `, ${user.name}` : ', Traveler'}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Where would you like to explore today?
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl">
              Discover 12th-century Kakatiya forts, UNESCO temples, emerald lakes, waterfalls, and verified local guides—all in one place.
            </p>
          </div>

          {/* Search Input */}
          <div className="bg-white rounded-2xl p-2 flex items-center gap-2 shadow-lg max-w-2xl">
            <Search className="w-5 h-5 text-[#123D35]/50 ml-2.5 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, temples, lakes, or localities..."
              className="flex-1 bg-transparent text-sm text-[#123D35] px-2 py-2.5 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1.5 text-[#123D35]/50 hover:text-[#123D35]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <Link
              to="/map"
              className="bg-[#123D35] text-[#F6F4EE] text-xs font-extrabold px-4 py-3 rounded-xl flex items-center gap-1.5 hover:bg-[#0B2621] transition shrink-0"
            >
              <span>Map View</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#DDAA62]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Quick-Action Hub Buttons (Explore Nearby, Scan a Place, Ask AI, Plan a Trip, Find a Guide) */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {quickActions.map(({ label, to, icon: Icon, bg }) => (
          <Link
            key={label}
            to={to}
            className="bg-white hover:border-[#DDAA62] border border-[#123D35]/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-2.5 shadow-xs hover:shadow-md transition group"
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs group-hover:scale-105 transition ${bg}`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-xs font-extrabold text-[#123D35] text-center">{label}</span>
          </Link>
        ))}
      </section>

      {/* Category Filter Chips + Verified Count */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123D35]">
              Curated Warangal & Hanamkonda
            </h2>
            <p className="text-xs sm:text-sm text-[#123D35]/65 mt-0.5">
              Showing {filteredDestinations.length} verified locations across Greater Warangal & Mulugu
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                    active
                      ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                      : 'bg-white text-[#123D35] border border-[#123D35]/15 hover:border-[#DDAA62]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations Grid */}
        {filteredDestinations.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#123D35]/10 p-12 text-center space-y-3">
            <Compass className="w-10 h-10 text-[#DDAA62] mx-auto" />
            <h3 className="text-lg font-extrabold text-[#123D35]">No destinations found</h3>
            <p className="text-sm text-[#123D35]/65">
              Try a different search keyword or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-5 py-2.5 rounded-xl"
            >
              Show All {safeList.length} Places
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((place) => (
              <DestinationCard
                key={place.id}
                place={place}
                isSaved={savedIds.includes(place.id)}
                onToggleSave={onToggleSave}
                onAddToTrip={onAddToTrip}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
