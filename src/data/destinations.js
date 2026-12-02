export const CATEGORIES = ['All', 'Heritage', 'Temples', 'Nature', 'Wildlife', 'Family'];

export const DESTINATIONS = [
  {
    id: 'warangal-fort',
    name: 'Warangal Fort',
    locality: 'Warangal, Telangana',
    category: 'Heritage',
    isFeatured: true,
    estimatedDuration: '1.5 – 2 hours (estimated)',
    lat: 17.9557,
    lng: 79.6152,
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    summary: 'Iconic 12th-century Kakatiya capital ruins famous for towering stone gateways (Kakatiya Kala Thoranam) and intricate sculptures.',
    history: 'Constructed in the 12th century under the Kakatiya dynasty (Ganapati Deva and Rani Rudrama Devi), Warangal Fort served as the royal citadel with concentric circular fortifications and finely carved stone pillars.',
    visitorInfo: {
      bestTime: 'October – March (Early morning or late afternoon)',
      entryFee: 'Not verified — check at Archaeological Survey of India (ASI) counter',
      timings: 'Not verified — confirm local ASI gate hours before visiting',
      transport: 'Accessible via auto-rickshaw or cab (~6 km from Warangal Railway Station)'
    },
    tags: ['History', 'Architecture', 'Photography']
  },
  {
    id: 'thousand-pillar-temple',
    name: 'Thousand Pillar Temple',
    locality: 'Hanamkonda, Warangal',
    category: 'Temples',
    isFeatured: true,
    estimatedDuration: '1 – 1.5 hours (estimated)',
    lat: 18.0037,
    lng: 79.5747,
    image: 'https://images.unsplash.com/photo-1621427637952-2462d427636e?auto=format&fit=crop&w=1200&q=80',
    summary: 'Star-shaped 12th-century Rudreshwara Swamy temple renowned for perforated stone screens, monolithic Nandi, and Kakatiya carvings.',
    history: 'Built in 1163 CE by King Rudra Deva of the Kakatiya dynasty, this Trikutalayam (three-shrine temple) is dedicated to Shiva, Vishnu, and Surya, showcasing Chalukyan-Kakatiya architectural mastery.',
    visitorInfo: {
      bestTime: 'Early morning or evening aarti',
      entryFee: 'Free entry (confirm special darshan rules on-site)',
      timings: 'Not verified — confirm temple trust schedule locally',
      transport: 'Located centrally in Hanamkonda; easily reachable by local bus or auto'
    },
    tags: ['Architecture', 'Spirituality', 'Heritage']
  },
  {
    id: 'bhadrakali-temple',
    name: 'Bhadrakali Temple',
    locality: 'Hanamkonda, Warangal',
    category: 'Temples',
    isFeatured: true,
    estimatedDuration: '1 – 1.5 hours (estimated)',
    lat: 17.9918,
    lng: 79.5891,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    summary: 'Ancient hilltop temple overlooking Bhadrakali Lake, housing a majestic stone idol of Goddess Bhadrakali.',
    history: 'Originally built around 625 CE by King Pulakeshin II of the Chalukya dynasty and later patronized by the Kakatiya rulers, it stands on a scenic rocky hillock between Hanamkonda and Warangal.',
    visitorInfo: {
      bestTime: 'Morning or sunset for lake views',
      entryFee: 'Free entry',
      timings: 'Not verified — check local temple timings',
      transport: 'Short auto ride from Hanamkonda bus stand or Kazipet/Warangal stations'
    },
    tags: ['Temple', 'Lake View', 'Culture']
  },
  {
    id: 'kakatiya-kala-thoranam',
    name: 'Kakatiya Kala Thoranam',
    locality: 'Warangal, Telangana',
    category: 'Heritage',
    isFeatured: false,
    estimatedDuration: '45 mins – 1 hour (estimated)',
    lat: 17.9562,
    lng: 79.6156,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    summary: 'The monumental stone arch inside Warangal Fort complex that serves as the official state emblem of Telangana.',
    history: 'Carved out of single massive granite blocks around the 12th century, these four symmetrical gateways once framed the central Swayambhu Shiva temple complex.',
    visitorInfo: {
      bestTime: 'Golden hour before sunset',
      entryFee: 'Included with Warangal Fort complex ticket (verify at gate)',
      timings: 'Not verified — confirm ASI visiting hours',
      transport: 'Located inside the Warangal Fort heritage zone'
    },
    tags: ['Landmark', 'Photography', 'History']
  },
  {
    id: 'waddepally-lake',
    name: 'Waddepally Lake',
    locality: 'Hanamkonda, Warangal',
    category: 'Nature',
    isFeatured: false,
    estimatedDuration: '1 hour (estimated)',
    lat: 17.9951,
    lng: 79.5469,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    summary: 'Historic Kakatiya-era reservoir and peaceful lakeside promenade popular for evening walks and birdwatching.',
    history: 'Part of the ancient Kakatiya chain-tank irrigation network engineered to harvest rainwater and supply drinking water across Hanamkonda and Kazipet.',
    visitorInfo: {
      bestTime: 'Early morning (6:00 AM – 8:30 AM) or evening',
      entryFee: 'Free public bund walkway',
      timings: 'Open daylight hours',
      transport: 'Located along Kazipet–Hanamkonda road'
    },
    tags: ['Nature', 'Sunset', 'Walk']
  },
  {
    id: 'kakatiya-zoological-park',
    name: 'Kakatiya Zoological Park',
    locality: 'Hanamkonda, Warangal',
    category: 'Wildlife',
    isFeatured: false,
    estimatedDuration: '2 – 3 hours (estimated)',
    lat: 18.0195,
    lng: 79.5562,
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80',
    summary: 'Lush green wildlife and nature park in Hanamkonda ideal for family outings, nature trails, and regional fauna education.',
    history: 'Developed from a mini-zoo into a full-fledged zoological park by the Telangana Forest Department to promote wildlife conservation and environmental awareness.',
    visitorInfo: {
      bestTime: 'Morning hours (cooler weather)',
      entryFee: 'Not verified — check ticket counter at entrance',
      timings: 'Typically closed on Mondays (verify locally)',
      transport: 'Accessible via Hunter Road, Hanamkonda'
    },
    tags: ['Wildlife', 'Family', 'Nature']
  },
  {
    id: 'padmakshi-temple',
    name: 'Padmakshi Temple',
    locality: 'Hanamkonda, Warangal',
    category: 'Family',
    isFeatured: false,
    estimatedDuration: '1 hour (estimated)',
    lat: 18.0069,
    lng: 79.5664,
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
    summary: 'Historic hillside shrine featuring the unique four-sided Annakonda pillar and panoramic views over Hanamkonda.',
    history: 'Dating back to the 12th century, the temple reflects both Jain and Hindu heritage from the early Kakatiya period, crowned by a carved granite pillar at its base.',
    visitorInfo: {
      bestTime: 'Morning or late afternoon',
      entryFee: 'Free entry',
      timings: 'Not verified — confirm local hours',
      transport: 'Located near Hanamkonda town center; involves climbing stone steps'
    },
    tags: ['Heritage', 'Viewpoint', 'Culture']
  }
];