import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Clock, Navigation, PlusCircle, ArrowUpRight, Bookmark } from 'lucide-react';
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
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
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
          padding:4px 10px;
          border-radius:999px;
          font-weight:700;
          font-size:11px;
          white-space:nowrap;
          box-shadow:0 4px 12px rgba(0,0,0,0.25);
          transform:translate(-50%, -50%);
        ">${place.name}</div>`,
      });

      const marker = L.marker([place.lat, place.lng], { icon: pinIcon });
      marker.on('click', () => {
        setActivePlace(place);
        map.flyTo([place.lat, place.lng], 14, { duration: 0.6 });
      });
      marker.addTo(layer);
    });
  }, [visiblePlaces, activePlace]);

  const isSaved = activePlace && savedIds.includes(activePlace.id);
  const googleMapsUrl = activePlace
    ? `https://www.google.com/maps/dir/?api=1&destination=${activePlace.lat},${activePlace.lng}`
    : '#';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 pb-28 space-y-4">
      {/* Top Category Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#123D35]">Interactive Warangal Map</h1>
          <p className="text-xs sm:text-sm text-[#123D35]/65">
            Tap any monument or lake marker to inspect details and launch turn-by-turn directions.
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
                if (next) setActivePlace(next);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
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

      {/* Split Map + Selected Destination Preview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 bg-white rounded-3xl overflow-hidden border border-[#123D35]/15 shadow-sm h-[420px] sm:h-[520px] relative z-10">
          <div ref={mapContainerRef} className="w-full h-full" />
        </div>

        {/* Selected Pin Preview Card */}
        {activePlace && (
          <div className="bg-white rounded-3xl overflow-hidden border border-[#123D35]/10 shadow-md flex flex-col">
            <div className="relative aspect-[16/10] bg-[#123D35]">
              <img
                src={activePlace.image}
                alt={activePlace.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#DDAA62] text-[#123D35] text-xs font-bold px-3 py-1 rounded-full">
                {activePlace.category}
              </span>
              <button
                type="button"
                onClick={() => onToggleSave(activePlace.id)}
                className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center ${
                  isSaved ? 'bg-[#DDAA62] text-[#123D35]' : 'bg-black/40 text-white'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#123D35]">{activePlace.name}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#123D35]/65 mt-1.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {activePlace.locality}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#DDAA62]" /> {activePlace.estimatedDuration}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#123D35]/80 leading-relaxed">{activePlace.summary}</p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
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
                <span>Read Full History & Visitor Info</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}