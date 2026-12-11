import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DestinationDetail from './pages/DestinationDetail';
import MapExplore from './pages/MapExplore';
import Planner from './pages/Planner';
import Saved from './pages/Saved';
import AiAssistant from './pages/AiAssistant';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Scanner from './pages/Scanner';
import Guides from './pages/Guides';
import { supabase } from './lib/guideStore';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Unexpected UI error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F4EE] text-[#123D35] flex items-center justify-center p-6">
          <div className="max-w-md bg-white rounded-3xl p-6 border border-[#123D35]/15 shadow-md space-y-4">
            <h1 className="text-xl font-extrabold text-red-700">TravelSphere Recovery</h1>
            <p className="text-xs text-[#123D35]/80 font-mono bg-[#F6F4EE] p-3 rounded-xl">
              {this.state.errorMsg}
            </p>
            <button
              type="button"
              onClick={() => {
                localStorage.clear();
                window.location.href = '/';
              }}
              className="w-full bg-[#123D35] text-[#F6F4EE] text-xs font-bold py-3 rounded-xl"
            >
              Reset Local Cache & Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function safeReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function userStorageKey(base, user) {
  const id = user?.email?.trim().toLowerCase() || 'guest';
  return `${base}_${id}`;
}

export default function App() {
  const [user, setUser] = useState(() => safeReadJSON('ts_user', null));
  const [savedIds, setSavedIds] = useState(() =>
    safeReadJSON(userStorageKey('ts_saved', safeReadJSON('ts_user', null)), [])
  );
  const [tripIds, setTripIds] = useState(() =>
    safeReadJSON(userStorageKey('ts_trip', safeReadJSON('ts_user', null)), [])
  );
  const [toast, setToast] = useState('');

  // Persist user and reload that specific user's saved places & trip stops
  useEffect(() => {
    if (user) localStorage.setItem('ts_user', JSON.stringify(user));
    else localStorage.removeItem('ts_user');

    setSavedIds(safeReadJSON(userStorageKey('ts_saved', user), []));
    setTripIds(safeReadJSON(userStorageKey('ts_trip', user), []));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(userStorageKey('ts_saved', user), JSON.stringify(savedIds));
  }, [savedIds, user]);

  useEffect(() => {
    localStorage.setItem(userStorageKey('ts_trip', user), JSON.stringify(tripIds));
  }, [tripIds, user]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    showToast(`Welcome back, ${userData.name}!`);
  };

  const handleLogout = async () => {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch {}
    }
    setUser(null);
    showToast('Signed out of TravelSphere');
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

  const isGuide = user?.role === 'guide';

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <div className="min-h-screen bg-[#F6F4EE] text-[#123D35]">
          <Navbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route
              path="/"
              element={
                isGuide ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <Home
                    user={user}
                    savedIds={savedIds}
                    onToggleSave={toggleSave}
                    onAddToTrip={addToTrip}
                  />
                )
              }
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route
              path="/map"
              element={
                isGuide ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <MapExplore
                    savedIds={savedIds}
                    onToggleSave={toggleSave}
                    onAddToTrip={addToTrip}
                  />
                )
              }
            />
            <Route
              path="/scanner"
              element={isGuide ? <Navigate to="/profile" replace /> : <Scanner />}
            />
            <Route
              path="/guides"
              element={isGuide ? <Navigate to="/profile" replace /> : <Guides user={user} />}
            />
            <Route
              path="/destination/:id"
              element={
                isGuide ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <DestinationDetail
                    savedIds={savedIds}
                    onToggleSave={toggleSave}
                    onAddToTrip={addToTrip}
                  />
                )
              }
            />
            <Route
              path="/planner"
              element={
                isGuide ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <Planner tripIds={tripIds} setTripIds={setTripIds} />
                )
              }
            />
            <Route
              path="/saved"
              element={
                isGuide ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <Saved
                    savedIds={savedIds}
                    onToggleSave={toggleSave}
                    onAddToTrip={addToTrip}
                  />
                )
              }
            />
            <Route
              path="/ai-guide"
              element={isGuide ? <Navigate to="/profile" replace /> : <AiAssistant />}
            />
            <Route
              path="/profile"
              element={
                <Profile
                  user={user}
                  onUserUpdate={setUser}
                  onLogout={handleLogout}
                  savedIds={savedIds}
                  tripIds={tripIds}
                />
              }
            />
            <Route path="*" element={<Navigate to={isGuide ? '/profile' : '/'} replace />} />
          </Routes>
          <Footer />

          {toast && (
            <div className="fixed bottom-20 xl:bottom-6 right-4 z-50 bg-[#123D35] text-[#F6F4EE] text-sm font-medium px-4 py-3 rounded-xl shadow-lg border border-[#DDAA62]/40">
              {toast}
            </div>
          )}
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
