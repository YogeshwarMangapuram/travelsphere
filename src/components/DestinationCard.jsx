import { Link } from 'react-router-dom';
import { MapPin, Clock, Bookmark, Navigation, ArrowUpRight } from 'lucide-react';

export default function DestinationCard({ destination, isSaved, onToggleSave }) {
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination.lat},${destination.lng}`;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-[#123D35]/10 flex flex-col transition-all duration-300 hover:-translate-y-1">
      {/* Immersive Image Header with Gradient Overlay */}
      <div className="relative aspect-[16/11] bg-[#123D35] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2621]/90 via-[#0B2621]/25 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
          <span className="bg-[#DDAA62] text-[#123D35] text-xs font-bold px-3.5 py-1 rounded-full shadow-sm">
            {destination.category}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(destination.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save place'}
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition shadow-sm ${
              isSaved
                ? 'bg-[#DDAA62] text-[#123D35]'
                : 'bg-black/35 text-white hover:bg-black/55 border border-white/20'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title & Location Overlaid on Image Bottom */}
        <div className="absolute bottom-3.5 inset-x-4 text-white">
          <h3 className="text-xl font-bold leading-tight tracking-tight drop-shadow-xs">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-white/85 mt-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#DDAA62] shrink-0" />
            <span>{destination.locality}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <p className="text-sm text-[#123D35]/80 leading-relaxed line-clamp-2">
          {destination.summary}
        </p>

        <div className="space-y-3 pt-2 border-t border-[#123D35]/10">
          <div className="flex items-center justify-between text-xs text-[#123D35]/65 font-medium">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#DDAA62]" />
              {destination.estimatedDuration}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to={`/destination/${destination.id}`}
              className="flex-1 bg-[#123D35] text-[#F6F4EE] text-sm font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#0B2621] transition shadow-xs"
            >
              <span>Explore Place</span>
              <ArrowUpRight className="w-4 h-4 text-[#DDAA62]" />
            </Link>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#123D35]/20 bg-[#F6F4EE]/60 text-[#123D35] text-sm font-semibold py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#DDAA62]/20 transition"
              title="Directions on Google Maps"
            >
              <Navigation className="w-4 h-4" />
              <span className="hidden sm:inline">Map</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}