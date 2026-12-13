import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Send,
  MapPin,
  Clock,
  ArrowRight,
  ShieldAlert,
  Volume2,
  RotateCcw,
  Compass,
  Calendar,
  Users,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const SUGGESTIONS = [
  {
    en: 'Best 1-day Warangal itinerary?',
    te: '1-రోజు వరంగల్ టూర్ ప్లాన్ చెప్పండి?',
  },
  {
    en: '2-day Warangal, Ramappa & Laknavaram plan?',
    te: '2-రోజుల వరంగల్, రామప్ప & లక్నవరం ప్లాన్?',
  },
  {
    en: 'Compare Ramappa Temple vs Thousand Pillar Temple',
    te: 'రామప్ప ఆలయం vs వేయి స్తంభాల గుడి పోలిక?',
  },
  {
    en: 'Which places in Warangal have free entry?',
    te: 'వరంగల్‌లో ఉచిత ప్రవేశం ఉన్న ప్రదేశాలు ఏవి?',
  },
  {
    en: 'How does TravelSphere Planner & Guide Booking work?',
    te: 'TravelSphere ప్లానర్ & గైడ్ బుకింగ్ ఎలా పనిచేస్తుంది?',
  },
  {
    en: 'Cab, Auto & Tempo fare rules for group travel?',
    te: 'గ్రూప్ ప్రయాణానికి ఆటో, క్యాబ్ & టెంపో ఛార్జీలు?',
  },
  {
    en: 'Famous Telangana food & GI crafts in Warangal?',
    te: 'వరంగల్ ప్రసిద్ధ వంటకాలు & హస్తకళలు ఏవి?',
  },
  {
    en: 'How to use Digital Tourist Pass & WhatsApp SOS?',
    te: 'డిజిటల్ టూరిస్ట్ పాస్ & SOS ఎలా ఉపయోగించాలి?',
  },
];

// Domain classifier: ensures AI strictly answers Travel & TravelSphere site queries
const TRAVEL_OR_SITE_KEYWORDS = [
  'warangal', 'hanamkonda', 'kazipet', 'mulugu', 'telangana', 'hyderabad', 'kakatiya',
  'ramappa', 'laknavaram', 'bhadrakali', 'thousand pillar', 'fort', 'thoranam', 'bogatha',
  'pakhal', 'bheemuni', 'padmakshi', 'siddheshwara', 'waddepally', 'musical garden', 'zoo',
  'ghanpur', 'kota gullu', 'medaram', 'sammakka', 'temple', 'lake', 'waterfall', 'sanctuary',
  'wildlife', 'monument', 'heritage', 'museum', 'park', 'hill', 'dam', 'palampet', 'pembarthi',
  'travel', 'trip', 'tour', 'itinerary', 'plan', 'visit', 'sightseeing', 'route', 'circuit',
  'timing', 'timings', 'open', 'close', 'hour', 'hours', 'entry', 'fee', 'ticket', 'cost',
  'budget', 'fare', 'price', 'distance', 'km', 'map', 'gps', 'location', 'reach', 'train',
  'bus', 'auto', 'cab', 'bike', 'tempo', 'ride', 'transport', 'hotel', 'stay', 'food',
  'eat', 'sarvapindi', 'sakinalu', 'biryani', 'craft', 'durries', 'sunset', 'best time',
  'weather', 'season', 'family', 'kids', 'solo', 'group', 'history', 'architecture',
  'travelsphere', 'guide', 'guides', 'book', 'booking', 'scanner', 'scan', 'pass', 'sos',
  'emergency', 'police', 'ambulance', 'helpline', 'login', 'sign in', 'account', 'profile',
  'saved', 'planner', 'site', 'app', 'website', 'feature', 'hello', 'hi', 'namaskaram', 'help',
  'వరంగల్', 'హన్మకొండ', 'రామప్ప', 'లక్నవరం', 'కోట', 'ఆలయం', 'గుడి', 'చెరువు', 'జలపాతం',
  'ప్రయాణం', 'టూర్', 'ప్లాన్', 'సమయాలు', 'టికెట్', 'రుసుము', 'వంటకాలు', 'గైడ్', 'బస్సు', 'రైలు',
];

