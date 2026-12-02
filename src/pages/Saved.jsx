import { Link } from 'react-router-dom';
import { Heart, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function Saved({ savedIds, onToggleSave }) {
  const savedPlaces = DESTINATIONS.filter((place) => savedIds.includes(place.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#123D35]">Saved Places</h1>
          <p className="text-sm text-[#123D35]/65">
            Your personal Warangal & Hanamkonda shortlist ({savedPlaces.length})
          </p>
        </div>
      </div>

      {savedPlaces.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedPlaces.map((place) => (
            <DestinationCard
              key={place.id}
              destination={place}
              isSaved={true}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#123D35]/10 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#DDAA62]/20 text-[#123D35] flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-[#123D35]">
            Save places to build your Warangal shortlist
          </h2>
          <p className="text-sm text-[#123D35]/65 max-w-md mx-auto">
            Tap the bookmark icon on any destination card to keep track of temples, forts, and lakes you want to visit.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#123D35] text-[#F6F4EE] text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            <Compass className="w-4 h-4 text-[#DDAA62]" /> Explore Warangal
          </Link>
        </div>
      )}
    </div>
  );
}