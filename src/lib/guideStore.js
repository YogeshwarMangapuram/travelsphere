import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

let lastCloudError = !supabase
  ? 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in deployment'
  : null;

export function getCloudSyncStatus() {
  return {
    configured: Boolean(supabase),
    connected: Boolean(supabase) && !lastCloudError,
    error: lastCloudError,
  };
}

export const DEFAULT_GUIDES = [
  {
    id: 'TS-WGL-101',
    name: 'Ramesh Kumar',
    email: 'ramesh.guide@travelsphere.in',
    phone: '+91 98491 10101',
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
    email: 'lakshmi.guide@travelsphere.in',
    phone: '+91 98491 10202',
    role: 'guide',
    specialty: 'Temple Guide',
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
    phone: '+91 98491 10303',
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
    phone: '+91 98491 10404',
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
  {
    id: 'TS-WGL-105',
    name: 'Karthikeya Sharma',
    email: 'karthikeya.guide@travelsphere.in',
    phone: '+91 98491 10505',
    role: 'guide',
    specialty: 'Heritage Guide',
    tags: ['Ramappa Temple (UNESCO)', 'Kota Gullu Ghanpur', 'Sandbox Architecture'],
    languages: ['Telugu', 'English', 'Sanskrit'],
    location: 'Palampet & Ghanpur Circuit',
    rating: '4.9',
    reviews: 112,
    experience: '10+ years',
    price: 900,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    bio: 'UNESCO World Heritage specialist explaining Ramappa floating bricks, Madanika bracket figures, and the sister temples of Kota Gullu in Ghanpur.',
  },
  {
    id: 'TS-WGL-106',
    name: 'Padmaja Devi',
    email: 'padmaja.guide@travelsphere.in',
    phone: '+91 98491 10606',
    role: 'guide',
    specialty: 'Temple Guide',
    tags: ['Bhadrakali Temple', 'Padmakshi Jain Caves', 'Siddheshwara Temple'],
    languages: ['Telugu', 'English', 'Hindi'],
    location: 'Bhadrakali & Hanamkonda Hills',
    rating: '4.9',
    reviews: 89,
    experience: '8+ years',
    price: 750,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    bio: 'Guides spiritual & heritage walks covering Chalukya-era Bhadrakali Temple, Padmakshi hillock Jain bas-reliefs, and sunset lake viewpoints.',
  },
  {
    id: 'TS-WGL-107',
    name: 'Mohammed Irfan',
    email: 'irfan.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Heritage Guide',
    tags: ['Khush Mahal', 'Kazipet Dargah', 'Warangal Fort Citadel'],
    languages: ['Telugu', 'Urdu', 'Hindi', 'English'],
    location: 'Fort Warangal & Kazipet',
    rating: '4.8',
    reviews: 81,
    experience: '8+ years',
    price: 850,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    bio: 'Deccan history expert covering Kakatiya-Tughlaq-Qutb Shahi transitions at Khush Mahal, Ekashila hillock, and Hazrat Syed Shah Afzal Biabani Dargah.',
  },
  {
    id: 'TS-WGL-108',
    name: 'Bhavani Prasad',
    email: 'bhavani.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Food & Culture',
    tags: ['Pembarthi Brass Craft', 'Warangal Durries', 'Village Artisan Tours'],
    languages: ['Telugu', 'English'],
    location: 'Pembarthi & Kothawada',
    rating: '4.9',
    reviews: 68,
    experience: '7+ years',
    price: 650,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    bio: 'Connects travelers directly with master sheet-metal artisans in Pembarthi village and traditional pit-loom weavers of GI-certified Warangal Durries.',
  },
  {
    id: 'TS-WGL-109',
    name: 'Divya Sree',
    email: 'divya.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Nature & Eco',
    tags: ['Bogatha Waterfall', 'Eturnagaram Sanctuary', 'Dharmasagar Birding'],
    languages: ['Telugu', 'English', 'Hindi'],
    location: 'Eturnagaram & Mulugu Forest',
    rating: '4.9',
    reviews: 74,
    experience: '6+ years',
    price: 1100,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Wildlife & waterfall expedition lead organizing safe full-day nature trips to Bogatha Waterfall, Eturnagaram teak forests, and Dharmasagar wetlands.',
  },
  {
    id: 'TS-WGL-110',
    name: 'Venkatesh Goud',
    email: 'venkatesh.guide@travelsphere.in',
    role: 'guide',
    specialty: 'Temple Guide',
    tags: ['Kaleshwaram Triveni Sangamam', 'Medaram Shrine', 'Mettugutta'],
    languages: ['Telugu', 'Hindi'],
    location: 'Kaleshwaram & Medaram Circuit',
    rating: '4.8',
    reviews: 97,
    experience: '12+ years',
    price: 1000,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    bio: 'Senior pilgrimage & tribal heritage coordinator specializing in Kaleshwaram Mukteswara Swamy temple rituals and Sammakka-Saralamma Medaram history.',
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

export async function syncGuidesFromCloud() {
  if (!supabase) return getAllGuides();
  try {
    const { data, error } = await supabase.from('guides').select('*');
    if (error) {
      lastCloudError = error.message;
    } else if (Array.isArray(data) && data.length > 0) {
      lastCloudError = null;
      const mapped = data.map((row) => ({
        id: row.guide_id,
        role: 'guide',
        name: row.name,
        email: row.email,
        specialty: row.specialty || 'Heritage Guide',
        languages: row.languages || ['Telugu', 'English'],
        tags: [row.specialty || 'Heritage Guide', 'Warangal Fort'],
        location: row.location || 'Warangal',
        price: Number(row.price) || 800,
        rating: '5.0',
        reviews: 1,
        experience: 'Verified Local',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        bio: row.bio || 'Verified Warangal local guide.',
      }));
      localStorage.setItem(GUIDES_KEY, JSON.stringify(mapped));
      window.dispatchEvent(new Event('ts-storage-sync'));
    }
  } catch (err) {
    lastCloudError = err?.message || 'Cloud sync failed';
  }
  return getAllGuides();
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
      const { error } = await supabase.from('guides').upsert({
        guide_id: guideProfile.id,
        name: guideProfile.name,
        email: guideProfile.email,
        specialty: guideProfile.specialty,
        languages: guideProfile.languages,
        location: guideProfile.location,
        price: guideProfile.price,
        bio: guideProfile.bio,
      });
      lastCloudError = error ? error.message : null;
    } catch (err) {
      lastCloudError = err?.message || 'Guide sync error';
    }
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
  return guideProfile;
}

export function getAllBookings() {
  return readList(BOOKINGS_KEY, []);
}

function mapCloudBooking(row) {
  return {
    id: row.booking_code,
    guideId: String(row.guide_id || '').trim(),
    guideName: row.guide_name,
    travelerName: row.traveler_name,
    travelerEmail: row.traveler_email,
    date: row.trip_date,
    guests: row.guests || '2',
    notes: row.notes || '',
    totalFee: row.total_fee || 800,
    status: row.status || 'Pending',
    unreadByGuide: row.unread_by_guide ?? true,
    createdAt: row.created_at,
  };
}

export async function syncBookingsFromCloud() {
  if (!supabase) return getAllBookings();
  try {
    const { data, error } = await supabase
      .from('guide_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      lastCloudError = error.message;
      return getAllBookings();
    }

    if (Array.isArray(data)) {
      lastCloudError = null;
      const cloudList = data.map(mapCloudBooking);
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(cloudList));
      window.dispatchEvent(new Event('ts-storage-sync'));
      return cloudList;
    }
  } catch (err) {
    lastCloudError = err?.message || 'Network sync error';
  }
  return getAllBookings();
}

export function subscribeToCloudBookings(onChange) {
  let active = true;

  const refresh = async () => {
    if (!active) return;
    const latest = await syncBookingsFromCloud();
    if (active && onChange) onChange(latest);
  };

  refresh();
  const pollId = setInterval(refresh, 4000);
  const onFocus = () => refresh();
  window.addEventListener('focus', onFocus);

  let channel = null;
  if (supabase) {
    channel = supabase
      .channel(`guide-bookings-live-${Math.random().toString(36).slice(2, 8)}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'guide_bookings' },
        () => refresh()
      )
      .subscribe();
  }

  return () => {
    active = false;
    clearInterval(pollId);
    window.removeEventListener('focus', onFocus);
    if (supabase && channel) {
      supabase.removeChannel(channel);
    }
  };
}

export async function createBooking(booking) {
  const newBooking = {
    id: `BK-${Date.now().toString().slice(-6)}`,
    status: 'Pending',
    unreadByGuide: true,
    createdAt: new Date().toISOString(),
    ...booking,
    guideId: String(booking.guideId || '').trim(),
  };

  const current = readList(BOOKINGS_KEY, []);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([newBooking, ...current]));

  if (supabase) {
    try {
      const { error } = await supabase.from('guide_bookings').insert({
        booking_code: newBooking.id,
        guide_id: newBooking.guideId,
        guide_name: newBooking.guideName,
        traveler_name: newBooking.travelerName,
        traveler_email: newBooking.travelerEmail,
        trip_date: newBooking.date,
        guests: String(newBooking.guests),
        notes: newBooking.travelerPhone ? `${newBooking.notes || ''} [Phone: ${newBooking.travelerPhone}]`.trim() : newBooking.notes,
        total_fee: Number(newBooking.totalFee) || 800,
        status: 'Pending',
        unread_by_guide: true,
      });
      if (error) {
        lastCloudError = error.message;
        console.error('Supabase booking insert failed:', error.message);
      } else {
        lastCloudError = null;
        await syncBookingsFromCloud();
      }
    } catch (err) {
      lastCloudError = err?.message || 'Booking insert exception';
    }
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
      const { error } = await supabase
        .from('guide_bookings')
        .update({ status, unread_by_guide: false })
        .eq('booking_code', bookingId);
      if (error) lastCloudError = error.message;
      else {
        lastCloudError = null;
        await syncBookingsFromCloud();
      }
    } catch (err) {
      lastCloudError = err?.message || 'Status update error';
    }
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
  return updated;
}

export async function markGuideBookingsRead(guideId) {
  const cleanId = String(guideId || '').trim();
  const current = readList(BOOKINGS_KEY, []);
  const updated = current.map((b) =>
    String(b.guideId || '').trim() === cleanId ? { ...b, unreadByGuide: false } : b
  );
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase
        .from('guide_bookings')
        .update({ unread_by_guide: false })
        .eq('guide_id', cleanId);
    } catch {}
  }
  window.dispatchEvent(new Event('ts-storage-sync'));
}

export async function saveAccountToCloud(account) {
  if (!supabase || !account?.email) return account;
  try {
    await supabase.from('accounts').upsert({
      email: account.email.trim().toLowerCase(),
      user_id: account.id,
      name: account.name,
      role: account.role || 'traveler',
      guide_id: account.role === 'guide' ? account.id : null,
      provider: account.provider || 'email',
      password: account.password || null,
      city: account.city || account.location || 'Warangal, Telangana',
      last_login_at: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Account cloud sync error:', err);
  }
  return account;
}

export async function fetchAccountByEmail(email) {
  if (!supabase || !email) return null;
  try {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();
    if (error || !data) return null;
    return {
      id: data.guide_id || data.user_id,
      name: data.name,
      email: data.email,
      role: data.role,
      provider: data.provider,
      password: data.password,
      city: data.city,
    };
  } catch {
    return null;
  }
}

export async function signInWithGoogleOAuth(intendedRole = 'traveler') {
  if (!supabase) {
    throw new Error('Supabase is not configured in this environment.');
  }
  localStorage.setItem('ts_pending_oauth_role', intendedRole);
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/login`,
    },
  });
  if (error) throw error;
}
