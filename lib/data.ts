import type { LifePillar, Project, Story } from "./types";

export const navItems = [
  { href: "/#projects", label: "Projects", match: ["/projects"] },
  { href: "/about", label: "About Us", match: ["/about"] },
  {
    href: "/resources",
    label: "Buyer Resources",
    match: ["/resources", "/guide", "/downloads", "/rera", "/blog", "/buying-for-investment"],
  },
  {
    href: "/contact",
    label: "Contact Us",
    match: ["/contact", "/channel-partner", "/partners"],
  },
] as const;

export const u = (id: string, extras = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80${extras}`;

export const pexels = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

function deliveredListing(
  slug: string,
  name: string,
  location: string,
  city: string,
  typology: string,
  possessionYear: string,
  excerpt: string,
  image: string,
  catalogCategory: Project["catalogCategory"] = "Residential",
  details: Partial<Project> = {},
): Project {
  return {
    slug,
    name,
    location,
    city,
    status: "completed",
    catalogCategory,
    typology,
    units: "—",
    startingPrice: "Sold out",
    possession: possessionYear,
    rera: "—",
    excerpt,
    overview: excerpt,
    image,
    gallery: [image],
    residences: [],
    amenities: [],
    connectivity: [],
    constructionProgress: { percent: 100, phase: "Complete & occupied" },
    updates: [
      {
        date: possessionYear,
        title: "Handover complete",
        body: `${name} is complete and lived in.`,
        image,
      },
    ],
    downloads: [],
    ...details,
  };
}

export const projects: Project[] = [
  {
    slug: "downtown-enclave",
    name: "Downtown Enclave",
    location: "Downtown Enclave, Padumbasan, Haldia–Tamluk–Mecheda Road, Tamluk 721636",
    city: "Tamluk",
    status: "completed",
    catalogCategory: "Mixed-use",
    typology: "Apartments & retail",
    units: "120 homes",
    startingPrice: "Price on request",
    possession: "Oct 2022",
    rera: "HIRA/P/EAS/2019/000540",
    excerpt:
      "Tamluk Downtown Enclave — 120 apartments above a retail podium on the Haldia–Tamluk–Mecheda Road in Padumbasan.",
    overview:
      "A mixed-use campus at Padumbasan bus stand: 120 apartments above 241 commercial units, with the retail floors already trading. Registered with W.B. HIRA (HIRA/P/EAS/2019/000540) by Bangbhumi Realbuilders LLP, with completion scheduled for October 2022.",
    image: "/images/projects/downtown-enclave/hero.jpg",
    cardImage: "/images/projects/downtown-enclave/card.jpg",
    imageClass: "object-center",
    gallery: [
      "/images/projects/downtown-enclave/life-gym.jpg",
      "/images/projects/downtown-enclave/life-court.jpg",
      "/images/projects/downtown-enclave/life-swingboy.jpg",
      "/images/projects/downtown-enclave/life-playarea.jpg",
      "/images/projects/downtown-enclave/life-dumbbells.jpg",
      "/images/projects/downtown-enclave/life-foosball.jpg",
    ],
    residences: [
      { type: "Apartments", size: "On request", note: "120 residences above the retail podium." },
    ],
    amenities: [
      { group: "Amenities", items: ["Play area", "Open lawns", "Gymnasium"] },
      { group: "On campus", items: ["241 commercial units", "Reliance Trends", "Aakash Institute"] },
    ],
    connectivity: [
      {
        place: "Tamluk Junction railway station (TMZ)",
        mapLabel: "Tamluk Jn",
        time: "8 min",
        distance: "3.0 km",
        icon: "station",
        coordinates: [87.91988, 22.27452],
      },
      {
        place: "Tamralipto Government Medical College, Hospital More",
        mapLabel: "Hospital More",
        time: "4 min",
        distance: "1.0 km",
        icon: "hospital",
        coordinates: [87.91942, 22.28699],
      },
      {
        place: "Tamralipta Central Bus Stand",
        mapLabel: "Bus stand",
        time: "8 min",
        distance: "3.0 km",
        icon: "market",
        coordinates: [87.921621, 22.274763],
      },
      {
        place: "Tamluk High School",
        mapLabel: "Tamluk HS",
        time: "3 min",
        distance: "0.8 km",
        icon: "school",
        coordinates: [87.920369, 22.2899027],
      },
    ],
    locationSection: {
      headline: "Everything important, within reach.",
      description:
        "Padumbasan, on the Haldia–Tamluk–Mecheda Road near Hospital More. Tamluk Junction, the central bus stand and local schools are close by.",
      coordinates: [87.91494, 22.29446],
      zoom: 13.4,
    },
    constructionProgress: {
      percent: 100,
      phase: "Complete & occupied",
    },
    updates: [
      {
        date: "Feb 2024",
        title: "Owners' association",
        body: "Tamluk Downtown Enclave Owners' Welfare Association registered at the enclave address.",
        image: "/images/projects/downtown-enclave/lawn-life.jpg",
      },
      {
        date: "Oct 2022",
        title: "Completion",
        body: "Completion date on the W.B. HIRA registration: 31 Oct 2022. The enclave is occupied and its retail floors are trading.",
        image: "/images/projects/downtown-enclave/gate.jpg",
      },
      {
        date: "2019",
        title: "W.B. HIRA registration",
        body: "Tamluk Downtown Enclave — HIRA/P/EAS/2019/000540 (Bangbhumi Realbuilders LLP). 120 apartments and 241 commercial units.",
        image: "/images/projects/downtown-enclave/aerial.jpg",
      },
    ],
    downloads: [],
    featured: {
      eyebrow: "Amenities",
      headline: "Everyday life, on one campus",
      intro: "A play area, open lawns and a gym inside the enclave — and shops downstairs.",
      highlights: [
        {
          title: "Play area",
          body: "Swings and open turf in the courtyard, in sight of the flats — children play where parents can see them.",
          icon: "/images/figma/project-detail/featured/icon-energy.svg",
          image: "/images/projects/downtown-enclave/play.jpg",
        },
        {
          title: "Open lawns",
          body: "Green lawns between the blocks for evening games, walks and neighbours catching up outdoors.",
          icon: "/images/figma/project-detail/featured/icon-energy.svg",
          image: "/images/projects/downtown-enclave/lawns.jpg",
        },
        {
          title: "Gymnasium",
          body: "An indoor gym with treadmills and cardio machines for daily workouts without leaving the enclave.",
          icon: "/images/figma/project-detail/featured/icon-smart.svg",
          image: "/images/projects/downtown-enclave/gym.jpg",
        },
        {
          title: "Shops downstairs",
          body: "The retail floors are open and trading — Reliance Trends and more, a few steps from home.",
          icon: "/images/figma/project-detail/featured/icon-smart.svg",
          image: "/images/projects/downtown-enclave/shops.jpg",
        },
      ],
      images: [
        "/images/projects/downtown-enclave/play.jpg",
        "/images/projects/downtown-enclave/lawns.jpg",
        "/images/projects/downtown-enclave/gym.jpg",
        "/images/projects/downtown-enclave/shops.jpg",
      ],
      priceNote: "Starting price",
    },
  },
  {
    slug: "manor-garden",
    name: "Manor Garden",
    credit: "Co-developed by Jivah",
    location: "Durgapur Expressway, Dankuni, Hooghly 712311",
    city: "Dankuni",
    status: "ongoing",
    catalogCategory: "Residential",
    typology: "2 & 3 BHK",
    units: "268 homes",
    startingPrice: "₹45.5 L onwards",
    possession: "Jun 2028",
    rera: "WBRERA/P/HOO/2023/000382",
    excerpt: "2 & 3 BHK homes off the Durgapur Expressway at Dankuni — four towers around a landscaped garden.",
    overview:
      "Manor Garden is a gated residential campus by Manor Realty, co-developed with Jivah, off the Durgapur Expressway at Dankuni. Four towers on about 3.3 acres hold 268 two- and three-bedroom homes around a landscaped garden, jogging track and children’s play area. Phase 1 is registered with W.B. RERA (WBRERA/P/HOO/2023/000382), with possession scheduled for June 2028.",
    image: "/images/projects/manor-garden/hero.jpg",
    imageClass: "object-center",
    gallery: [
      "/images/projects/manor-garden/life-play.jpg",
      "/images/projects/manor-garden/life-jog.jpg",
      "/images/projects/manor-garden/life-kids.jpg",
      "/images/projects/manor-garden/life-gym.jpg",
    ],
    lifestyleNote: "Developer renders — artistic impressions.",
    residences: [
      { type: "2 BHK", size: "≈ 855–870 sq.ft super built-up", note: "Compact two-bedroom homes." },
      { type: "3 BHK", size: "≈ 1,050–1,080 sq.ft super built-up", note: "Three bedrooms, two baths." },
    ],
    amenities: [
      { group: "Outdoors", items: ["Landscape garden", "Park", "Jogging track", "Kids’ play area", "Tennis court"] },
      { group: "Community", items: ["Multipurpose hall", "Meditation area", "Sports facility"] },
      { group: "Services", items: ["Lifts", "Power backup", "Piped gas", "Reserved parking", "CCTV & security", "Intercom", "Fire alarm"] },
    ],
    connectivity: [
      {
        place: "Dankuni railway station",
        mapLabel: "Dankuni stn",
        time: "7 min drive",
        icon: "station",
        coordinates: [88.29076, 22.67796],
      },
      {
        place: "Vision International School",
        time: "6 min",
        distance: "5.3 km",
        icon: "school",
      },
      {
        place: "Durgapur Expressway",
        time: "Off the expressway",
        icon: "highway",
      },
    ],
    locationSection: {
      headline: "Dankuni, on the Durgapur Expressway.",
      description:
        "A gated campus off the Durgapur Expressway in Dankuni, Hooghly — a short drive from Dankuni railway station and the road into Kolkata.",
      coordinates: [88.29076, 22.67796],
      zoom: 13.2,
    },
    updates: [
      {
        date: "Aug 2023",
        title: "Launch",
        body: "Manor Garden launched — 268 two- and three-bedroom homes across four towers on about 3.3 acres.",
        image: "/images/projects/manor-garden/hero.jpg",
      },
      {
        date: "2023",
        title: "W.B. RERA registration",
        body: "Phase 1 registered as WBRERA/P/HOO/2023/000382, with completion scheduled for 30 Jun 2028.",
        image: "/images/projects/manor-garden/aerial.jpg",
      },
    ],
    featured: {
      eyebrow: "Amenities",
      headline: "Green, gated, everyday",
      intro: "A landscaped garden, jogging track, meditation area and play spaces inside a gated campus.",
      highlights: [
        {
          title: "Landscape garden",
          body: "A planted central garden with seating and paths — the shared green the four towers look onto.",
          icon: "/images/figma/project-detail/featured/icon-energy.svg",
          image: "/images/projects/manor-garden/across-green.jpg",
        },
        {
          title: "Meditation area",
          body: "A quiet corner set aside for morning practice, meditation and a calm start to the day.",
          icon: "/images/figma/project-detail/featured/icon-smart.svg",
          image: "/images/projects/manor-garden/meditation.jpg",
        },
        {
          title: "Multipurpose hall",
          body: "An indoor hall for birthdays, pujas, residents’ meetings and everyday get-togethers.",
          icon: "/images/figma/project-detail/featured/icon-smart.svg",
          image: "/images/projects/manor-garden/hall.jpg",
        },
        {
          title: "Jogging track & play area",
          body: "A jogging track and a children’s play area — so evening walks and play stay inside the gate.",
          icon: "/images/figma/project-detail/featured/icon-energy.svg",
          image: "/images/projects/manor-garden/play.jpg",
        },
      ],
      images: [
        "/images/projects/manor-garden/across-green.jpg",
        "/images/projects/manor-garden/meditation.jpg",
        "/images/projects/manor-garden/hall.jpg",
        "/images/projects/manor-garden/play.jpg",
      ],
      priceNote: "Starting price",
    },
    downloads: [
      { title: "Brochure", type: "PDF" },
      { title: "W.B. RERA registration", type: "PDF" },
    ],
  },
  deliveredListing(
    "the-signature",
    "The Signature",
    "4 Roy Bahadur Road, Ajoy Nagar Tara Park, Behala, Kolkata 700034",
    "Kolkata",
    "3 BHK",
    "2023",
    "Fifty-eight 3 BHK homes in one 11-storey building off Roy Bahadur Road, Behala — near New Alipore and Taratala Metro.",
    "/images/projects/the-signature/named-wide.jpg",
    "Residential",
    {
      imageClass: "object-top",
      gallery: ["/images/projects/the-signature/life-pool.jpg", "/images/projects/the-signature/life-gym.jpg", "/images/projects/the-signature/life-games.jpg", "/images/projects/the-signature/life-play.jpg"],
      units: "58 homes",
      startingPrice: "Price on request",
      possession: "Sep 2023",
      rera: "HIRA/P/KOL/2018/000229",
      overview:
        "The Signature is a single 11-storey building of 58 three-bedroom apartments on about 0.72 acres at 4 Roy Bahadur Road, Behala, by Manor Realty. Homes run from about 1,280 to 1,420 sq.ft, with a swimming pool, gym, community hall and children’s play area. Registered with W.B. HIRA (HIRA/P/KOL/2018/000229); possession began in 2023.",
      residences: [{ type: "3 BHK", size: "≈ 1,280–1,422 sq.ft", note: "Three bedrooms across 11 floors, two lifts." }],
      amenities: [
        { group: "Amenities", items: ["Swimming pool", "Gym", "Community hall", "Children’s play area", "Landscaping"] },
        { group: "Services", items: ["Lifts", "Fire alarm", "CCTV", "24×7 security"] },
      ],
      connectivity: [
        { place: "Taratala Metro", time: "3 min", distance: "1.1–1.6 km", icon: "station", coordinates: [88.32038, 22.50769], mapLabel: "Taratala" },
        { place: "Behala Police Station", time: "Nearby", distance: "≈ 1 km", icon: "landmark" },
        { place: "RSV Hospital", time: "Nearby", icon: "hospital" },
        { place: "New Alipore Market", time: "Nearby", icon: "market" },
      ],
      locationSection: {
        headline: "Behala, beside New Alipore.",
        description:
          "On Roy Bahadur Road in Ajoy Nagar Tara Park — close to Taratala Metro, New Alipore Market and RSV Hospital.",
        coordinates: [88.32038, 22.50769],
        zoom: 14,
      },
      updates: [
        { date: "Sep 2023", title: "Possession", body: "Homes handed over; the building is ready to move in.", image: "/images/projects/the-signature/entrance.jpg" },
        { date: "Jun 2018", title: "Launch & W.B. HIRA registration", body: "Registered as HIRA/P/KOL/2018/000229 — 58 apartments in one 11-storey building.", image: "/images/projects/the-signature/hero.jpg" },
      ],
    },
  ),
  deliveredListing(
    "eco-ganga",
    "Eco Ganga",
    "Near G.T. Road, Konnagar, Hooghly",
    "Konnagar",
    "2 & 3 BHK",
    "2024",
    "Twenty-four 2 & 3 BHK homes in a G+5 block near G.T. Road, Konnagar — ready to move in.",
    "/images/projects/eco-ganga/hero.jpg",
    "Residential",
    {
      imageClass: "object-center",
      gallery: ["/images/projects/eco-ganga/life-ghat.jpg", "/images/projects/eco-ganga/life-shops.jpg", "/images/projects/eco-ganga/life-lift.jpg", "/images/projects/eco-ganga/life-evening.jpg"],
      lifestyleNote: "Artistic impressions based on the building and its neighbourhood.",
      units: "24 homes",
      startingPrice: "₹40.95 L onwards",
      rera: "Not applicable",
      overview:
        "Eco Ganga is a single G+5 residential block of 24 two- and three-bedroom flats on about 0.44 acres near G.T. Road in Konnagar, developed by Ecospaces Developers Pvt. Ltd. Homes run from about 1,092 to 1,434 sq.ft super built-up, with lifts, power backup, CCTV and parking.",
      residences: [{ type: "2 & 3 BHK", size: "≈ 1,092–1,434 sq.ft super built-up", note: "24 flats in one G+5 block." }],
      amenities: [
        { group: "Services", items: ["Lift", "24×7 water", "Power backup", "Car parking", "Intercom"] },
        { group: "Safety", items: ["Gated", "Security staff", "CCTV", "Fire-fighting system"] },
        { group: "Community", items: ["Community space", "Paved compound", "Vastu compliant"] },
      ],
      connectivity: [
        // 24 Dec: checked online (Wikipedia, rome2rio, SquareYards, local city guide). Distances are from Konnagar town, not the gate.
        { place: "Konnagar railway station · Howrah–Bardhaman line", time: "In town", icon: "station", coordinates: [88.34251, 22.70126], mapLabel: "Konnagar stn" },
        { place: "G.T. Road (SH-6)", time: "Off the main road", icon: "highway" },
        { place: "Konnagar Ferry Ghat · ferry to Panihati", time: "By the river", icon: "landmark" },
        { place: "Konnagar Boys' High School (est. 1854)", time: "In town", icon: "school" },
        { place: "Dakshineswar", time: "≈ 9 km", icon: "landmark" },
        { place: "Kolkata airport", time: "≈ 17 km", icon: "landmark" },
      ],
      locationSection: {
        headline: "Konnagar, off G.T. Road.",
        description: "A small residential block near G.T. Road in Konnagar, Hooghly, close to the station and the river.",
        coordinates: [88.34251, 22.70126],
        zoom: 14,
      },
      updates: [
        { date: "2024", title: "Ready to move in", body: "Eco Ganga is complete — 24 flats in a G+5 block.", image: "/images/projects/eco-ganga/aerial.jpg" },
      ],
    },
  ),
];

export const lifePillars: LifePillar[] = [
  {
    slug: "community",
    title: "Community living",
    kicker: "01",
    body: "Evenings that spill into the courtyard. Festivals that do not need a booking. Neighbours you actually know — because the architecture keeps putting you in the same shade.",
    image: u("photo-1511895426328-dc8714191300"),
  },
  {
    slug: "wellness",
    title: "Health & wellness",
    kicker: "02",
    body: "A clinic on the ground floor. A yoga lawn that is used at dawn. Circulation that prefers stairs and walking paths over basement lifts.",
    image: u("photo-1544367567-0f2fcb009e0b"),
  },
  {
    slug: "sports",
    title: "Sports & recreation",
    kicker: "03",
    body: "Courts and loops sized for after-work, not for a brochure. Places children occupy without a permission slip.",
    image: u("photo-1506126613408-eca07ce68773"),
  },
  {
    slug: "families",
    title: "Children & families",
    kicker: "04",
    body: "Play that is visible from the kitchen window. Tuition rooms downstairs. A third bedroom that can be a grandparent’s, not a leftover store.",
    image: u("photo-1606092195730-5d7b9af1efc5"),
  },
  {
    slug: "seniors",
    title: "Senior-friendly living",
    kicker: "05",
    body: "Benches with backs. Lifts that face the garden. Clinics, pharmacies and sit-outs on the same level as the grocer — so ageing in place is a plan, not a hope.",
    image: u("photo-1511895426328-dc8714191300"),
  },
  {
    slug: "pets",
    title: "Pet-friendly living",
    kicker: "06",
    body: "A lawn that is meant for paws. A wash point. A rulebook that assumes animals are part of the household, not an exception.",
    image: u("photo-1601758228041-f3b2795255f1"),
  },
  {
    slug: "green",
    title: "Green & open spaces",
    kicker: "07",
    body: "Trees first, then buildings. Shade in April. A central lawn that is a room, not a leftover setback.",
    image: u("photo-1441974231531-c6227db76b6e"),
  },
  {
    slug: "conveniences",
    title: "Everyday conveniences",
    kicker: "08",
    body: "Grocery. Pharmacy. Milk. Parcels. The errands that used to steal an evening, now a walk downstairs with a paper bag in hand.",
    image: u("photo-1529156069898-49953e39b3ac"),
  },
];

export const stories: Story[] = [
  {
    slug: "anaya-rohan-kulkarni-nashik",
    person: "Anaya & Rohan Kulkarni",
    title: "We did not want to leave Nashik for a ‘better’ address",
    category: "Jivah Greens · Nashik",
    date: "12 Aug 2026",
    readTime: "4 min",
    excerpt:
      "The children go downstairs after homework. Grandparents still live ten minutes away. We wanted a better week — not a different city.",
    image: pexels("37453850"),
    projectSlug: "downtown-enclave",
    body: [
      "Rohan’s office is still on College Road. My parents are still in that same Gangapur house. Every ‘upgrade’ we were shown assumed we would leave both. We did not want a better city. We wanted Tuesday to be easier.",
      "Jivah Greens put the grocer under the building and the cars at the edge. The children go down after homework. We can see them from the kitchen. That is the whole brief, said out loud.",
      "We took a 3 BHK because the third room is for when my mother stays, not for storage we never unpack. Possession is still ahead. The sample apartment was enough to know the courtyard would be used.",
    ],
  },
  {
    slug: "vikram-shah-solapur",
    person: "Vikram Shah",
    title: "I bought for yield and stayed for the courtyard",
    category: "Jivah Park · Solapur",
    date: "02 Jun 2026",
    readTime: "4 min",
    excerpt:
      "A year after handover, the grocer is still open and the benches are still used. That is how I know the neighbourhood works.",
    image: "/images/story-vikram-shah.png",
    video: true,
    projectSlug: "jivah-park-solapur",
    body: [
      "I did not plan to live here. Solapur was a yield calculation — completed stock, a society already formed, a grocer that was not a showpiece. Then I sat in the courtyard on a Saturday and did not leave.",
      "A year on, the benches are scuffed. The grocer asked for a second refrigerator. Someone’s parents occupy the sit-out every evening. Occupied buildings keep their value. Empty amenities do not.",
      "If you are buying to rent, look at whether people actually use the ground floor. If they do, the rest of the spreadsheet follows.",
    ],
  },
  {
    slug: "meera-joshi-pune",
    person: "Meera Joshi",
    title: "East Pune, without a life lived in traffic",
    category: "Jivah Ridge · Pune",
    date: "19 Jun 2026",
    readTime: "4 min",
    excerpt:
      "School run, grocer, pharmacy, a walk. I work in the city. I refused to make the commute a personality.",
    image: pexels("15602469"),
    projectSlug: "jivah-ridge-pune",
    body: [
      "Wagholi is where a lot of us landed because Kharadi filled up. The mistake is treating that as a waiting room for a ‘real’ neighbourhood. I wanted the weekday to finish at the building, not in a car.",
      "The crèche, the grocer and the trail are why we signed. The third room is my mother’s when she visits, not a dumping ground for cartons. Kharadi is eighteen minutes when I need it. Most days I do not.",
      "I am not waiting for the city to come to us. The errands already live downstairs.",
    ],
  },
  {
    slug: "asha-pawar-sambhajinagar",
    person: "Asha Pawar",
    title: "Cidco is where we work. The ground floor is where the week happens",
    category: "Jivah Ghat · Sambhajinagar",
    date: "15 May 2026",
    readTime: "4 min",
    excerpt:
      "A compact home above a pharmacy and a café — sized for a first salary, and for grandparents who still live in the same city.",
    image: pexels("37607665"),
    projectSlug: "jivah-ghat-aurangabad",
    body: [
      "I did not want a far suburb and a story about the future. I work in Cidco. My in-laws are twenty minutes away. The home had to sit in that triangle.",
      "Jivah Ghat puts shops on the street and the residences on a lifted garden. I can send my father for milk without a two-wheeler. That sounds small until you live it.",
      "We took a 2 BHK we can actually furnish. The bus hub is six minutes. First home, same city — that was the requirement.",
    ],
  },
];

export const faqs = [
  {
    q: "How do I know a Jivah project is RERA registered?",
    a: "Every ongoing project lists its MahaRERA number on the project page, in downloads, and on site boards. Upcoming projects are marked as ‘registration underway’ until the number is issued — we do not take bookings before registration.",
  },
  {
    q: "Can I visit before I enquire?",
    a: "Yes. Schedule a site visit from the project page or the Contact section. Weekends are the busiest; weekday mornings are quieter if you want time with the sample apartment.",
  },
  {
    q: "Do you help with home loans?",
    a: "We work with a short list of banks and HFCs so the paperwork is familiar. We do not lock you to a lender. Our homebuyer guide walks through eligibility, EMI and documents in plain language.",
  },
  {
    q: "Are ground-floor shops only for residents?",
    a: "They are sized and leased for residents first. Some frontage may serve the immediate street — that is how a neighbourhood stays alive during the day.",
  },
  {
    q: "Is pet ownership allowed?",
    a: "Yes, with society guidelines that assume pets are part of family life: designated lawns, wash points, and clear waste rules. Breed or size bans are not our starting point.",
  },
  {
    q: "What if I am a first-time buyer?",
    a: "Start with the Homebuyer Guide — buying process, documentation, RERA and the EMI calculator. Then visit. We would rather you arrive with questions than with pressure.",
  },
];

export const values = [
  {
    title: "Stay where you belong",
    body: "Better homes should not require a better city. We build in the places people already call home.",
  },
  {
    title: "Everyday before spectacle",
    body: "A grocer beats a unused ballroom. We spend the budget on the Tuesday, not the brochure.",
  },
  {
    title: "Family is a brief",
    body: "Children, elders, pets and shift workers are not edge cases. They are the people we draw for.",
  },
  {
    title: "Clarity over urgency",
    body: "RERA numbers, timelines and prices are published. If it cannot be said slowly, it should not be said.",
  },
  {
    title: "Vastu-aware planning",
    body: "Orientation, light and ventilation planned for how families actually live — not sticker claims on a brochure.",
  },
  {
    title: "Open space by design",
    body: "Lawns, walkways and play areas are drawn first. We do not fill a site and call the gaps green.",
  },
  {
    title: "Mixed-use downstairs",
    body: "Grocer, pharmacy and clinic on the ground floor — leased to operators who serve residents first.",
  },
  {
    title: "Quality that lasts",
    body: "Structure, waterproofing and common areas built for daily use — occupied buildings keep their value.",
  },
];

export const leaders = [
  {
    name: "Arjun Deshpande",
    role: "Head of Design",
    bio: "Architect. Obsessed with kitchens, shade and the width of a corridor. Holds the line between what looks good in a render and what works in April heat.",
    // 14 Dec: user chose the studio headshot (made from their photos; office version in /images/leadership/leader-office.jpg).
    // Name and role are still the old placeholders until the user gives his real name and title.
    image: "/images/leadership/leader-studio.jpg",
    // 14 Dec: user removed the other two placeholder leaders and asked for a single profile with a quote. Quote drafted from the
    // site's own lines ("built for the Tuesday, not the brochure") - replace with his own words when available.
    quote:
      "We don’t build for the brochure. We build for the Tuesday — the school run, the grocer downstairs, the walk after dinner. If a family can live better without leaving the town they love, we’ve done our job.",
  },
];

export const offices = [
  {
    // 25 Dec: address and numbers supplied by the user (PIN given as "70017"; Shakespeare Sarani is 700017)
    city: "Kolkata",
    name: "Head office & sales",
    address: "27 Shakespeare Sarani, 5th Floor, above Marble Center, Park Circus, Kolkata, West Bengal 700017, India",
    hours: "Mon–Sun · 10:00–7:00",
    phones: ["+91 98310 14031", "+91 90733 54877"],
  },
];

export const locations = [
  {
    slug: "kolkata",
    name: "Kolkata",
    line: "Behala, near New Alipore and Taratala Metro — The Signature, handed over in 2023.",
    image: "/images/projects/the-signature/hero.jpg",
  },
  {
    slug: "dankuni",
    name: "Dankuni",
    line: "Off the Durgapur Expressway in Hooghly — Manor Garden, four towers around a garden.",
    image: "/images/projects/manor-garden/hero.jpg",
  },
  {
    slug: "konnagar",
    name: "Konnagar",
    line: "A river town on G.T. Road, a short train ride from Kolkata — Eco Ganga, ready to move in.",
    image: "/images/projects/eco-ganga/hero.jpg",
  },
  {
    slug: "tamluk",
    name: "Tamluk",
    line: "Purba Medinipur's old district town — Downtown Enclave, homes with shops downstairs.",
    image: "/images/projects/downtown-enclave/hero.jpg",
  },
];

export const whyJivah = [
  {
    n: "01",
    title: "Mixed-use as a daily habit",
    body: "Grocery, pharmacy and services on the ground floor — so errands are a walk, not a drive.",
  },
  {
    n: "02",
    title: "Homes drawn around families",
    body: "A third room that can be a grandparent’s. Play that is visible from the kitchen. Storage that is not an afterthought.",
  },
  {
    n: "03",
    title: "Cities people already love",
    body: "We build in towns people already love — Behala, Dankuni, Konnagar, Tamluk — not as catchments of a metro, but as homes in their own right.",
  },
  {
    n: "04",
    title: "A slower, clearer sale",
    body: "Published RERA, published timelines, a homebuyer guide written for first-time buyers. Urgency is not a strategy.",
  },
];

export const featuredListings = [
  {
    slug: "downtown-enclave",
    n: "01.",
    title: "Garden 3 BHK at Jivah Greens",
    body: "A family residence opening onto the courtyard, with a kitchen that faces the lawn and a third room ready for grandparents.",
    specs: "3 Bed | 2 Bath | 1,240 sq.ft",
    image: "/images/greens.png",
  },
  {
    slug: "manor-garden",
    n: "02.",
    title: "Garden 2 BHK at Manor Garden",
    body: "Cross-ventilated living around a planted inner court — shade first, then the city, in a home sized for first-time buyers.",
    specs: "2 Bed | 2 Bath | 860 sq.ft",
    image: "/images/courtyard.png",
  },
];

export const audiences = [
  {
    n: "01.",
    title: "Buying",
    body: "Skip endless site visits. We help first-time buyers read RERA, size an EMI, and walk a home that is already planned around how families live — grocery downstairs, garden in the middle.",
  },
  {
    n: "02.",
    title: "Selling",
    body: "Moving into a Jivah home often means leaving one behind. We coordinate timelines, documentation and a clear handover so the move is a chapter, not a scramble.",
  },
  {
    n: "03.",
    title: "Investing",
    body: "Emerging cities, finished neighbourhoods, ground-floor retail that actually opens. For investors who want yield next to real occupancy — not a brochure of amenities that never run.",
  },
  {
    n: "04.",
    title: "Leasing",
    body: "Pharmacy, grocer, clinic, café — the mixed-use base is leased to operators who serve residents first. Channel partners and retailers can enquire for available bays.",
  },
];

export const processSteps = [
  {
    title: "Vision & Strategy Session",
    body: "We start with a focused conversation to understand how you live, what you can borrow, and which Jivah neighbourhood fits — then a direct plan, without delay.",
  },
  {
    title: "Targeted Action",
    body: "We use local access to set up site visits, sample apartments and loan introductions, and walk you through RERA, timelines and what is actually included.",
  },
  {
    title: "Close & Live!",
    body: "With documents and handover managed precisely, we get you into your home — grocer downstairs, garden in the middle — so you can truly start living.",
  },
];

export const recentSales = [
  {
    title: "Jivah Greens show apartment",
    body: "The 3 BHK sample is open — a kitchen that faces the garden, and a third room that is not a leftover store.",
    specs: "3 Bed | 2 Bath | 1,240 sq.ft",
    image: u("photo-1600585154526-990dced4db0d"),
  },
  {
    title: "Manor Garden sample home",
    body: "A 2 BHK around the inner court — shade first, then the city, sized for first-time buyers.",
    specs: "2 Bed | 2 Bath | 860 sq.ft",
    image: "/images/courtyard.png",
  },
];

export const testimonials = [
  {
    quote:
      "We did not want to leave Nashik for a ‘better’ address. Jivah Ganges is the first place that felt like the city we already had — only easier.",
    name: "Anaya & Rohan Kulkarni",
    place: "Jivah Ganges, Nashik",
    image: pexels("21319609"),
  },
];

function parseHomeCount(units: string): number {
  const match = units.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

const totalHomes = projects.reduce((total, project) => total + parseHomeCount(project.units), 0);
const handedOverHomes = projects
  .filter((project) => project.status === "completed")
  .reduce((total, project) => total + parseHomeCount(project.units), 0);
const liveProjects = projects.filter((project) => project.status !== "upcoming").length;
const reraRegisteredProjects = projects.filter((project) =>
  /^(HIRA|WBRERA)\//.test(project.rera),
).length;

export const heroMetrics = [
  // 11 Dec: user supplied these four figures ("use these stats")
  { label: "Years of excellence", value: "40", suffix: "+" },
  { label: "Million sq ft delivered", value: "25", suffix: "+" },
  { label: "Happy families", value: "10,000", suffix: "+" },
  { label: "Joint ventures & collaborations", value: "60", suffix: "+" },
] as const;
