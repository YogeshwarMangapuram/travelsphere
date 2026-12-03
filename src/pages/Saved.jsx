import { Link } from 'react-router-dom';
import { Heart, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function Saved({ savedIds, onToggleSave, onAddToTrip }) {
  const savedPlaces = DESTINATIONS.filter((d) => savedIds.includes(d.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#123D35]">
            Your Saved Warangal Shortlist
          </h1>
          <p className="text-xs sm:text-sm text-[#123D35]/65">
            {savedPlaces.length} bookmarked places ready for your next visit
          </p>
        </div>
      </div>

      {savedPlaces.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#123D35]/10 p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F6F4EE] text-[#123D35] flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7 text-[#DDAA62]" />
          </div>
          <h2 className="text-xl font-extrabold text-[#123D35]">No saved destinations yet</h2>
          <p className="text-sm text-[#123D35]/65 max-w-md mx-auto">
            Tap the bookmark icon on any Warangal monument, temple, or lake card to save it here.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#123D35] text-[#F6F4EE] text-xs font-bold px-5 py-3 rounded-xl"
          >
            <Compass className="w-4 h-4 text-[#DDAA62]" /> Explore Warangal
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedPlaces.map((place) => (
            <DestinationCard
              key={place.id}
              place={place}
              isSaved={true}
              onToggleSave={onToggleSave}
              onAddToTrip={onAddToTrip}
            />
          ))}
        </div>
      )}
    </div>
  );
}