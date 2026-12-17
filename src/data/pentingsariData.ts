export type ActivityCategory =
  | 'All'
  | 'Nature & Environment'
  | 'Culture & Tradition'
  | 'Agriculture & Culinary'
  | 'Education & Outbound';

export type VisitorProfileId = 'keluarga' | 'sekolah' | 'studi_banding' | 'komunitas';
export type VisitDurationId = 'setengah_hari' | 'sehari_penuh' | 'live_in_2h1m';

export interface ActivityItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'All'>;
  durationHint: string;
  audience: string;
  summary: string;
  whatYouDo: string[];
  image?: string;
  imageCaption?: string;
  featured?: boolean;
}

export interface ProfilePreset {
  id: VisitorProfileId;
  label: string;
  shortDesc: string;
  recommendedFocus: string;
  itineraries: Record<VisitDurationId, {
    title: string;
    flow: { timeLabel: string; activity: string; detail: string }[];
  }>;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_pentingsari_merapi_1795415968232.jpg',
  alt: 'Morning view of Pentingsari Tourism Village featuring traditional Javanese joglo houses, lush green rice terraces, and Mount Merapi in the background',
  caption: 'Fig. 1 — Landscape of Pentingsari Hamlet on the southern slopes of Mount Merapi, Umbulharjo, Cangkringan, Sleman.',
};

export const HOMESTAY_MEDIA = {
  image: '/src/assets/images/homestay_pendopo_village_1795415968591.jpg',
  alt: 'Local villager homestay featuring traditional Javanese architecture, wooden veranda, and lush green courtyard in Pentingsari Tourism Village',
  caption: 'Fig. 6 — A welcoming villager homestay surrounded by tropical gardens for an authentic live-in stay.',
};

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'bajak-sawah',
    title: 'Traditional Rice Plowing & Planting (Tandur)',
    category: 'Agriculture & Culinary',
    durationHint: '± 1.5 – 2 Hours',
    audience: 'Students (Grade 8), Families, Communities',
    summary:
      'Step barefoot into the terraced rice paddies on the slopes of Mount Merapi alongside local farmers to learn how fields are plowed and how rice seedlings are planted by hand (tandur).',
    whatYouDo: [
      'Wear traditional woven bamboo hats (caping) and learn how village farmers prepare wet paddy soil.',
      'Practice planting young rice seedlings backwards in neat rows (tandur) together as a team.',
      'Understand rural irrigation systems and the food resilience of Mount Merapi farming communities.',
    ],
    image: '/assets/aistudio/SYI00022_8ca05998.jpeg',
    imageCaption: 'Fig. 2 — Students stepping straight into the muddy paddies to plant rice seedlings (tandur) at Pentingsari.',
    featured: true,
  },
  {
    id: 'membatik-janur',
    title: 'Janur Weaving Craft & Canting Batik Workshop',
    category: 'Culture & Tradition',
    durationHint: '± 1.5 – 2 Hours',
    audience: 'Students (Grade 8), Families, General Visitors',
    summary:
      'Sit together on woven mats inside the village pavilion (pendopo) with your whole batch to weave young coconut leaves (janur) into grasshoppers, zigzags, or traditional shapes, alongside trying wax-resist batik.',
    whatYouDo: [
      'Weave fresh coconut leaves (janur) with local artisans into intricate grasshoppers, decorative shapes, and traditional crafts.',
      'Bond with friends during lively afternoon or evening pavilion sessions comparing each group’s creations.',
      'Try drawing traditional motifs with hot beeswax and a brass canting tool onto a small piece of cotton cloth to bring home.',
    ],
    image: '/assets/aistudio/IMG_7488_c5c9d557.jpeg',
    imageCaption: 'Fig. 3 — Student participants showcasing their hand-woven janur creations in the Pentingsari village pavilion.',
    featured: true,
  },
  {
    id: 'gamelan-tari',
    title: 'Javanese Gamelan Music & Traditional Dance',
    category: 'Culture & Tradition',
    durationHint: '± 1.5 Hours',
    audience: 'Schools, Universities, Families, Benchmarking',
    summary:
      'Learn to play bronze Javanese gamelan instruments in traditional pelog/slendro scales and explore folk dance movements guided by village art instructors.',
    whatYouDo: [
      'Get introduced to gamelan instruments including saron, bonang, kenong, kendang, and gong.',
      'Practice playing a simple traditional piece together in harmony as a collaborative group exercise.',
      'Watch or join traditional Javanese folk dances preserved by the local art studio.',
    ],
    image: '/assets/aistudio/IMG_7497_5602e1c8.png',
    imageCaption: 'Fig. 4 — Student participants learning to play Javanese gamelan instruments with local mentors at Pentingsari.',
    featured: true,
  },
  {
    id: 'jelajah-alam',
    title: 'Nature Trekking, Kuning River & Local Heritage Sites',
    category: 'Nature & Environment',
    durationHint: '± 1.5 – 2 Hours',
    audience: 'Families, Communities, Schools',
    summary:
      'Walk along shaded village trails beside the Kuning River and Kuning Valley to discover Mount Merapi’s ecology, volcanic soil, and historical community landmarks.',
    whatYouDo: [
      'Hike across bamboo bridges, villager gardens, and tranquil green footpaths.',
      'Visit natural and cultural spots around the hamlet such as Pancuran Suci and Goa Ledok.',
      'Hear local stories about spring water conservation, volcanic fertility, and village history.',
    ],
  },
  {
    id: 'kopi-kuliner',
    title: 'Merapi Coffee MSME, Traditional Roasting & Village Culinary',
    category: 'Agriculture & Culinary',
    durationHint: '± 1 – 1.5 Hours',
    audience: 'Students (Grade 8), Communities, Families, Benchmarking',
    summary:
      'Visit a community-run coffee MSME featuring a production room, coffee lab, and product display to see how Mount Merapi coffee beans are processed into sustainable local livelihoods.',
    whatYouDo: [
      'Tour the Production Room (Ruang Produksi), Coffee Lab (Lab. Kopi), and Coffee Display owned by local MSME artisans in Pentingsari.',
      'Learn how local beans are sorted, traditionally roasted, and packaged as signature Merapi coffee products.',
      'Explore other household food crafts such as leaf-wrapped tempeh fermentation and traditional herbal drinks (jamu).',
    ],
    image: '/assets/aistudio/IMG_7496_1335999c.png',
    imageCaption: 'Fig. 5 — Students visiting the Merapi Coffee MSME center (Production Room, Coffee Lab, and Display Room) in Pentingsari.',
    featured: true,
  },
  {
    id: 'outbound-studi-banding',
    title: 'Traditional Folk Games & Dewi Peri Governance Study',
    category: 'Education & Outbound',
    durationHint: '± 2 – 3 Hours',
    audience: 'Schools, Universities, Benchmarking Delegations',
    summary:
      'Combine outdoor team-building built around classic Indonesian folk games (stilts, wooden clogs, tag) or interactive discussions on sustainable community tourism governance.',
    whatYouDo: [
      'Participate in outdoor traditional games such as egrang (bamboo stilts), bakiak (team clogs), and gobak sodor.',
      'Join interactive briefings for schools or institutions on how Pentingsari Tourism Village (Dewi Peri) is managed.',
      'Exchange insights on community empowerment, villager homestay standards, and environmental conservation.',
    ],
  },
];

