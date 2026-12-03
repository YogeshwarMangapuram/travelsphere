import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DestinationDetail from './pages/DestinationDetail';
import MapExplore from './pages/MapExplore';
import Planner from './pages/Planner';
import Saved from './pages/Saved';
import AiAssistant from './pages/AiAssistant';
import Profile from './pages/Profile';

export default function App() {
  const [savedIds, setSavedIds] = useState(() => {
    const raw = localStorage.getItem('ts_saved');
    return raw ? JSON.parse(raw) : [];
  });

  const [tripIds, setTripIds] = useState(() => {
    const raw = localStorage.getItem('ts_trip');
    return raw ? JSON.parse(raw) : ['warangal-fort', 'thousand-pillar-temple'];
  });

  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('ts_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('ts_trip', JSON.stringify(tripIds));
  }, [tripIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved places' : 'Saved to your shortlist');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const addToTrip = (id) => {
    setTripIds((prev) => {
      if (prev.includes(id)) {
        showToast('Already in your Warangal trip plan');
        return prev;
      }
      showToast('Added to your Warangal trip plan');
      return [...prev, id];
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F6F4EE] text-[#123D35]">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={<Home savedIds={savedIds} onToggleSave={toggleSave} />}
          />
          <Route
            path="/map"
            element={
              <MapExplore
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onAddToTrip={addToTrip}
              />
            }
          />
          <Route
            path="/destination/:id"
            element={
              <DestinationDetail
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onAddToTrip={addToTrip}
              />
            }
          />
          <Route
            path="/planner"
            element={<Planner tripIds={tripIds} setTripIds={setTripIds} />}
          />
          <Route
            path="/saved"
            element={<Saved savedIds={savedIds} onToggleSave={toggleSave} />}
          />
          <Route path="/ai-guide" element={<AiAssistant />} />
          <Route
            path="/profile"
            element={<Profile savedIds={savedIds} tripIds={tripIds} />}
          />
        </Routes>

        {toast && (
          <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 bg-[#123D35] text-[#F6F4EE] text-sm font-medium px-4 py-3 rounded-xl shadow-lg border border-[#DDAA62]/40">
            {toast}
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}