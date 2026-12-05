import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export const DEFAULT_GUIDES = [
  {
    id: 'TS-WGL-101',
    name: 'Ramesh Kumar',
    email: 'ramesh.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Heritage Guide',
    tags: ['Warangal Fort', 'Ramappa Temple', 'Kakatiya History'],
    languages: ['Telugu', 'English', 'Hindi'],
    location: 'Hanamkonda & Fort Warangal',
    rating: '4.9',
    reviews: 128,
    experience: '9+ years',
    price: 800,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'ASI-licensed Kakatiya heritage storyteller specializing in Warangal Fort inscriptions, Queen Rudrama Devi history, and Ramappa floating-brick engineering.',
  },
  {
    id: 'TS-WGL-102',
    name: 'Lakshmi Narayana',
    specialty: 'Temple Guide',
    email: 'lakshmi.guide@travelsphere.in',
    role: 'guide',
    tags: ['Thousand Pillar Temple', 'Bhadrakali Temple', 'Inavolu'],
    languages: ['Telugu', 'English'],
    location: 'Hanamkonda',
    rating: '4.9',
    reviews: 94,
    experience: '11+ years',
    price: 700,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Expert in Trikutalayam temple iconography, Chalukya-Kakatiya sculpture symbolism, and early-morning darshan logistics.',
  },
  {
    id: 'TS-WGL-103',
    name: 'Srinivas Rao',
    email: 'srinivas.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Food & Culture',
    tags: ['Sarvapindi Trail', 'Warangal Durries', 'Pembarthi Brass'],
    languages: ['Telugu', 'Hindi', 'English'],
    location: 'Station Road & Kazipet',
    rating: '4.8',
    reviews: 76,
    experience: '7+ years',
    price: 600,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Curates authentic Telangana culinary walks across Hanamkonda Chowrasta and direct artisan visits to GI-tagged Warangal Durries weavers.',
  },
  {
    id: 'TS-WGL-104',
    name: 'Anitha Reddy',
    email: 'anitha.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Nature & Eco',
    tags: ['Laknavaram Lake', 'Pakhal Sanctuary', 'Pandavula Gutta'],
    languages: ['Telugu', 'English'],
    location: 'Mulugu & Narsampet Circuit',
    rating: '4.8',
    reviews: 63,
    experience: '6+ years',
    price: 950,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    bio: 'Eco-tourism & rock-art guide leading guided treks at Pandavula Gutta caves, Pakhal birding trails, and Bogatha Waterfall excursions.',
  },
];

const GUIDES_KEY = 'ts_registered_guides';
const BOOKINGS_KEY = 'ts_guide_bookings';

function readList(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function generateGuideId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TS-WGL-${num}`;
}

export function getAllGuides() {
  const custom = readList(GUIDES_KEY, []);
  const map = new Map();
  [...DEFAULT_GUIDES, ...custom].forEach((g) => map.set(g.id, g));
  return Array.from(map.values());
}

export async function registerOrUpdateGuide(guideProfile) {
  const custom = readList(GUIDES_KEY, []);
  const idx = custom.findIndex(
    (g) => g.id === guideProfile.id || g.email === guideProfile.email
  );
  if (idx >= 0) custom[idx] = { ...custom[idx], ...guideProfile };
  else custom.unshift(guideProfile);
  localStorage.setItem(GUIDES_KEY, JSON.stringify(custom));

  if (supabase) {
    try {
      await supabase.from('guides').upsert({
        guide_id: guideProfile.id,
        name: guideProfile.name,
        email: guideProfile.email,
        specialty: guideProfile.specialty,
        languages: guideProfile.languages,
        location: guideProfile.location,
        price: guideProfile.price,
        bio: guideProfile.bio,
      });
    } catch {}
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
  return guideProfile;
}

export function getAllBookings() {
  return readList(BOOKINGS_KEY, []);
}

export async function createBooking(booking) {
  const newBooking = {
    id: `BK-${Date.now().toString().slice(-6)}`,
    status: 'Pending',
    unreadByGuide: true,
    createdAt: new Date().toISOString(),
    ...booking,
  };
  const current = readList(BOOKINGS_KEY, []);
  const updated = [newBooking, ...current];
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('guide_bookings').insert({
        booking_code: newBooking.id,
        guide_id: newBooking.guideId,
        guide_name: newBooking.guideName,
        traveler_name: newBooking.travelerName,
        traveler_email: newBooking.travelerEmail,
        trip_date: newBooking.date,
        guests: newBooking.guests,
        notes: newBooking.notes,
        status: 'Pending',
      });
    } catch {}
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
  return newBooking;
}

export async function updateBookingStatus(bookingId, status) {
  const current = readList(BOOKINGS_KEY, []);
  const updated = current.map((b) =>
    b.id === bookingId ? { ...b, status, unreadByGuide: false } : b
  );
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase
        .from('guide_bookings')
        .update({ status })
        .eq('booking_code', bookingId);
    } catch {}
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
  return updated;
}

export function markGuideBookingsRead(guideId) {
  const current = readList(BOOKINGS_KEY, []);
  const updated = current.map((b) =>
    b.guideId === guideId ? { ...b, unreadByGuide: false } : b
  );
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event('ts-storage-sync'));
}