export const VISITOR_PROFILES: ProfilePreset[] = [
  {
    id: 'keluarga',
    label: 'Families',
    shortDesc: 'Relaxed pace, kid-friendly, and closely connected to nature and local traditions.',
    recommendedFocus:
      'A gentle mix of nature walks, hands-on batik or janur crafting, and sampling home-cooked village dishes together.',
    itineraries: {
      setengah_hari: {
        title: 'Relaxed Half-Day Family Visit',
        flow: [
          { timeLabel: 'Step 1', activity: 'Welcome & Village Introduction', detail: 'Warm welcome drink at the pavilion and an introduction to daily life on the slopes of Mount Merapi.' },
          { timeLabel: 'Step 2', activity: 'Batik or Janur Craft Workshop', detail: 'Creative hands-on crafting enjoyable for both children and parents with local artisans.' },
          { timeLabel: 'Step 3', activity: 'Morning Walk Through Gardens & Paddies', detail: 'Light walk exploring home gardens, coffee plants, and green rural scenery.' },
        ],
      },
      sehari_penuh: {
        title: 'Full-Day Family Exploration',
        flow: [
          { timeLabel: 'Morning', activity: 'Nature Trekking & Rice Planting', detail: 'Stroll along green village paths and try planting rice seedlings alongside local farmers.' },
          { timeLabel: 'Midday', activity: 'Traditional Village Lunch', detail: 'Enjoy authentic Javanese home-style dishes prepared from fresh local ingredients.' },
          { timeLabel: 'Afternoon', activity: 'Canting Batik & Light Gamelan', detail: 'Experience Javanese crafts and music before winding down with village coffee or herbal jamu.' },
        ],
      },
      live_in_2h1m: {
        title: 'Family Live-In Experience (2 Days 1 Night)',
        flow: [
          { timeLabel: 'Day 1', activity: 'Homestay Check-In, Batik & Gamelan', detail: 'Settle into a host family home, try batik making, and enjoy a peaceful village evening.' },
          { timeLabel: 'Evening', activity: 'Host Family Gathering & Folk Arts', detail: 'Share conversations with your hosts and experience local evening warmth.' },
          { timeLabel: 'Day 2', activity: 'Morning Walk, Rice Field & Coffee Roasting', detail: 'Traditional breakfast, step into the rice paddies, and see Merapi coffee roasting before departure.' },
        ],
      },
    },
  },
  {
    id: 'sekolah',
    label: 'Schools & Campuses',
    shortDesc: 'Relatable for Grade 8 Cul.Ex trips and student batches: staying with host families, janur weaving, muddy rice planting, and outbound games.',
    recommendedFocus:
      'Stepping outside daily routines together: living with villager host families in small groups, evening janur crafting in the pavilion, planting rice in the paddies, and building batch unity.',
    itineraries: {
      setengah_hari: {
        title: 'Educational Field Visit (Half-Day)',
        flow: [
          { timeLabel: 'Step 1', activity: 'Briefing & Traditional Folk Games', detail: 'Batch ice-breaking through classic outdoor games like bamboo stilts, team clogs, and gobak sodor.' },
          { timeLabel: 'Step 2', activity: 'Rice Plowing & Planting (Tandur)', detail: 'Step barefoot into the muddy paddies wearing woven bamboo hats to plant rice seedlings.' },
          { timeLabel: 'Step 3', activity: 'Janur Weaving, Batik & Gamelan', detail: 'Hands-on group sessions crafting janur, trying canting batik, or playing gamelan in the pavilion.' },
        ],
      },
      sehari_penuh: {
        title: 'Full-Day Education & Outbound Program',
        flow: [
          { timeLabel: 'Morning', activity: 'Merapi Nature Trek & Outbound', detail: 'Walk through lush village trails, cross the Kuning River, and complete team-building games.' },
          { timeLabel: 'Midday', activity: 'Rice Field Experience & Group Lunch', detail: 'Plant rice together in the fields, wash up, and enjoy a traditional village lunch with classmates.' },
          { timeLabel: 'Afternoon', activity: 'Janur Craft, Gamelan & Coffee MSME', detail: 'Gather in the pavilion to weave janur, practice gamelan, and learn about local food & coffee crafts.' },
        ],
      },
      live_in_2h1m: {
        title: 'School Batch Live-In Program (2 Days 1 Night)',
        flow: [
          { timeLabel: 'Day 1 Afternoon', activity: 'Host Family Placement & Coffee MSME Visit', detail: 'Split into small groups to stay in villager homes, meet your host parents, and visit the Merapi Coffee MSME (Production Room, Coffee Lab, and Display).' },
          { timeLabel: 'Day 1 Evening', activity: 'Janur Crafting, Gamelan & Batch Gathering', detail: 'Gather as one batch at the pavilion to weave janur grasshoppers and zigzags, play gamelan, and enjoy warm village snacks.' },
          { timeLabel: 'Day 2 Morning', activity: 'Chores With Hosts, Rice Planting & Farewell', detail: 'Wake up early to help host families, head into the muddy rice paddies to plant rice, play traditional games, and share a heartfelt farewell.' },
        ],
      },
    },
  },
  {
    id: 'studi_banding',
    label: 'Benchmarking',
    shortDesc: 'In-depth look at sustainable community tourism governance and villager empowerment.',
    recommendedFocus:
      'Direct dialogue with Dewi Peri managers on institutional structure, community homestay operations, environmental conservation, and the village circular economy.',
    itineraries: {
      setengah_hari: {
        title: 'Governance Discussion & Field Observation',
        flow: [
          { timeLabel: 'Step 1', activity: 'Tourism Village Governance Briefing', detail: 'Presentation on village history, Pokdarwis/Dewi Peri management structure, and sustainable tourism principles.' },
          { timeLabel: 'Step 2', activity: 'Homestay & Package Management Q&A', detail: 'Discussion on community benefit-sharing, hospitality standards, and local MSME involvement.' },
          { timeLabel: 'Step 3', activity: 'Guided Tour of Facilities & Homestays', detail: 'Inspect village pavilions, resident homestays, and educational activity stations.' },
        ],
      },
      sehari_penuh: {
        title: 'Comprehensive Benchmarking & Field Immersion',
        flow: [
          { timeLabel: 'Morning', activity: 'Sustainable Governance Forum', detail: 'Deep dive into community-based tourism strategy and resilience on the slopes of Mount Merapi.' },
          { timeLabel: 'Midday', activity: 'Village Kitchen & Local MSME Observation', detail: 'Observe coffee processing, batik workshops, and local culinary supply chains.' },
          { timeLabel: 'Afternoon', activity: 'Short Cultural Immersion & Review', detail: 'Experience local guiding firsthand through a gamelan or village trekking session.' },
        ],
      },
      live_in_2h1m: {
        title: 'Immersive Benchmarking & Live-In (2D1N)',
        flow: [
          { timeLabel: 'Day 1', activity: 'Institutional Forum & Homestay Experience', detail: 'Strategic exchange with village leaders paired with staying directly inside community-managed homestays.' },
          { timeLabel: 'Evening', activity: 'Community Dialogue With Residents', detail: 'Hear perspectives from homestay hosts and local artists on preserving cultural authenticity.' },
          { timeLabel: 'Day 2', activity: 'Visitor Journey Walkthrough', detail: 'Experience nature and agricultural tourism activities directly from a guest’s point of view.' },
        ],
      },
    },
  },
  {
    id: 'komunitas',
    label: 'Communities',
    shortDesc: 'Warm camaraderie, nature exploration, village coffee, and cultural workshops.',
    recommendedFocus:
      'Bringing community members closer through refreshing outdoor trails, shared village coffee sessions, and memorable cultural activities.',
    itineraries: {
      setengah_hari: {
        title: 'Short Community Gathering in the Village',
        flow: [
          { timeLabel: 'Step 1', activity: 'Mount Merapi Slope Nature Trek', detail: 'Leisurely walk through green village paths, Kuning River, and scenic rural spots.' },
          { timeLabel: 'Step 2', activity: 'Merapi Coffee Processing & Tasting', detail: 'Watch traditional roasting and gather together over freshly brewed village coffee.' },
          { timeLabel: 'Step 3', activity: 'Traditional Games or Batik Workshop', detail: 'Light collaborative activities designed to spark laughter and bonding.' },
        ],
      },
      sehari_penuh: {
        title: 'Full-Day Community Meetup',
        flow: [
          { timeLabel: 'Morning', activity: 'Outdoor Outbound & Folk Games', detail: 'Build teamwork through traditional games in cool highland air.' },
          { timeLabel: 'Midday', activity: 'Traditional Lunch & Group Sharing', detail: 'Use the open-air pavilion for community discussions accompanied by home-cooked meals.' },
          { timeLabel: 'Afternoon', activity: 'Gamelan & Merapi Coffee Session', detail: 'Wrap up the day with Javanese gamelan harmony and local cultural stories.' },
        ],
      },
      live_in_2h1m: {
        title: 'Community Retreat & Live-In (2D1N)',
        flow: [
          { timeLabel: 'Day 1', activity: 'Welcome, Batik & Evening Fellowship', detail: 'Spend a creative afternoon with villagers and gather warmly in the pavilion at night.' },
          { timeLabel: 'Day 2 Morning', activity: 'Village Sunrise Walk & Rice Planting', detail: 'Breathe in crisp Merapi morning air and join farming activities together.' },
          { timeLabel: 'Day 2 Midday', activity: 'Merapi Coffee & Resident Farewell', detail: 'Relaxed closing session before saying goodbye to your host families.' },
        ],
      },
    },
  },
];

export const LIVE_IN_PILLARS = [
  {
    label: 'Staying With Local Host Families (Induk Semang)',
    description:
      'Instead of staying in isolated hotels, visitors live in clean, welcoming homes owned by local residents—making space for genuine conversation and everyday connection with host families.',
  },
  {
    label: 'Home-Cooked Village Kitchens',
    description:
      'Enjoy traditional Sleman rural meals—from fresh garden vegetables and handmade tempeh to warm ginger tea or local coffee—cooked directly by your homestay hosts.',
  },
  {
    label: 'Mount Merapi Local Wisdom',
    description:
      'Learn how the people of Pentingsari live in harmony with Mount Merapi through sustainable land care, spring conservation, and the spirit of mutual cooperation (gotong royong).',
  },
  {
    label: 'Sustainable Tourism Etiquette',
    description:
      'Guests are encouraged to respect local customs, minimize single-use plastics, keep village pathways clean, and honor the peaceful daily rhythm of the community.',
  },
];
