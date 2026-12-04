import { Link } from 'react-router-dom';
import { MapPin, Clock, Star, Bookmark, Plus, CheckCircle2 } from 'lucide-react';

const FALLBACK_BY_CATEGORY = {
  Heritage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
  Temples: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
  Nature: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
  Wildlife: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
  'Food & Culture': 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80',
};

export default function DestinationCard({ place, isSaved, onToggleSave, onAddToTrip }) {
  if (!place) return null;
  const fallbackImg = place.fallbackImage || FALLBACK_BY_CATEGORY[place.category] || FALLBACK_BY_CATEGORY.Heritage;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[16/10] bg-[#123D35] overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackImg) {
              e.currentTarget.src = fallbackImg;
            }
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="bg-[#DDAA62] text-[#123D35] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-xs">
            {place.category}
          </span>
          <span className="bg-black/55 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Star className="w-3 h-3 text-[#DDAA62]" fill="#DDAA62" />
            {place.rating || '4.8'}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleSave(place.id);
          }}
          aria-label="Save destination"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition ${
            isSaved
              ? 'bg-[#DDAA62] text-[#123D35]'
              : 'bg-black/40 text-white hover:bg-black/65'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-1 text-[11px] text-[#DDAA62] font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{place.era || 'Kakatiya Heritage'}</span>
          </div>
          <h3 className="text-lg font-extrabold leading-snug tracking-tight">
            {place.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#123D35]/70 font-medium">
            <span className="flex items-center gap-1 truncate max-w-[60%]">
              <MapPin className="w-3.5 h-3.5 text-[#DDAA62] shrink-0" />
              <span className="truncate">{place.locality}</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#DDAA62]" />
              {place.estimatedDuration}
            </span>
          </div>

          <p className="text-sm text-[#123D35]/80 line-clamp-2 leading-relaxed">
            {place.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-[#123D35]/10 flex items-center gap-2">
          <Link
            to={`/destination/${place.id}`}
            className="flex-1 bg-[#123D35] text-[#F6F4EE] text-xs font-bold py-2.5 px-4 rounded-xl text-center hover:bg-[#0B2621] transition"
          >
            Explore Details
          </Link>
          {onAddToTrip && (
            <button
              type="button"
              onClick={() => onAddToTrip(place.id)}
              title="Add to Trip Plan"
              className="bg-[#F6F4EE] hover:bg-[#DDAA62] text-[#123D35] text-xs font-bold py-2.5 px-3 rounded-xl flex items-center gap-1 border border-[#123D35]/10 transition"
            >
              <Plus className="w-4 h-4" /> Trip
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
