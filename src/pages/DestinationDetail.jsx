import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Bookmark, Navigation, PlusCircle, Info } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function DestinationDetail({ savedIds, onToggleSave, onAddToTrip }) {
  const { id } = useParams();
  const place = DESTINATIONS.find((d) => d.id === id);

  if (!place) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Destination not found</h2>
        <Link to="/" className="inline-block bg-[#123D35] text-[#F6F4EE] px-5 py-2.5 rounded-xl text-sm">
          Back to Explore
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(place.id);
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#123D35]/80 hover:text-[#123D35]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Explore
      </Link>

      {/* Hero Image Card */}
      <div className="bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-sm">
        <div className="relative aspect-[16/9] max-h-[420px] w-full bg-[#123D35]/10">
          <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-[#DDAA62] text-[#123D35] text-xs font-bold px-3.5 py-1.5 rounded-full">
            {place.category}
          </span>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#123D35]">{place.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#123D35]/70 mt-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#DDAA62]" /> {place.locality}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#DDAA62]" /> {place.estimatedDuration}
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onToggleSave(place.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 border transition ${
                  isSaved
                    ? 'bg-[#123D35] text-[#DDAA62] border-[#123D35]'
                    : 'bg-white text-[#123D35] border-[#123D35]/20 hover:bg-[#F6F4EE]'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={() => onAddToTrip(place.id)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-[#DDAA62] text-[#123D35] hover:bg-[#DDAA62]/90 transition"
              >
                <PlusCircle className="w-4 h-4" /> Add to Trip
              </button>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 bg-[#123D35] text-[#F6F4EE] hover:bg-[#123D35]/90 transition"
              >
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </div>

          <p className="text-base text-[#123D35]/85 leading-relaxed">{place.summary}</p>

          {/* Historical Context */}
          <div className="bg-[#F6F4EE] rounded-2xl p-5 space-y-2">
            <h2 className="font-bold text-base text-[#123D35]">Historical & Cultural Context</h2>
            <p className="text-sm text-[#123D35]/80 leading-relaxed">{place.history}</p>
          </div>

          {/* Visitor Information Card */}
          <div className="border border-[#123D35]/10 rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-base text-[#123D35] flex items-center gap-2">
              <Info className="w-4 h-4 text-[#DDAA62]" /> Visitor Information
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase text-[#123D35]/50">Best Time</dt>
                <dd className="text-[#123D35] mt-0.5">{place.visitorInfo.bestTime}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-[#123D35]/50">Entry Fee</dt>
                <dd className="text-[#123D35] mt-0.5">{place.visitorInfo.entryFee}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-[#123D35]/50">Timings</dt>
                <dd className="text-[#123D35] mt-0.5">{place.visitorInfo.timings}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-[#123D35]/50">Getting There</dt>
                <dd className="text-[#123D35] mt-0.5">{place.visitorInfo.transport}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}