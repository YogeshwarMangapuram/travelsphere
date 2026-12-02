import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Trash2, ArrowUp, ArrowDown, Plus, Navigation, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

export default function Planner({ tripIds, setTripIds }) {
  const [tripTitle, setTripTitle] = useState('Warangal Heritage Day Trip');
  const [selectedToAdd, setSelectedToAdd] = useState('');

  const plannedPlaces = tripIds
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean);

  const availablePlaces = DESTINATIONS.filter((d) => !tripIds.includes(d.id));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!selectedToAdd || tripIds.includes(selectedToAdd)) return;
    setTripIds([...tripIds, selectedToAdd]);
    setSelectedToAdd('');
  };

  const moveItem = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= tripIds.length) return;
    const updated = [...tripIds];
    const [moved] = updated.splice(index, 1);
    updated.splice(newIndex, 0, moved);
    setTripIds(updated);
  };

  const removeItem = (id) => {
    setTripIds(tripIds.filter((item) => item !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* Trip Header Card */}
      <section className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/10 text-[#DDAA62] px-3.5 py-1 rounded-full">
          <Calendar className="w-3.5 h-3.5" /> Itinerary Builder
        </div>
        <input
          type="text"
          value={tripTitle}
          onChange={(e) => setTripTitle(e.target.value)}
          aria-label="Trip Name"
          className="w-full bg-transparent text-2xl sm:text-3xl font-extrabold text-white border-b border-white/20 pb-2 focus:outline-none focus:border-[#DDAA62]"
        />
        <p className="text-xs sm:text-sm text-white/75">
          {plannedPlaces.length} {plannedPlaces.length === 1 ? 'stop' : 'stops'} planned · Reorder stops to match your route across Warangal & Hanamkonda.
        </p>
      </section>

      {/* Add Stop Form */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-4 rounded-2xl border border-[#123D35]/10 shadow-xs flex flex-col sm:flex-row gap-3"
      >
        <select
          value={selectedToAdd}
          onChange={(e) => setSelectedToAdd(e.target.value)}
          className="flex-1 bg-[#F6F4EE] text-[#123D35] text-sm font-medium px-4 py-3 rounded-xl border border-[#123D35]/10 focus:outline-none focus:ring-2 focus:ring-[#DDAA62]"
        >
          <option value="">
            {availablePlaces.length > 0
              ? 'Select a Warangal attraction to add...'
              : 'All attractions already added!'}
          </option>
          {availablePlaces.map((place) => (
            <option key={place.id} value={place.id}>
              {place.name} ({place.category})
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={!selectedToAdd}
          className="bg-[#123D35] disabled:opacity-40 text-[#F6F4EE] text-sm font-semibold px-5 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#0B2621] transition"
        >
          <Plus className="w-4 h-4 text-[#DDAA62]" /> Add Stop
        </button>
      </form>

      {/* Ordered Itinerary List or Empty State */}
      {plannedPlaces.length > 0 ? (
        <div className="space-y-3.5">
          {plannedPlaces.map((place, index) => {
            const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
            return (
              <div
                key={place.id}
                className="bg-white rounded-2xl p-4 border border-[#123D35]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#DDAA62] text-[#123D35] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <Link
                      to={`/destination/${place.id}`}
                      className="font-bold text-base text-[#123D35] hover:underline"
                    >
                      {place.name}
                    </Link>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#123D35]/65 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#DDAA62]" /> {place.locality}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#DDAA62]" /> {place.estimatedDuration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Reorder, Map & Remove Actions */}
                <div className="flex items-center gap-1.5 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => moveItem(index, -1)}
                    disabled={index === 0}
                    aria-label="Move up"
                    className="p-2 rounded-xl border border-[#123D35]/15 text-[#123D35] disabled:opacity-30 hover:bg-[#F6F4EE]"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, 1)}
                    disabled={index === plannedPlaces.length - 1}
                    aria-label="Move down"
                    className="p-2 rounded-xl border border-[#123D35]/15 text-[#123D35] disabled:opacity-30 hover:bg-[#F6F4EE]"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Directions"
                    className="p-2 rounded-xl bg-[#F6F4EE] text-[#123D35] hover:bg-[#DDAA62]/25"
                  >
                    <Navigation className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => removeItem(place.id)}
                    aria-label="Remove stop"
                    className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#123D35]/10 p-12 text-center space-y-3">
          <Compass className="w-10 h-10 text-[#DDAA62] mx-auto" />
          <h2 className="text-lg font-bold text-[#123D35]">Your itinerary is empty</h2>
          <p className="text-sm text-[#123D35]/65">
            Select a destination above or explore Warangal attractions to add your first stop.
          </p>
          <Link
            to="/"
            className="inline-block bg-[#123D35] text-[#F6F4EE] text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            Explore Places
          </Link>
        </div>
      )}
    </div>
  );
}