function isTravelOrSiteQuery(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return false;
  if (TRAVEL_OR_SITE_KEYWORDS.some((kw) => q.includes(kw))) return true;
  // Also allow if query mentions any destination name or locality from catalog
  return DESTINATIONS.some(
    (d) =>
      q.includes(d.id.replace(/-/g, ' ')) ||
      q.includes(d.name.toLowerCase().split('(')[0].trim()) ||
      (d.locality && q.includes(d.locality.toLowerCase()))
  );
}

function findMentionedDestinations(q) {
  return DESTINATIONS.filter((place) => {
    const cleanName = place.name.toLowerCase();
    const shortName = cleanName.split('(')[0].split('&')[0].trim();
    const idPhrase = place.id.replace(/-/g, ' ');
    return (
      q.includes(shortName) ||
      q.includes(idPhrase) ||
      (place.teluguName && q.includes(place.teluguName.toLowerCase()))
    );
  });
}

function buildLocalIntelligentReply(rawQuery, lang) {
  const q = rawQuery.trim().toLowerCase();

  // 0. Strict Domain Guardrail
  if (!isTravelOrSiteQuery(q)) {
    return {
      isRefusal: true,
      text:
        lang === 'te'
          ? 'క్షమించండి, నేను కేవలం వరంగల్, హన్మకొండ, ములుగు పర్యాటక ప్రదేశాలు మరియు TravelSphere వెబ్‌సైట్ ఫీచర్లకు సంబంధించిన ప్రశ్నలకు మాత్రమే సమాధానం ఇవ్వగలను. దయచేసి ప్రయాణ ప్రణాళిక, ఆలయ సమయాలు, ఛార్జీలు లేదా గైడ్ బుకింగ్ గురించి అడగండి!'
          : 'I am exclusively trained as the TravelSphere Travel & Platform Concierge. I can only answer questions about Warangal, Hanamkonda & Mulugu tourism, itineraries, transport fares, local food, or how to use TravelSphere features (Route Planner, Guide Booking, Monument Scanner, Safety Pass). Ask me anything about your trip!',
      matchedPlace: null,
      actionLink: { to: '/planner', label: 'Open Smart Route Planner' },
    };
  }

  // Greeting
  if (/^(hi|hello|hey|namaskaram|namaste)\b/.test(q)) {
    return {
      text:
        lang === 'te'
          ? 'నమస్కారం! TravelSphere AI గైడ్‌కు స్వాగతం. వరంగల్ కోట, రామప్ప ఆలయం, లక్నవరం, టూర్ ప్లానర్, ఆటో/క్యాబ్ ఛార్జీలు లేదా లోకల్ గైడ్ బుకింగ్ గురించి ఏదైనా అడగండి.'
          : 'Namaskaram! Welcome to TravelSphere AI. Ask me about any of our 30 Warangal & Mulugu destinations, ticket prices, multi-day itineraries, group vehicle fares, or booking a verified local guide.',
      matchedPlace: null,
      actionLink: { to: '/', label: 'Explore All 30 Destinations' },
    };
  }

  // 1. TravelSphere Site & Feature Questions
  if (
    q.includes('travelsphere') ||
    q.includes('how does') ||
    q.includes('website') ||
    q.includes('site') ||
    q.includes('feature') ||
    (q.includes('planner') && !q.includes('1-day') && !q.includes('2-day'))
  ) {
    return {
      text:
        lang === 'te'
          ? 'TravelSphere ప్రధాన ఫీచర్లు:\n• Explore & Map: వరంగల్ & ములుగులోని 30 ప్రదేశాల పూర్తి వివరాలు & మ్యాప్.\n• Smart Route & Budget Builder (/planner): మీ స్టార్టింగ్ పాయింట్ నుండి కి.మీ దూరం, రోజుల సంఖ్య మరియు గ్రూప్ సైజు ఆధారంగా Bike/Auto/Cab/Tempo ఛార్జీలను లెక్కిస్తుంది.\n• Verified Local Guides (/guides): సర్టిఫైడ్ లోకల్ గైడ్‌లను బుక్ చేసుకోవచ్చు.\n• AI Monument Scanner (/scanner): కట్టడాలను స్కాన్ చేసి చరిత్ర తెలుసుకోవచ్చు.\n• Digital Tourist Pass & SOS (/profile): ఆఫ్‌లైన్ QR పాస్ & WhatsApp Live GPS SOS.'
          : 'How TravelSphere Helps You Plan & Travel:\n• Explore & Interactive Map: Verified timings, entry fees, Telugu names, and history for 30 Greater Warangal & Mulugu destinations.\n• Smart Route & Budget Builder (/planner): Auto-schedules multi-day circuits from your starting station/GPS and calculates realistic group fares.\n• Verified Local Guides (/guides): Book certified Warangal heritage & nature guides with live status tracking.\n• AI Monument Scanner (/scanner): Identify Kakatiya sculptures and inscriptions on-site.\n• Offline Digital Tourist Pass & SOS (/profile): Emergency QR pass with 1-tap WhatsApp Live GPS SOS & 100/108 helplines.',
      matchedPlace: null,
      actionLink: { to: '/planner', label: 'Try Smart Route Builder' },
    };
  }

  if (q.includes('sos') || q.includes('pass') || q.includes('safety') || q.includes('emergency')) {
    return {
      text:
        lang === 'te'
          ? 'డిజిటల్ టూరిస్ట్ పాస్ & SOS (/profile):\n• మీ Profile పేజీలో ఆఫ్‌లైన్ QR టూరిస్ట్ పాస్, బ్లడ్ గ్రూప్ మరియు ఎమర్జెన్సీ కాంటాక్ట్ సేవ్ అవుతాయి.\n• "Share Live GPS SOS on WhatsApp" నొక్కితే మీ లైవ్ లొకేషన్ లింక్ వెంటనే కుటుంబ సభ్యులకు పంపబడుతుంది.\n• 1-ట్యాప్ హెల్ప్‌లైన్లు: వరంగల్ పోలీస్ (100), అంబులెన్స్ (108), తెలంగాణ టూరిజం (1800-425-46464).'
          : 'Digital Tourist Pass & Emergency SOS (/profile):\n• Generates an offline-ready Verified TravelSphere QR Pass storing your Pass ID, blood group, and family emergency contact.\n• "Share Live GPS SOS on WhatsApp" fetches your live GPS coordinates and opens an instant emergency alert message.\n• One-Tap Helplines: Warangal Police (100), Ambulance (108), and Telangana Tourism Helpline (1800-425-46464).',
      matchedPlace: null,
      actionLink: { to: '/profile', label: 'Open Digital Safety Pass' },
    };
  }

  if (q.includes('guide') && (q.includes('book') || q.includes('hire') || q.includes('register') || q.includes('గైడ్'))) {
    return {
      text:
        lang === 'te'
          ? 'లోకల్ గైడ్ బుకింగ్ (/guides):\n• భాష (తెలుగు, ఇంగ్లీష్, హిందీ) మరియు స్పెషాలిటీ ఆధారంగా గైడ్‌లను ఎంచుకుని తేదీ & అతిథుల సంఖ్యతో బుక్ చేయవచ్చు.\n• లోకల్ గైడ్‌లు Login పేజీలో "Local Guide" ట్యాబ్ ద్వారా తమ Guide ID తో లాగిన్ అయి బుకింగ్‌లను Accept/Decline చేయవచ్చు.'
          : 'Booking or Joining as a Local Guide (/guides):\n• Travelers can filter verified Warangal guides by specialty and language, select a date and group size, and send real-time booking requests.\n• Local Guides can register or sign in under the "Local Guide" tab on the Login page to manage incoming bookings and set their daily rate.',
      matchedPlace: null,
      actionLink: { to: '/guides', label: 'Browse Verified Guides' },
    };
  }

  // 2. Vehicle Capacity & Fare Rules
  if (
    q.includes('cab') ||
    q.includes('auto') ||
    q.includes('tempo') ||
    q.includes('bike') ||
    q.includes('vehicle') ||
    q.includes('fare') ||
    q.includes('ఛార్జీలు')
  ) {
    return {
      text:
        lang === 'te'
          ? 'TravelSphere వాహన సామర్థ్యం & ఛార్జీల నియమాలు:\n• Bike (₹6/కి.మీ): కేవలం 1 వ్యక్తి (Solo) ప్రయాణానికి మాత్రమే (2+ వ్యక్తులకు ఆటోమేటిక్‌గా డిసేబుల్ అవుతుంది).\n• Auto (₹13/కి.మీ): 1 నుండి 3 వ్యక్తుల వరకు.\n• Cab / Sedan (₹20/కి.మీ): 4 నుండి 6 వ్యక్తుల వరకు.\n• Tempo / SUV (₹30/కి.మీ): 7 నుండి 12 మంది గ్రూప్ ప్రయాణానికి.\n• మీ స్టార్టింగ్ స్టేషన్ (కాజీపేట, వరంగల్, హన్మకొండ లేదా Live GPS) నుండి రౌండ్-ట్రిప్ దూరం లెక్కించబడుతుంది.'
          : 'TravelSphere Group Vehicle & Fare Logic (/planner):\n• Bike (₹6/km): Strictly solo riders (1 person) — automatically disabled for groups of 2+.\n• Auto-Rickshaw (₹13/km): Up to 3 travelers — disabled for groups of 4+.\n• Cab / Sedan (₹20/km): Up to 6 travelers — disabled for groups of 7+.\n• Tempo / SUV (₹30/km): 7 to 12 travelers for large family or student groups.\n• Distances calculate round-trip from your exact starting hub (Kazipet Jn, Warangal Rly, Hanamkonda, NITW, Mulugu, or Live GPS).',
      matchedPlace: null,
      actionLink: { to: '/planner', label: 'Calculate Your Trip Fare' },
    };
  }

  // 3. Side-by-Side Comparison of Two Places
  const mentioned = findMentionedDestinations(q);
  if ((q.includes('compare') || q.includes('vs') || q.includes('difference') || q.includes('పోలిక')) && mentioned.length >= 2) {
    const [a, b] = mentioned;
    return {
      text:
        lang === 'te'
          ? `${a.name} vs ${b.name}:\n• ప్రదేశం: ${a.locality} vs ${b.locality}\n• సమయాలు: ${a.timings} vs ${b.timings}\n• ప్రవేశ రుసుము: ${a.entryFee} vs ${b.entryFee}\n• పట్టే సమయం: ${a.estimatedDuration} vs ${b.estimatedDuration}\n• ప్రత్యేకత: ${a.summary}`
          : `Comparison: ${a.name} vs ${b.name}\n• Location: ${a.locality} vs ${b.locality}\n• Timings: ${a.timings} vs ${b.timings}\n• Entry Fee: ${a.entryFee} vs ${b.entryFee}\n• Duration Needed: ${a.estimatedDuration} vs ${b.estimatedDuration}\n• Best Time: ${a.bestTime} vs ${b.bestTime}\n• Highlights:\n  - ${a.name}: ${a.summary}\n  - ${b.name}: ${b.summary}`,
      matchedPlace: a,
    };
  }

  // 4. Filter Queries (Free entry, top rated, category)
  if (q.includes('free entry') || q.includes('free places') || q.includes('no ticket') || q.includes('ఉచిత')) {
    const freeSpots = DESTINATIONS.filter((d) => /free/i.test(d.entryFee || '')).slice(0, 8);
    const listText = freeSpots.map((d) => `• ${d.name} (${d.locality}) — ${d.timings}`).join('\n');
    return {
      text:
        lang === 'te'
          ? `ఉచిత ప్రవేశం ఉన్న ప్రధాన ప్రదేశాలు:\n${listText}`
          : `Top Free-Entry Destinations in Warangal & Mulugu:\n${listText}`,
      matchedPlace: null,
      actionLink: { to: '/', label: 'Browse All Destinations' },
    };
  }

  // 5. Attribute-Specific Single Destination Lookup
  if (mentioned.length >= 1) {
    const place = mentioned[0];
    if (q.includes('fee') || q.includes('ticket') || q.includes('price') || q.includes('cost') || q.includes('రుసుము')) {
      return {
        text: `${place.name} (${place.locality}):\n• Entry Fee: ${place.entryFee}\n• Timings: ${place.timings}\n• Suggested Duration: ${place.estimatedDuration}`,
        matchedPlace: place,
      };
    }
    if (q.includes('timing') || q.includes('open') || q.includes('close') || q.includes('when') || q.includes('సమయాలు')) {
      return {
        text: `${place.name} (${place.locality}):\n• Opening Hours: ${place.timings}\n• Best Time to Visit: ${place.bestTime}\n• Distance Info: ${place.distanceFromStation}`,
        matchedPlace: place,
      };
    }
    if (q.includes('food') || q.includes('eat') || q.includes('snack')) {
      return {
        text: `${place.name} Food & Tips:\n• Local Food Nearby: ${place.localFood || 'Try Sarvapindi and Telangana meals in Hanamkonda.'}\n• Visitor Tips: ${(place.tips || []).join(' ')}`,
        matchedPlace: place,
      };
    }

    const enText =
      `${place.name} (${place.locality}):\n` +
      `• Category & Era: ${place.category} · ${place.era}\n` +
      `• Timings: ${place.timings}\n` +
      `• Entry Fee: ${place.entryFee}\n` +
      `• Best Time: ${place.bestTime} (${place.estimatedDuration})\n` +
      `• Overview: ${place.summary}` +
      (place.localFood ? `\n• Local Food Tip: ${place.localFood}` : '');

    const teText =
      `${place.teluguName || place.name} (${place.locality}):\n` +
      `• సమయాలు: ${place.timings}\n` +
      `• ప్రవేశ రుసుము: ${place.entryFee}\n` +
      `• ఉత్తమ సమయం: ${place.bestTime}\n` +
      `• వివరాలు: ${place.summary}`;

    return {
      text: lang === 'te' ? teText : enText,
      matchedPlace: place,
    };
  }

  // 6. Curated Itinerary & Regional Guides
  if (q.includes('2-day') || q.includes('2 day') || q.includes('two day') || q.includes('2-రోజుల')) {
    return {
      text:
        lang === 'te'
          ? '2-రోజుల వరంగల్, రామప్ప & లక్నవరం ప్లాన్:\n• మొదటి రోజు (నగర దర్శనం): వేయి స్తంభాల గుడి (6:30 AM) → భద్రకాళి ఆలయం → పద్మాక్షి గుట్ట → వరంగల్ కోట & కళా తోరణం → మ్యూజికల్ గార్డెన్.\n• రెండవ రోజు (ములుగు అటవీ యాత్ర): యునెస్కో రామప్ప ఆలయం (70 కి.మీ) → రామప్ప చెరువు → లక్నవరం చెరువు & 160మీ వేలాడే వంతెన → బొగత జలపాతం.'
          : '2-Day Heritage & Mulugu Forest Circuit:\n• Day 1 (Warangal & Hanamkonda): Thousand Pillar Temple (6:30 AM) → Bhadrakali Temple & Bund → Padmakshi Temple → Warangal Fort & Kala Thoranam → Sound & Light Show.\n• Day 2 (Mulugu Loop — ~70 km): UNESCO Ramappa Temple (6:30 AM) → Ramappa Lake → Laknavaram Lake & 160m Suspension Bridge → Bogatha Waterfall (seasonal).',
      matchedPlace: null,
      actionLink: { to: '/planner', label: 'Load in Route Builder' },
    };
  }

  if (q.includes('itinerary') || q.includes('1-day') || q.includes('1 day') || q.includes('plan') || q.includes('ప్లాన్')) {
    return {
      text:
        lang === 'te'
          ? '1-రోజు వరంగల్ ప్రయాణ ప్రణాళిక:\n• 06:30 AM – వేయి స్తంభాల గుడి (హన్మకొండ)\n• 08:30 AM – భద్రకాళి ఆలయం & చెరువు కట్ట\n• 10:30 AM – పద్మాక్షి గుట్ట\n• 01:00 PM – హన్మకొండ చౌరస్తాలో సర్వపిండి & తెలంగాణ భోజనం\n• 03:30 PM – వరంగల్ కోట, కాకతీయ కళా తోరణం & ఖుష్ మహల్\n• 06:30 PM – సౌండ్ & లైట్ షో లేదా మ్యూజికల్ గార్డెన్'
          : 'Classic 1-Day Greater Warangal Circuit:\n• 06:30 AM – Thousand Pillar Temple (Hanamkonda): Morning darshan & black basalt Nandi.\n• 08:30 AM – Bhadrakali Temple & Lake Bund: Scenic lakeside walk.\n• 10:30 AM – Padmakshi Temple & Siddheshwara Temple.\n• 01:00 PM – Lunch at Hanamkonda Chowrasta (hot Sarvapindi & Telangana meals).\n• 03:30 PM – Warangal Fort, Kakatiya Kala Thoranam & Khush Mahal.\n• 06:30 PM – Warangal Fort Sound & Light Show or Kakatiya Musical Garden.',
      matchedPlace: null,
      actionLink: { to: '/planner', label: 'Customize This 1-Day Plan' },
    };
  }

  if (q.includes('food') || q.includes('sarvapindi') || q.includes('craft') || q.includes('durries') || q.includes('వంటకాలు')) {
    return {
      text:
        lang === 'te'
          ? 'వరంగల్ ప్రసిద్ధ వంటకాలు & హస్తకళలు:\n• వంటకాలు: హన్మకొండ చౌరస్తాలో వేడివేడి సర్వపిండి, సకినాలు, జొన్న రొట్టె & తెలంగాణ కోడి కూర.\n• హస్తకళలు: GI ట్యాగ్ పొందిన వరంగల్ తివాచీలు (Durries - కొత్తవాడ) మరియు పెంబర్తి ఇత్తడి కళాఖండాలు.'
          : 'Must-Try Warangal Food & GI-Tagged Crafts:\n• Food: Crispy Sarvapindi (rice-flour & chana dal pancake) at Hanamkonda Chowrasta, Sakinalu, Jonna Rotte, and spicy Telangana Kodi Kura.\n• GI-Tagged Crafts: Handwoven Warangal Durries (Kothawada) and Pembarthi Brassware (sheet-metal temple art near Jangaon).',
      matchedPlace: null,
      actionLink: { to: '/', label: 'Filter Food & Culture Spots' },
    };
  }

  if (q.includes('waterfall') || q.includes('lake') || q.includes('wildlife') || q.includes('nature')) {
    const natureSpots = DESTINATIONS.filter((d) =>
      ['Nature', 'Wildlife'].includes(d.category)
    ).slice(0, 6);
    return {
      text:
        `Top Lakes, Waterfalls & Wildlife Around Warangal:\n` +
        natureSpots.map((d) => `• ${d.name} (${d.locality}) — ${d.bestTime}`).join('\n'),
      matchedPlace: natureSpots[0] || null,
    };
  }

  if (q.includes('hyderabad') || q.includes('reach') || q.includes('train') || q.includes('bus')) {
    return {
      text:
        lang === 'te'
          ? 'హైదరాబాద్ నుండి వరంగల్ ప్రయాణ మార్గాలు (145 కి.మీ):\n• రైలు ద్వారా: సికింద్రాబాద్ నుండి కాజీపేట (KZJ) లేదా వరంగల్ (WL) స్టేషన్లకు 2.5 – 3 గంటలు.\n• రోడ్డు / బస్సు ద్వారా: NH-163 ద్వారా సుమారు 3 గంటలు (ఉప్పల్ & MGBS నుండి నిరంతరం TSRTC బస్సులు ఉన్నాయి).'
          : 'How to Reach Warangal from Hyderabad (145 km):\n• By Train (Fastest): 2.5–3 hrs from Secunderabad to Kazipet Jn (KZJ) or Warangal (WL).\n• By Road / Bus: ~3 hrs via NH-163 (Bhongir – Jangaon – Kazipet). Frequent TSRTC Super Luxury & Rajdhani buses run from Uppal & MGBS.',
      matchedPlace: null,
    };
  }

  // Fallback within travel domain
  return {
    text:
      lang === 'te'
        ? 'నేను వరంగల్ & ములుగులోని 30 పర్యాటక ప్రదేశాల సమయాలు, టికెట్ ధరలు, 1-రోజు / 2-రోజుల టూర్ ప్లాన్లు, గ్రూప్ వాహన ఛార్జీలు మరియు TravelSphere ఫీచర్ల గురించి సమాధానం ఇవ్వగలను. ఏదైనా ఆలయం, కోట లేదా ప్రదేశం పేరు అడగండి!'
        : 'I have verified timings, entry fees, history, and route data for all 30 Greater Warangal & Mulugu destinations, plus TravelSphere planner & guide tools. Ask about any specific monument, compare two places, or ask for a 1-day or 2-day plan!',
    matchedPlace: null,
    actionLink: { to: '/', label: 'Explore All 30 Places' },
  };
}

