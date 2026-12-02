import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Sparkles, Compass, Calendar, Map, Heart, ArrowRight } from 'lucide-react';
import { DESTINATIONS, CATEGORIES } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function Home({ savedIds, onToggleSave }) {
    const [query, setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredDestinations = useMemo(() => {
        return DESTINATIONS.filter((place) => {
            const matchesCategory =
                selectedCategory === 'All' || place.category === selectedCategory;
            const q = query.trim().toLowerCase();
            const matchesQuery =
                !q ||
                place.name.toLowerCase().includes(q) ||
                place.locality.toLowerCase().includes(q) ||
                place.summary.toLowerCase().includes(q);
            return matchesCategory && matchesQuery;
        });
    }, [query, selectedCategory]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
            {/* Cinematic Photographic Hero Banner */}
            <section className="relative rounded-[2rem] overflow-hidden bg-[#123D35] text-[#F6F4EE] shadow-lg min-h-[360px] flex items-center">
                <img
                    src="https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1800&q=85"
                    alt="Warangal Heritage"
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B2621]/95 via-[#123D35]/80 to-[#123D35]/30" />

                <div className="relative z-10 p-6 sm:p-10 md:p-12 max-w-3xl space-y-5">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-white/15 backdrop-blur-md text-[#DDAA62] px-4 py-1.5 rounded-full border border-white/15">
                        <Compass className="w-3.5 h-3.5" />
                        <span>Warangal’s Heritage in Your Hands</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
                        Discover, Understand & Experience <span className="text-[#DDAA62]">Warangal.</span>
                    </h1>

                    <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
                        Explore 12th-century Kakatiya monuments, ancient temples, and serene lakes—backed by verified history, route handoffs, and bilingual AI guidance.
                    </p>

                    {/* Glassmorphic Search Bar */}
                    <div className="pt-2 max-w-xl">
                        <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-1.5">
                            <Search className="w-5 h-5 text-[#123D35]/45 ml-3.5 shrink-0" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search Warangal Fort, Thousand Pillar Temple, lakes..."
                                className="w-full bg-transparent text-[#123D35] placeholder-[#123D35]/45 px-3 py-2.5 text-sm font-medium focus:outline-none"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery('')}
                                    aria-label="Clear search"
                                    className="p-2 text-[#123D35]/50 hover:text-[#123D35]"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                            <span className="hidden sm:inline-flex bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-4 py-2.5 rounded-xl">
                                Search
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Action Ecosystem Strip (Matches Showcase Mockup) */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <Link
                    to="/ai-guide"
                    className="bg-white hover:bg-[#123D35] group p-4 rounded-2xl border border-[#123D35]/10 shadow-xs transition-all flex items-center gap-3.5"
                >
                    <div className="w-11 h-11 rounded-xl bg-[#DDAA62]/20 group-hover:bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0 transition">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-bold text-sm text-[#123D35] group-hover:text-white transition">
                            AI Travel Guide
                        </p>
                        <p className="text-xs text-[#123D35]/65 group-hover:text-white/75 transition">
                            English & తెలుగు
                        </p>
                    </div>
                </Link>

                <Link
                    to="/planner"
                    className="bg-white hover:bg-[#123D35] group p-4 rounded-2xl border border-[#123D35]/10 shadow-xs transition-all flex items-center gap-3.5"
                >
                    <div className="w-11 h-11 rounded-xl bg-[#DDAA62]/20 group-hover:bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0 transition">
                        <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-bold text-sm text-[#123D35] group-hover:text-white transition">
                            Trip Planner
                        </p>
                        <p className="text-xs text-[#123D35]/65 group-hover:text-white/75 transition">
                            Build day itinerary
                        </p>
                    </div>
                </Link>

                <Link
                    to="/saved"
                    className="bg-white hover:bg-[#123D35] group p-4 rounded-2xl border border-[#123D35]/10 shadow-xs transition-all flex items-center gap-3.5"
                >
                    <div className="w-11 h-11 rounded-xl bg-[#DDAA62]/20 group-hover:bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0 transition">
                        <Heart className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-bold text-sm text-[#123D35] group-hover:text-white transition">
                            Saved Places
                        </p>
                        <p className="text-xs text-[#123D35]/65 group-hover:text-white/75 transition">
                            {savedIds.length} bookmarked
                        </p>
                    </div>
                </Link>

                <a
                    href="https://www.google.com/maps/search/Tourist+attractions+in+Warangal,+Telangana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-[#123D35] group p-4 rounded-2xl border border-[#123D35]/10 shadow-xs transition-all flex items-center gap-3.5"
                >
                    <div className="w-11 h-11 rounded-xl bg-[#DDAA62]/20 group-hover:bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0 transition">
                    </div>
                    <div>
                        <p className="font-bold text-sm text-[#123D35] group-hover:text-white transition">
                            Explore Map
                        </p>
                        <p className="text-xs text-[#123D35]/65 group-hover:text-white/75 transition">
                            Open Google Maps
                        </p>
                    </div>
                </a>
            </section>

            {/* Filter Bar & Section Title */}
            <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h2 className="text-2xl font-extrabold text-[#123D35]">
                            {selectedCategory === 'All' ? 'Curated Warangal & Hanamkonda' : `${selectedCategory} Destinations`}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#123D35]/65">
                            Showing {filteredDestinations.length} verified {filteredDestinations.length === 1 ? 'location' : 'locations'}
                        </p>
                    </div>

                    {/* Category Filter Chips */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {CATEGORIES.map((category) => {
                            const active = selectedCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${active
                                            ? 'bg-[#123D35] text-[#F6F4EE] shadow-xs'
                                            : 'bg-white text-[#123D35]/80 border border-[#123D35]/15 hover:border-[#123D35]/40'
                                        }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Destination Cards Grid */}
                {filteredDestinations.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDestinations.map((place) => (
                            <DestinationCard
                                key={place.id}
                                destination={place}
                                isSaved={savedIds.includes(place.id)}
                                onToggleSave={onToggleSave}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl border border-[#123D35]/10 p-12 text-center space-y-3">
                        <p className="text-lg font-bold text-[#123D35]">No places match these filters.</p>
                        <p className="text-sm text-[#123D35]/65 max-w-md mx-auto">
                            Try clearing your search query or switching back to all Warangal & Hanamkonda attractions.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setQuery('');
                                setSelectedCategory('All');
                            }}
                            className="mt-2 inline-flex items-center gap-2 bg-[#123D35] text-[#F6F4EE] text-sm font-semibold px-5 py-2.5 rounded-xl"
                        >
                            Reset Filters <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}
