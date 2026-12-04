cat << 'EOF' > src/pages/Guides.jsx
import { useState } from 'react';
import { Search, Star, CheckCircle2, MapPin, Calendar, MessageSquare, ShieldCheck } from 'lucide-react';

const GUIDES = [
  {
    id: 'ramesh-kumar',
    name: 'Ramesh Kumar',
    specialty: 'Heritage Guide',
    tags: ['Warangal Fort', 'Ramappa Temple', 'Kakatiya History'],
    languages: ['Telugu', 'English', 'Hindi'],
    location: 'Hanamkonda & Fort Warangal',
    rating: '4.9',
    reviews: 128,
    experience: '9+ years',
    price: 800,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'ASI-licensed Kakatiya heritage storyteller specializing in Warangal Fort inscriptions, Queen Rudrama Devi history, and Ramappa floating-brick engineering.',
  },
  {
    id: 'lakshmi-devi',
    name: 'Lakshmi Narayana',
    specialty: 'Temple Guide',
    tags: ['Thousand Pillar Temple', 'Bhadrakali Temple', 'Inavolu'],
    languages: ['Telugu', 'English'],
    location: 'Hanamkonda',
    rating: '4.9',
    reviews: 94,
    experience: '11+ years',
    price: 700,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Expert in Trikutalayam temple iconography, Chalukya-Kakatiya sculpture symbolism, and early-morning darshan logistics.',
  },
  {
    id: 'srinivas-rao',
    name: 'Srinivas Rao',
    specialty: 'Food & Culture',
    tags: ['Sarvapindi Trail', 'Warangal Durries', 'Pembarthi Brass'],
    languages: ['Telugu', 'Hindi', 'English'],
    location: 'Station Road & Kazipet',
    rating: '4.8',
    reviews: 76,
    experience: '7+ years',
    price: 600,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Curates authentic Telangana culinary walks across Hanamkonda Chowrasta and direct artisan visits to GI-tagged Warangal Durries weavers.',
  },
  {
    id: 'anitha-reddy',
    name: 'Anitha Reddy',
    specialty: 'Nature & Eco',
    tags: ['Laknavaram Lake', 'Pakhal Sanctuary', 'Pandavula Gutta'],
    languages: ['Telugu', 'English'],
    location: 'Mulugu & Narsampet Circuit',
    rating: '4.8',
    reviews: 63,
    experience: '6+ years',
    price: 950,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    bio: 'Eco-tourism & rock-art guide leading guided treks at Pandavula Gutta caves, Pakhal birding trails, and Bogatha Waterfall excursions.',
  },
];

const GUIDE_FILTERS = ['All', 'Heritage Guide', 'Temple Guide', 'Food & Culture', 'Nature & Eco'];

export default function Guides() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [bookedGuide, setBookedGuide] = useState(null);

  const filtered = GUIDES.filter((g) => {
    const matchesCat = filter === 'All' || g.specialty === filter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.location.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DDAA62]">
          <ShieldCheck className="w-4 h-4" /> Verified Local Experts
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Connect with a Local Warangal Guide
        </h1>
        <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
          Book background-verified Kakatiya historians, temple specialists, and Telangana food experts for deeper cultural storytelling.
        </p>

        <div className="bg-white rounded-2xl p-2 flex items-center gap-2 max-w-xl">
          <Search className="w-5 h-5 text-[#123D35]/50 ml-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by guide name, monument, or locality..."
            className="flex-1 bg-transparent text-sm text-[#123D35] px-2 py-2 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {GUIDE_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${
              filter === cat
                ? 'bg-[#123D35] text-[#F6F4EE]'
                : 'bg-white text-[#123D35] border border-[#123D35]/15'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {bookedGuide && (
        <div className="bg-[#123D35] text-[#F6F4EE] p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#DDAA62]">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#DDAA62] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-white">
                Booking Request Sent to {bookedGuide.name}!
              </h3>
              <p className="text-xs text-white/75">
                Estimated rate: ₹{bookedGuide.price}/day · Languages: {bookedGuide.languages.join(', ')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookedGuide(null)}
            className="bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-4 py-2 rounded-xl self-start sm:self-center"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((guide) => (
          <div
            key={guide.id}
            className="bg-white rounded-3xl border border-[#123D35]/10 p-6 shadow-xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={guide.avatar}
                  alt={guide.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 border-2 border-[#DDAA62]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-extrabold text-[#123D35] truncate">{guide.name}</h2>
                    <span className="inline-flex items-center gap-1 bg-[#123D35] text-[#DDAA62] text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  </div>
                  <p className="text-xs text-[#123D35]/65 mt-0.5">
                    {guide.languages.join(' · ')} · {guide.experience}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-bold text-[#123D35] mt-1.5">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#DDAA62]" fill="#DDAA62" />
                      {guide.rating} ({guide.reviews} reviews)
                    </span>
                    <span className="text-[#123D35]/60 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {guide.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#F6F4EE] text-[#123D35] text-[11px] font-bold px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-[#123D35]/80 leading-relaxed">{guide.bio}</p>
            </div>

            <div className="pt-4 border-t border-[#123D35]/10 flex items-center justify-between gap-3">
              <div>
                <span className="text-xl font-extrabold text-[#123D35]">₹{guide.price}</span>
                <span className="text-xs text-[#123D35]/60"> / day (estimated)</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBookedGuide(guide)}
                  className="bg-[#F6F4EE] hover:bg-[#DDAA62]/30 text-[#123D35] text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition"
                >
                  <MessageSquare className="w-4 h-4" /> Message
                </button>
                <button
                  type="button"
                  onClick={() => setBookedGuide(guide)}
                  className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition"
                >
                  <Calendar className="w-4 h-4 text-[#DDAA62]" /> Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
EOF