export default function AiAssistant() {
  const [lang, setLang] = useState('en');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const feedRef = useRef(null);

  const initialGreeting = {
    sender: 'ai',
    text: 'Namaskaram! I am the TravelSphere AI Concierge. Ask me anything about Warangal, Hanamkonda & Mulugu destinations, timings, ticket prices, multi-day itineraries, group vehicle fares, or TravelSphere features in English or తెలుగు.',
    matchedPlace: null,
  };

  const [messages, setMessages] = useState([initialGreeting]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/[•*#]/g, ''));
    utter.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = async (questionText) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: clean }]);
    setInput('');

    // Enforce strict Travel & TravelSphere domain lock immediately
    if (!isTravelOrSiteQuery(clean)) {
      const refusal = buildLocalIntelligentReply(clean, lang);
      setMessages((prev) => [...prev, { sender: 'ai', ...refusal }]);
      return;
    }

    setLoading(true);
    const localReply = buildLocalIntelligentReply(clean, lang);

    try {
      const catalogSummary = DESTINATIONS.map(
        (d) =>
          `${d.name} (${d.locality}) | Category: ${d.category} | Timings: ${d.timings} | Fee: ${d.entryFee} | Best: ${d.bestTime}`
      ).join('\n');

      const res = await fetch('/api/ai-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, lang, catalogSummary }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.reply) {
          setMessages((prev) => [
            ...prev,
            {
              sender: 'ai',
              text: data.reply,
              matchedPlace: localReply.matchedPlace,
              actionLink: localReply.actionLink,
            },
          ]);
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fall back smoothly to local TravelSphere knowledge engine
    }

    setMessages((prev) => [...prev, { sender: 'ai', ...localReply }]);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-5">
      {/* Header */}
      <div className="bg-[#123D35] text-[#F6F4EE] rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#DDAA62] text-[#123D35] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-white">
                TravelSphere AI Concierge
              </h1>
              <span className="bg-white/15 text-[#DDAA62] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                Travel & Site Only
              </span>
            </div>
            <p className="text-xs text-white/75 mt-0.5">
              Verified 30-Destination Knowledge Base · Route & Fare Assistant · English & తెలుగు
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMessages([initialGreeting])}
            title="Clear Chat"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/85 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="flex items-center bg-black/25 p-1 rounded-full">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === 'en' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('te')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === 'te' ? 'bg-[#DDAA62] text-[#123D35]' : 'text-white/80'
              }`}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </div>

      {/* Chat Feed */}
      <div
        ref={feedRef}
        className="bg-white rounded-3xl border border-[#123D35]/10 p-5 sm:p-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-4 shadow-xs"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#123D35] text-white font-medium'
                  : msg.isRefusal
                  ? 'bg-amber-50 text-amber-950 border border-amber-300'
                  : 'bg-[#F6F4EE] text-[#123D35] border border-[#123D35]/10'
              }`}
            >
              {msg.isRefusal && (
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 uppercase mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Travel & Platform Scope Only
                </div>
              )}

              <div>{msg.text}</div>

              {msg.sender === 'ai' && (
                <div className="mt-3 pt-2.5 border-t border-[#123D35]/10 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(msg.text)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35]/70 hover:text-[#123D35] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#DDAA62]" /> Listen
                  </button>

                  {msg.matchedPlace ? (
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#123D35]/70">
                        <MapPin className="w-3 h-3 text-[#DDAA62]" /> {msg.matchedPlace.locality}
                        <Clock className="w-3 h-3 text-[#DDAA62] ml-1" /> {msg.matchedPlace.estimatedDuration}
                      </span>
                      <Link
                        to={`/destination/${msg.matchedPlace.id}`}
                        className="inline-flex items-center gap-1 bg-[#123D35] text-[#F6F4EE] text-[11px] font-extrabold px-3 py-1.5 rounded-lg"
                      >
                        Open Guide <ArrowRight className="w-3 h-3 text-[#DDAA62]" />
                      </Link>
                    </div>
                  ) : (
                    msg.actionLink && (
                      <Link
                        to={msg.actionLink.to}
                        className="inline-flex items-center gap-1 bg-[#123D35] text-[#F6F4EE] text-[11px] font-extrabold px-3 py-1.5 rounded-lg"
                      >
                        {msg.actionLink.label} <ArrowRight className="w-3 h-3 text-[#DDAA62]" />
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start">
            <div className="bg-[#F6F4EE] text-[#123D35]/70 text-xs font-bold px-4 py-3 rounded-2xl border border-[#123D35]/10">
              Checking TravelSphere verified guide data...
            </div>
          </div>
        )}
      </div>

      {/* Quick-Tap Suggestion Chips */}
      <div className="space-y-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#123D35]/60 px-1 block">
          {lang === 'te' ? 'త్వరిత ప్రశ్నలు (నొక్కండి):' : 'Popular Travel & Site Questions:'}
        </span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((item, idx) => {
            const label = lang === 'te' ? item.te : item.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => sendMessage(label)}
                className="bg-white hover:bg-[#123D35] hover:text-white text-[#123D35] text-xs font-bold px-3.5 py-2 rounded-full border border-[#123D35]/15 transition shadow-2xs text-left cursor-pointer"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="bg-white rounded-2xl p-2 border border-[#123D35]/15 flex items-center gap-2 shadow-sm"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'te'
              ? 'వరంగల్ ప్రదేశాలు, సమయాలు, ఛార్జీలు లేదా TravelSphere గురించి అడగండి...'
              : 'Ask about Warangal places, compare temples, check fares, or ask how TravelSphere works...'
          }
          className="flex-1 bg-transparent text-sm text-[#123D35] px-3 py-2 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-[#123D35] hover:bg-[#0B2621] text-[#F6F4EE] text-xs font-extrabold px-5 py-3 rounded-xl flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5 text-[#DDAA62]" /> Send
        </button>
      </form>
    </div>
  );
}
