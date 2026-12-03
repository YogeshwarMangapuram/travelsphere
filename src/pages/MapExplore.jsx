import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Clock, Navigation, PlusCircle, ArrowUpRight, Bookmark, Compass } from 'lucide-react';
import { DESTINATIONS, CATEGORIES } from '../data/destinations';

export default function MapExplore({ savedIds, onToggleSave, onAddToTrip }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePlace, setActivePlace] = useState(DESTINATIONS[0]);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);

  const visiblePlaces = DESTINATIONS.filter(
    (d) => selectedCategory === 'All' || d.category === selectedCategory
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.985, 79.585],
      zoom: 12,
      zoomControl: true,
    });

    // 100% Free Standard OpenStreetMap Tiles - No API Key Required
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    visiblePlaces.forEach((place) => {
      const isSelected = activePlace?.id === place.id;
      const pinIcon = L.divIcon({
        className: 'custom-ts-pin',
        html: `<div style="
          background:${isSelected ? '#DDAA62' : '#123D35'};
          color:${isSelected ? '#123D35' : '#F6F4EE'};
          border:2.5px solid #FFFFFF;
          padding:5px 11px;
          border-radius:999px;
          font-weight:800;
          font-size:11px;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,0,0,0.28);
          cursor:pointer;
          transform:translate(-50%, -50%);
        ">${place.name.split('(')[0].trim()}</div>`,
      });

      const marker = L.marker([place.lat, place.lng], { icon: pinIcon });
      marker.on('click', () => {
        setActivePlace(place);
        map.flyTo([place.lat, place.lng], 13, { duration: 0.6 });
      });
      marker.addTo(layer);
    });
  }, [visiblePlaces, activePlace]);

  const selectPlace = (place) => {
    setActivePlace(place);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([place.lat, place.lng], 13, { duration: 0.6 });
    }
  };

  const isSaved = activePlace && savedIds.includes(activePlace.id);
  const googleMapsUrl = activePlace
    ? `https://www.google.com/maps/dir/?api=1&destination=${activePlace.lat},${activePlace.lng}`
    : '#';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 pb-28 space-y-5">
      {/* Header & Filter Chips */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#123D35]">
            Interactive Greater Warangal Map
          </h1>
          <p className="text-xs sm:text-sm text-[#123D35]/65">
            Powered by OpenStreetMap · Click any pin or place card to preview and launch turn-by-turn navigation.
          </p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                const next = DESTINATIONS.find((d) => cat === 'All' || d.category === cat);
                if (next) selectPlace(next);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-[#123D35] text-[#F6F4EE]'
                  : 'bg-white text-[#123D35] border border-[#123D35]/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Active Place Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 bg-white rounded-3xl overflow-hidden border border-[#123D35]/15 shadow-sm h-[420px] sm:h-[520px] relative z-10">
          <div ref={mapContainerRef} className="w-full h-full" />
        </div>

        {activePlace && (
          <div className="bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-md flex flex-col">
            <div className="relative aspect-[16/10] bg-[#123D35]">
              <img
                src={activePlace.image}
                alt={activePlace.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#DDAA62] text-[#123D35] text-xs font-extrabold px-3 py-1 rounded-full">
                {activePlace.category}
              </span>
              <button
                type="button"
                onClick={() => onToggleSave(activePlace.id)}
                className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center ${
                  isSaved ? 'bg-[#DDAA62] text-[#123D35]' : 'bg-black/45 text-white'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="p-5 space-y-3.5">
              <div>
                <h2 className="text-xl font-extrabold text-[#123D35]">{activePlace.name}</h2>
                <p className="text-xs font-semibold text-[#123D35]/60 mt-1">
                  {activePlace.distanceFromStation}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#123D35]/70 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {activePlace.locality}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#DDAA62]" /> {activePlace.estimatedDuration}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#123D35]/80 leading-relaxed">{activePlace.summary}</p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#123D35] text-[#F6F4EE] text-xs font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#0B2621] transition"
                >
                  <Navigation className="w-4 h-4 text-[#DDAA62]" /> Directions
                </a>
                <button
                  type="button"
                  onClick={() => onAddToTrip(activePlace.id)}
                  className="bg-[#DDAA62] text-[#123D35] text-xs font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#DDAA62]/90 transition"
                >
                  <PlusCircle className="w-4 h-4" /> Add to Trip
                </button>
              </div>

              <Link
                to={`/destination/${activePlace.id}`}
                className="w-full border border-[#123D35]/15 text-[#123D35] text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#F6F4EE] transition"
              >
                <span>Open Complete Visitor Guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Quick Jump Strip of All Filtered Destinations */}
      <div className="bg-white rounded-3xl border border-[#123D35]/10 p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#123D35]/65">
          <Compass className="w-4 h-4 text-[#DDAA62]" /> Jump to Any Location ({visiblePlaces.length})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {visiblePlaces.map((place) => {
            const selected = activePlace?.id === place.id;
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => selectPlace(place)}
                className={`text-left p-3 rounded-2xl border transition flex items-center gap-3 ${
                  selected
                    ? 'bg-[#123D35] text-[#F6F4EE] border-[#123D35]'
                    : 'bg-[#F6F4EE]/70 text-[#123D35] border-[#123D35]/10 hover:border-[#DDAA62]'
                }`}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-11 h-11 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="font-bold text-xs block truncate">{place.name}</span>
                  <span
                    className={`text-[11px] block truncate ${
                      selected ? 'text-[#DDAA62]' : 'text-[#123D35]/60'
                    }`}
                  >
                    {place.locality}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}