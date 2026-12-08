/* Wonderwall prototype — hard-coded content (sticker-poster fields) */
window.WonderwallData = (function () {
  const COLOURS = {
    coral: "#FF5A4D",
    sun: "#FFC93C",
    mint: "#3DDBB0",
    sky: "#6CB8FF",
    lilac: "#B691FF",
    pink: "#FF8DB8",
  };

  const CATEGORIES = [
    { id: "all", label: "All" },
    { id: "people", label: "People" },
    { id: "places", label: "Places" },
    { id: "life", label: "Life" },
    { id: "culture", label: "Culture" },
    { id: "discover", label: "Discover" },
  ];

  const INTEREST_TILES = [
    {
      id: "hidden-makan",
      label: "Hidden makan",
      tagline: "Hawker gems",
      tag: "makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      image: "",
    },
    {
      id: "heritage",
      label: "Heritage",
      tagline: "Shophouse stories",
      tag: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.mint,
      image: "",
    },
    {
      id: "careers-overseas",
      label: "Careers overseas",
      tagline: "Packing up dreams",
      tag: "careers",
      motif: "plane",
      coverColor: COLOURS.sky,
      image: "",
    },
    {
      id: "everyday-heroes",
      label: "Everyday heroes",
      tagline: "Quiet grinders",
      tag: "heroes",
      motif: "hero",
      coverColor: COLOURS.sun,
      image: "",
    },
    {
      id: "singapore-life",
      label: "Singapore life",
      tagline: "Corridor moments",
      tag: "life",
      motif: "hdb",
      coverColor: COLOURS.pink,
      image: "",
    },
    {
      id: "arts-culture",
      label: "Arts and culture",
      tagline: "Stage & streets",
      tag: "arts",
      motif: "masks",
      coverColor: COLOURS.lilac,
      image: "",
    },
  ];

  const PERSONAS = [
    { id: "career-curious", label: "Career-curious" },
    { id: "makan-explorer", label: "Makan explorer" },
    { id: "heritage-fan", label: "Heritage fan" },
  ];

  const TIME_SLICES = [
    { id: 1, label: "Day 1" },
    { id: 7, label: "Day 7" },
    { id: 30, label: "Day 30" },
  ];

  const SERIES = [
    {
      id: "sg-interesting-places",
      title: "Singapore interesting places",
      tension: "National Monuments hiding in plain sight — starting with a temple built without nails.",
      motif: "shophouse",
      coverColor: COLOURS.mint,
      episodeCount: 1,
      episodeIds: ["thian-hock-keng"],
      progressByDay: { 1: 0, 7: 25, 30: 60 },
      image: "assets/photos/thian-hock-keng-main.jpg",
    },
    {
      id: "marketed-vs-lived",
      title: "Marketed vs Lived-In SG",
      tension: "The postcard vs everyday life — both are true.",
      motif: "hdb",
      coverColor: COLOURS.coral,
      episodeCount: 5,
      episodeIds: [
        "postcard-hdb",
        "hawker-tuesday",
        "six-pm-bus",
        "ndp-reunion",
        "garden-city-walk",
      ],
      progressByDay: { 1: 0, 7: 40, 30: 80 },
      image: "",
    },
    {
      id: "overseas-path",
      title: "Working Overseas Edition",
      tension: "Leaving home to find yourself — or lose it?",
      motif: "plane",
      coverColor: COLOURS.sky,
      episodeCount: 2,
      episodeIds: ["tokyo-transfer", "berlin-midnight"],
      progressByDay: { 1: 0, 7: 20, 30: 50 },
      image: "",
    },
    {
      id: "unsung-heroes",
      title: "Our Unsung Heroes",
      tension: "Quiet careers that keep the city humming.",
      motif: "hero",
      coverColor: COLOURS.sun,
      episodeCount: 2,
      episodeIds: ["auntie-mrt", "fishball-queue"],
      progressByDay: { 1: 0, 7: 10, 30: 40 },
      image: "",
    },
  ];

  const STORIES = [
    {
      id: "thian-hock-keng",
      title: "Thian Hock Keng: wishing well, zero nails",
      seriesId: "sg-interesting-places",
      category: "places",
      tags: ["heritage", "life"],
      readTime: "5 min",
      becauseLabel: "Heritage",
      motif: "shophouse",
      coverColor: COLOURS.mint,
      image: "assets/photos/thian-hock-keng-main.jpg",
      youtubeId: "",
      whyItMatters: "Need luck for 2027? This CBD temple has a wishing well — and a timber frame held together without a single nail.",
      friendFrom: null,
      goAreas: [
        { id: "wishing-well", label: "Wishing well at the back" },
        { id: "rooftop-dragons", label: "Swallow-tail roof dragons" },
        { id: "amoy-mural", label: "Yip Yew Chong mural on Amoy St" },
        { id: "telok-ayer-hop", label: "Telok Ayer monument hop" },
      ],
    },
    {
      id: "postcard-hdb",
      title: "Postcard vs the HDB corridor",
      seriesId: "marketed-vs-lived",
      category: "life",
      tags: ["life", "heritage"],
      readTime: "3 min",
      becauseLabel: "Singapore life",
      motif: "hdb",
      coverColor: COLOURS.pink,
      image: "assets/photos/photo-hdb.jpg",
      youtubeId: "",
      whyItMatters: "What we sell abroad vs what we walk past daily.",
      friendFrom: null,
      goAreas: [{ id: "corridor", label: "HDB corridors" }, { id: "void-deck", label: "Void deck chats" }, { id: "postcard", label: "Postcard spots vs real" }, { id: "neighbour", label: "Neighbourhood walks" }],
    },
    {
      id: "hawker-tuesday",
      title: "Hawker icon or Tuesday lunch?",
      seriesId: "marketed-vs-lived",
      category: "places",
      tags: ["makan", "heritage", "life"],
      readTime: "4 min",
      becauseLabel: "Hidden makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      image: "assets/photos/photo-hawker.jpg",
      youtubeId: "",
      whyItMatters: "Same stall, two totally different stories.",
      friendFrom: "Aisha",
      goAreas: [{ id: "lunch-queue", label: "Tuesday lunch queue" }, { id: "hidden-stall", label: "Hidden stall corners" }, { id: "kopi", label: "Kopi after makan" }, { id: "mall-vs-hawker", label: "Mall vs hawker" }],
    },
    {
      id: "six-pm-bus",
      title: "The 6 pm bus stop ritual",
      seriesId: "marketed-vs-lived",
      category: "life",
      tags: ["life"],
      readTime: "2 min",
      becauseLabel: "Singapore life",
      motif: "bus",
      coverColor: COLOURS.sun,
      image: "assets/photos/photo-bus.jpg",
      youtubeId: "",
      whyItMatters: "The quiet choreography of going home.",
      friendFrom: null,
      goAreas: [{ id: "bus-stop", label: "6 pm bus stops" }, { id: "transfer", label: "Interchange transfers" }, { id: "homebound", label: "Homebound routes" }, { id: "evening-light", label: "Evening light" }],
    },
    {
      id: "ndp-reunion",
      title: "Parade vs family reunion",
      seriesId: "marketed-vs-lived",
      category: "culture",
      tags: ["life", "heritage", "arts"],
      readTime: "3 min",
      becauseLabel: "Heritage",
      motif: "masks",
      coverColor: COLOURS.lilac,
      image: "assets/photos/photo-esplanade.jpg",
      youtubeId: "",
      whyItMatters: "Two kinds of pride, one sticky August heat.",
      friendFrom: null,
      goAreas: [{ id: "parade", label: "Parade grounds" }, { id: "family", label: "Family reunion spots" }, { id: "bayfront", label: "Bayfront walk" }, { id: "after-show", label: "After-show makan" }],
    },
    {
      id: "garden-city-walk",
      title: "Garden City you walk past",
      seriesId: "marketed-vs-lived",
      category: "discover",
      tags: ["life", "heritage"],
      readTime: "3 min",
      becauseLabel: "Singapore life",
      motif: "hdb",
      coverColor: COLOURS.mint,
      image: "assets/photos/photo-hdb.jpg",
      youtubeId: "",
      whyItMatters: "Green is everywhere — until you stop noticing.",
      friendFrom: null,
      goAreas: [{ id: "park-connector", label: "Park connectors" }, { id: "shade-trees", label: "Shade tree stretches" }, { id: "overlooked-green", label: "Overlooked green" }, { id: "morning-jog", label: "Morning jog paths" }],
    },
    {
      id: "tokyo-transfer",
      title: "Packed for Tokyo, miss kopi",
      seriesId: "overseas-path",
      category: "people",
      tags: ["careers", "life"],
      readTime: "5 min",
      becauseLabel: "Careers overseas",
      motif: "plane",
      coverColor: COLOURS.sky,
      image: "assets/photos/photo-selfie-cafe.jpg",
      youtubeId: "",
      whyItMatters: "The job looked perfect. The homesick part didn't.",
      friendFrom: null,
      goAreas: [{ id: "airport", label: "Changi send-offs" }, { id: "kopi-miss", label: "Kopi you’ll miss" }, { id: "career-talk", label: "Career chat corners" }, { id: "homesick", label: "Homesick hangouts" }],
    },
    {
      id: "berlin-midnight",
      title: "Midnight Berlin, 2 pm Tampines",
      seriesId: "overseas-path",
      category: "people",
      tags: ["careers"],
      readTime: "4 min",
      becauseLabel: "Careers overseas",
      motif: "plane",
      coverColor: COLOURS.lilac,
      image: "assets/photos/photo-selfie-cafe.jpg",
      youtubeId: "",
      whyItMatters: "Time zones don't care about your group chat.",
      friendFrom: null,
      goAreas: [{ id: "time-zones", label: "Late-night calls" }, { id: "tampines", label: "Tampines daytime" }, { id: "expat-cafes", label: "Expat café vibes" }, { id: "group-chat", label: "Group chat meetups" }],
    },
    {
      id: "auntie-mrt",
      title: "Auntie on the cleaner shift",
      seriesId: "unsung-heroes",
      category: "people",
      tags: ["heroes", "life"],
      readTime: "3 min",
      becauseLabel: "Everyday heroes",
      motif: "hero",
      coverColor: COLOURS.sun,
      image: "assets/photos/photo-bus.jpg",
      youtubeId: "",
      whyItMatters: "The city looks polished because someone stayed late.",
      friendFrom: null,
      goAreas: [{ id: "mrt-nights", label: "Late MRT platforms" }, { id: "cleaners", label: "Behind-the-scenes paths" }, { id: "shift-change", label: "Shift-change corners" }, { id: "quiet-heroes", label: "Quiet hero spots" }],
    },
    {
      id: "fishball-queue",
      title: "Uncle Lim's never-lie queue",
      seriesId: "unsung-heroes",
      category: "places",
      tags: ["makan", "heroes"],
      readTime: "2 min",
      becauseLabel: "Hidden makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      image: "assets/photos/photo-hawker.jpg",
      youtubeId: "",
      whyItMatters: "Thirty years of broth, zero Instagram filters.",
      friendFrom: null,
      goAreas: [{ id: "albert", label: "Albert Centre queue" }, { id: "broth", label: "Broth counter" }, { id: "uncle-lim", label: "Uncle Lim’s table" }, { id: "after-queue", label: "After-queue stroll" }],
    },
    {
      id: "fort-canning-box",
      title: "Battle Box under Fort Canning",
      seriesId: "marketed-vs-lived",
      category: "culture",
      tags: ["heritage"],
      readTime: "4 min",
      becauseLabel: "Heritage",
      motif: "shophouse",
      coverColor: COLOURS.mint,
      image: "assets/photos/photo-fort.jpg",
      youtubeId: "",
      whyItMatters: "War history sitting under a park you jog through.",
      friendFrom: null,
      goAreas: [{ id: "battle-box", label: "Battle Box entrance" }, { id: "fort-hill", label: "Fort Canning hill" }, { id: "spice-garden", label: "Spice garden edge" }, { id: "history-walk", label: "History walk stops" }],
    },
    {
      id: "esplanade-cenotaph",
      title: "Cenotaph nobody stops to read",
      seriesId: "marketed-vs-lived",
      category: "culture",
      tags: ["heritage", "arts"],
      readTime: "2 min",
      becauseLabel: "Heritage",
      motif: "shophouse",
      coverColor: COLOURS.sky,
      image: "assets/photos/photo-esplanade.jpg",
      youtubeId: "",
      whyItMatters: "A quiet stone between selfie spots.",
      friendFrom: null,
      goAreas: [{ id: "cenotaph", label: "Cenotaph pause" }, { id: "esplanade", label: "Esplanade Park" }, { id: "bay-edge", label: "Bay edge walk" }, { id: "quiet-stone", label: "Quiet stone reading" }],
    },
    {
      id: "arts-house-night",
      title: "Arts House loud after dark",
      seriesId: "overseas-path",
      category: "discover",
      tags: ["arts", "culture"],
      readTime: "3 min",
      becauseLabel: "Arts and culture",
      motif: "masks",
      coverColor: COLOURS.lilac,
      image: "assets/photos/photo-esplanade.jpg",
      youtubeId: "",
      whyItMatters: "Culture isn't only for tourism boards.",
      friendFrom: null,
      goAreas: [{ id: "arts-house", label: "Arts House foyer" }, { id: "after-dark", label: "After-dark shows" }, { id: "riverfront", label: "Riverfront after" }, { id: "indie-stage", label: "Indie stage nights" }],
    },
  ];

  const FEED_ORDERS = {
    "career-curious": {
      1: [
        "thian-hock-keng",
        "postcard-hdb",
        "hawker-tuesday",
        "six-pm-bus",
        "tokyo-transfer",
        "auntie-mrt",
        "fishball-queue",
        "garden-city-walk",
        "berlin-midnight",
        "ndp-reunion",
        "fort-canning-box",
        "esplanade-cenotaph",
        "arts-house-night",
      ],
      7: [
        "tokyo-transfer",
        "berlin-midnight",
        "auntie-mrt",
        "thian-hock-keng",
        "postcard-hdb",
        "six-pm-bus",
        "hawker-tuesday",
        "arts-house-night",
        "fishball-queue",
        "garden-city-walk",
        "ndp-reunion",
        "fort-canning-box",
        "esplanade-cenotaph",
      ],
      30: [
        "berlin-midnight",
        "tokyo-transfer",
        "auntie-mrt",
        "arts-house-night",
        "thian-hock-keng",
        "postcard-hdb",
        "six-pm-bus",
        "ndp-reunion",
        "garden-city-walk",
        "hawker-tuesday",
        "fishball-queue",
        "fort-canning-box",
        "esplanade-cenotaph",
      ],
    },
    "makan-explorer": {
      1: [
        "thian-hock-keng",
        "hawker-tuesday",
        "fishball-queue",
        "postcard-hdb",
        "six-pm-bus",
        "garden-city-walk",
        "auntie-mrt",
        "tokyo-transfer",
        "ndp-reunion",
        "fort-canning-box",
        "berlin-midnight",
        "esplanade-cenotaph",
        "arts-house-night",
      ],
      7: [
        "fishball-queue",
        "hawker-tuesday",
        "thian-hock-keng",
        "garden-city-walk",
        "six-pm-bus",
        "postcard-hdb",
        "auntie-mrt",
        "ndp-reunion",
        "tokyo-transfer",
        "arts-house-night",
        "fort-canning-box",
        "berlin-midnight",
        "esplanade-cenotaph",
      ],
      30: [
        "fishball-queue",
        "hawker-tuesday",
        "auntie-mrt",
        "thian-hock-keng",
        "six-pm-bus",
        "garden-city-walk",
        "ndp-reunion",
        "postcard-hdb",
        "arts-house-night",
        "tokyo-transfer",
        "fort-canning-box",
        "esplanade-cenotaph",
        "berlin-midnight",
      ],
    },
    "heritage-fan": {
      1: [
        "thian-hock-keng",
        "fort-canning-box",
        "esplanade-cenotaph",
        "postcard-hdb",
        "hawker-tuesday",
        "ndp-reunion",
        "garden-city-walk",
        "six-pm-bus",
        "arts-house-night",
        "auntie-mrt",
        "fishball-queue",
        "tokyo-transfer",
        "berlin-midnight",
      ],
      7: [
        "thian-hock-keng",
        "fort-canning-box",
        "ndp-reunion",
        "esplanade-cenotaph",
        "hawker-tuesday",
        "garden-city-walk",
        "postcard-hdb",
        "arts-house-night",
        "six-pm-bus",
        "auntie-mrt",
        "fishball-queue",
        "tokyo-transfer",
        "berlin-midnight",
      ],
      30: [
        "esplanade-cenotaph",
        "thian-hock-keng",
        "fort-canning-box",
        "ndp-reunion",
        "arts-house-night",
        "hawker-tuesday",
        "garden-city-walk",
        "postcard-hdb",
        "six-pm-bus",
        "auntie-mrt",
        "fishball-queue",
        "tokyo-transfer",
        "berlin-midnight",
      ],
    },
  };

  const INTEREST_BARS = {
    "career-curious": {
      1: { careers: 35, life: 45, makan: 40, heritage: 30, heroes: 25, arts: 20 },
      7: { careers: 75, life: 55, makan: 35, heritage: 30, heroes: 50, arts: 40 },
      30: { careers: 90, life: 60, makan: 30, heritage: 35, heroes: 65, arts: 55 },
    },
    "makan-explorer": {
      1: { makan: 70, life: 40, heritage: 35, careers: 20, heroes: 30, arts: 15 },
      7: { makan: 85, life: 55, heritage: 40, careers: 25, heroes: 45, arts: 25 },
      30: { makan: 95, life: 65, heritage: 45, careers: 25, heroes: 55, arts: 30 },
    },
    "heritage-fan": {
      1: { heritage: 70, arts: 40, life: 35, makan: 30, careers: 15, heroes: 25 },
      7: { heritage: 85, arts: 55, life: 45, makan: 40, careers: 20, heroes: 30 },
      30: { heritage: 95, arts: 70, life: 50, makan: 40, careers: 25, heroes: 35 },
    },
  };

  const SHARE_MESSAGES = [
    "Found this on Wonderwall and thought of you: {story}. 2 minutes, worth it 👉 {link}",
    "Okay this one hit close to home. {story} Tell me if you agree 👉 {link}",
    "Bet you didn't know this about Singapore. {story} 👉 {link}",
    "Saving this for our next makan trip: {story} 👉 {link}",
    "This made me laugh and think at the same time. {story} 👉 {link}",
    "Send this to someone who needs to see it today: {story} 👉 {link}",
    "Quick one for the group chat: {story}. Which one are you? 👉 {link}",
    "Didn't expect to learn this about our own country. {story} 👉 {link}",
    "You and I have talked about this before. Wonderwall made a whole story on it: {story} 👉 {link}",
    "Your turn to pick the next one after reading this: {story} 👉 {link}",
  ];

  /** Hard-coded end-of-story next steps: 2 same-series + 1 other (best-effort for short series) */
  const NEXT_STEPS = {
    "thian-hock-keng": ["fort-canning-box", "esplanade-cenotaph", "postcard-hdb"],
    "postcard-hdb": ["hawker-tuesday", "six-pm-bus", "tokyo-transfer"],
    "hawker-tuesday": ["postcard-hdb", "ndp-reunion", "fishball-queue"],
    "six-pm-bus": ["garden-city-walk", "postcard-hdb", "berlin-midnight"],
    "ndp-reunion": ["hawker-tuesday", "garden-city-walk", "auntie-mrt"],
    "garden-city-walk": ["postcard-hdb", "six-pm-bus", "tokyo-transfer"],
    "tokyo-transfer": ["berlin-midnight", "postcard-hdb", "auntie-mrt"],
    "berlin-midnight": ["tokyo-transfer", "hawker-tuesday", "fishball-queue"],
    "auntie-mrt": ["fishball-queue", "six-pm-bus", "tokyo-transfer"],
    "fishball-queue": ["auntie-mrt", "hawker-tuesday", "berlin-midnight"],
    "fort-canning-box": ["thian-hock-keng", "garden-city-walk", "auntie-mrt"],
    "esplanade-cenotaph": ["thian-hock-keng", "ndp-reunion", "six-pm-bus"],
    "arts-house-night": ["berlin-midnight", "tokyo-transfer", "postcard-hdb"],
  };

  function getShareLink(storyId) {
    return "https://wonderwall.sg/story/" + storyId;
  }

  function fillShareMessage(template, storyTitle, storyId) {
    return String(template)
      .replace(/\{story\}/g, storyTitle)
      .replace(/\{link\}/g, getShareLink(storyId));
  }

  function getNextSteps(storyId) {
    var ids = NEXT_STEPS[storyId] || [];
    return ids.map(getStoryById).filter(Boolean);
  }

  const GREETINGS = {
    morning: "Morning — what's pulling you in?",
    afternoon: "Hey — ready for a quick scroll?",
    evening: "Evening — one story before bed?",
  };

  /** Episode bodies — sections: text | quote | image */
  const STORY_CONTENT = {
    "thian-hock-keng": {
      episode: 1,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "Need a little extra luck for your 2027 resolutions? Forget the vision board. Tucked near the back of Thian Hock Keng in Telok Ayer is a wishing well — ring the bell gently, make your wish, toss a coin, and hope Lady Luck clocks in for the year ahead.",
        },
        {
          type: "quote",
          text: "I struggle to assemble IKEA furniture. They built this temple without a single nail.",
          colour: "#3DDBB0",
        },
        {
          type: "image",
          motif: "shophouse",
          colour: "#3DDBB0",
          caption: "Temple of Heavenly Happiness — still active in the CBD.",
          image: "assets/photos/thian-hock-keng-supplement.jpg",
        },
        {
          type: "text",
          text: "Singapore’s oldest Hokkien temple (天福宫, Temple of Heavenly Happiness) was built from 1839–1842 at 158 Telok Ayer Street and gazetted as a National Monument in 1973. Step through the entrance and the CBD rush falls away — elaborate rooftops framed by glass towers, almost two centuries of Singapore in one glance.",
        },
        {
          type: "quote",
          text: "This street once hugged the sea. Immigrants thanked Mazu here for surviving the voyage.",
          colour: "#FFC93C",
        },
        {
          type: "text",
          text: "Before reclamation, Telok Ayer Bay was the landing. A small prayer house to Mazu, Goddess of the Sea, grew into a full temple with craftsmen and timber from Fujian — joined by traditional joinery, not nails. The 1998–2000 restoration even earned a UNESCO Asia-Pacific honourable mention.",
        },
        {
          type: "text",
          text: "It was never only worship. The Hokkien Huay Kuan began here; newcomers found lodging, work, welfare, and later Chong Hock Girls’ School (today Chongfu Primary). Look up for swallow-tail roofs and jian nian dragons, check the emperor’s plaque (波靖南溟), then walk the Amoy Street mural — and hop to neighbouring monuments while you’re here.",
        },
      ],
      goDeeper:
        "Thian Hock Keng is free, open daily 7am–5pm (last entry 4.45pm), nearest MRT Telok Ayer. One of Singapore’s first eight National Monuments — and still an active temple, so mind the sacred spaces when you photograph.",
    },
    "postcard-hdb": {
      episode: 1,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "The tourism board loves Marina Bay at golden hour. Your auntie loves the corridor where she dries laundry and catches the neighbour’s gossip.",
        },
        {
          type: "quote",
          text: "Both Singapores are real. We just pretend only one is photogenic.",
          colour: "#FFC93C",
        },
        {
          type: "image",
          motif: "hdb",
          colour: "#FF8DB8",
          caption: "Corridor light hits different at 7pm.",
          image: "assets/photos/photo-hdb.jpg",
        },
        {
          type: "text",
          text: "Jia Wei, 27, says he posts skyline shots for friends overseas — then walks home past void-deck uncles playing chess. “Same postal code. Different brochure.”",
        },
        {
          type: "quote",
          text: "The postcard sells the dream. The corridor is where we actually live.",
          colour: "#3DDBB0",
        },
        {
          type: "text",
          text: "Wonderwall’s take: stop picking a side. Hold both frames. Laugh a little when they clash.",
        },
      ],
      goDeeper:
        "Tourism boards sell aspiration. Lived space sells belonging. Singapore does both at once — which is why the tension feels so familiar. Fake stats for the prototype: 7 in 10 young adults say they show guests Marina Bay first, then the kopitiam downstairs.",
    },
    "hawker-tuesday": {
      episode: 2,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "On Instagram, the hawker centre is heritage jewellery. On a humid Tuesday at 12:40pm, it’s a tray, a queue, and someone asking if you want more chilli.",
        },
        {
          type: "quote",
          text: "Heritage tastes better when you’re actually hungry.",
          colour: "#FF5A4D",
        },
        {
          type: "image",
          motif: "noodle",
          colour: "#FF5A4D",
          caption: "Steam > filter. Always.",
          image: "assets/photos/photo-hawker.jpg",
        },
        {
          type: "text",
          text: "Aisha sent this episode because her group chat argued for a week: is Maxwell a “must-visit” or just lunch? Spoiler — it can be both without a press release.",
        },
        {
          type: "quote",
          text: "If the uncle remembers your order, that’s UNESCO enough for me.",
          colour: "#FFC93C",
        },
        {
          type: "text",
          text: "Try this: next makan, notice one ritual that isn’t in any guide — the tissue packet claim, the shared tissue box, the auntie who waves you to a seat.",
        },
      ],
      goDeeper:
        "Hawker culture sits in a weird sweet spot: national brand and weekday logistics. When we only talk about it as heritage, we forget the Tuesday lunch crowd keeping stalls alive. Made-up voice: “I don’t come for the mural. I come because the fishball still slaps.”",
    },
    "six-pm-bus": {
      episode: 3,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "The 6pm bus stop is Singapore’s unofficial flash mob: earphones in, eyes on the arrival board, bags hugging knees.",
        },
        {
          type: "quote",
          text: "Nobody talks. Everyone understands.",
          colour: "#FFC93C",
        },
        {
          type: "text",
          text: "Short take for the prototype: this ritual is how the city exhales. Fake quote from “Rina, 24”: “If my bus is late, I know half of Tampines feels it too.”",
        },
      ],
      goDeeper: "Commuting is shared choreography — boring until you really look.",
    },
    "ndp-reunion": {
      episode: 4,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "One August night is fireworks and flypasts. Another is cousins arguing over who brings the otak.",
        },
        {
          type: "quote",
          text: "Pride can look like a parade — or a packed living room.",
          colour: "#B691FF",
        },
        {
          type: "text",
          text: "Prototype note: both versions count. Pick your seat, pack tissues either way.",
        },
      ],
      goDeeper: "National spectacle and family logistics share the same calendar square.",
    },
    "garden-city-walk": {
      episode: 5,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "We brand ourselves Garden City, then walk past the same rain tree without looking up.",
        },
        {
          type: "quote",
          text: "Green is everywhere — until you stop noticing.",
          colour: "#3DDBB0",
        },
        {
          type: "text",
          text: "Try a one-block walk with your phone in your pocket. Fake tip: count three plants you can’t name. That’s the point.",
        },
      ],
      goDeeper: "The brand works when the daily walk still surprises you.",
    },
    "tokyo-transfer": {
      episode: 1,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "The offer looked perfect on LinkedIn. The first week in Tokyo, Jia Wei still googled ‘where to find kopi o’ at 11pm.",
        },
        {
          type: "quote",
          text: "Homesick isn’t failure. It’s proof you had a home.",
          colour: "#6CB8FF",
        },
        {
          type: "text",
          text: "Short overseas edition: career growth and craving toast bread can coexist. This copy is fake and here to show the layout.",
        },
      ],
      goDeeper: "Leaving doesn’t erase the taste memory of home.",
    },
    "berlin-midnight": {
      episode: 2,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "It’s midnight in Berlin when the family WhatsApp lights up with lunch photos from Tampines.",
        },
        {
          type: "quote",
          text: "Time zones don’t care about your group chat.",
          colour: "#B691FF",
        },
        {
          type: "text",
          text: "Prototype voice: “I reply with voice notes so they hear I’m okay — even when I’m half-asleep.”",
        },
      ],
      goDeeper: "Distance is measured in hours, not kilometres.",
    },
    "auntie-mrt": {
      episode: 1,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "Before the first train, someone is already wiping the station you rush through.",
        },
        {
          type: "quote",
          text: "The city looks polished because someone stayed late.",
          colour: "#FFC93C",
        },
        {
          type: "text",
          text: "Fake profile for layout: Auntie Siti has done the cleaner shift for 11 years. She likes quiet platforms and strong tea.",
        },
      ],
      goDeeper: "Extraordinary careers sometimes wear ordinary uniforms.",
    },
    "fishball-queue": {
      episode: 2,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "Uncle Lim’s queue never lies — if it’s long, the broth is singing.",
        },
        {
          type: "quote",
          text: "Thirty years of soup. Zero Instagram filters.",
          colour: "#FF5A4D",
        },
        {
          type: "text",
          text: "Short hero story for the prototype: skill, consistency, and a ladle that could write memoirs.",
        },
      ],
      goDeeper: "Craft is a career even when nobody calls it one.",
    },
    "fort-canning-box": {
      episode: 0,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "Under the park you jog through, a bunker still holds wartime decisions. Fake copy for tappable layout.",
        },
        {
          type: "quote",
          text: "History isn’t only in textbooks — sometimes it’s under your Nike run.",
          colour: "#3DDBB0",
        },
      ],
      goDeeper: "Bonus story — not part of the main five-episode arc.",
    },
    "esplanade-cenotaph": {
      episode: 0,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "Between selfie spots sits a stone most people walk past. Prototype filler with a Singapore hush.",
        },
        {
          type: "quote",
          text: "Quiet monuments still ask to be read.",
          colour: "#6CB8FF",
        },
      ],
      goDeeper: "Bonus heritage bite for the feed.",
    },
    "arts-house-night": {
      episode: 0,
      youtubeId: "",
      sections: [
        {
          type: "text",
          text: "After dark, the Arts House gets loud in the best way. Short fake copy to keep every card openable.",
        },
        {
          type: "quote",
          text: "Culture isn’t only for tourism boards.",
          colour: "#B691FF",
        },
      ],
      goDeeper: "Bonus arts note for Discover.",
    },
  };

  function getStoryById(id) {
    var base = STORIES.find(function (s) {
      return s.id === id;
    });
    if (!base) return null;
    var extra = STORY_CONTENT[id] || {
      episode: 0,
      sections: [
        {
          type: "text",
          text: "Prototype story body coming soon.",
        },
      ],
      goDeeper: "More context later.",
      youtubeId: "",
    };
    return Object.assign({}, base, extra, {
      youtubeId: extra.youtubeId != null ? extra.youtubeId : base.youtubeId,
    });
  }

  function getSeriesById(id) {
    return SERIES.find(function (s) {
      return s.id === id;
    });
  }

  function getSeriesEpisodes(seriesId) {
    var series = getSeriesById(seriesId);
    if (!series || !series.episodeIds) return [];
    return series.episodeIds.map(getStoryById).filter(Boolean);
  }

  function getFeedOrder(personaId, day, interestTags) {
    var persona = FEED_ORDERS[personaId] || FEED_ORDERS["career-curious"];
    var order = (persona[day] || persona[1]).slice();
    var tags = interestTags || [];

    if (tags.length) {
      var boosted = [];
      var rest = [];
      order.forEach(function (id) {
        var story = getStoryById(id);
        if (!story) return;
        var match = story.tags.some(function (t) {
          return tags.indexOf(t) !== -1;
        });
        if (match) boosted.push(id);
        else rest.push(id);
      });
      order = boosted.concat(rest);
    }

    return order.map(getStoryById).filter(Boolean);
  }

  function getInterestBars(personaId, day) {
    var byPersona = INTEREST_BARS[personaId] || INTEREST_BARS["career-curious"];
    return byPersona[day] || byPersona[1];
  }

  /** Simulated “you are here” — SMU / City Hall (Explore) */
  const MAP_USER = { lat: 1.2966, lng: 103.8502, label: "You are here" };

  /** My map starts at East Coast Park */
  const MY_MAP_CENTER = {
    lat: 1.301,
    lng: 103.9123,
    label: "You are here · East Coast Park",
  };

  const MAP_FILTERS = [
    { id: "makan", label: "Great Makan in Hidden Spots" },
    { id: "heritage", label: "Heritage and Monuments" },
  ];

  /**
   * Seeded personal pins near East Coast Park — My map only (not Explore).
   */
  const MY_MAP_SEED_PINS = [
    {
      id: "ecp-area-c-stretch",
      filter: "heritage",
      motif: "bus",
      coverColor: COLOURS.mint,
      placeName: "East Coast Park Area C",
      title: "Park stretch for a slow sunset walk",
      lat: 1.3012,
      lng: 103.9141,
      preferredBy: [],
      image: "assets/photos/photo-esplanade.jpg",
      personalOnly: true,
      seedStatus: "been",
    },
    {
      id: "ecp-lagoon-food-village",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      placeName: "East Coast Lagoon Food Village",
      title: "Lagoon makan after the park loop",
      lat: 1.3069,
      lng: 103.9318,
      preferredBy: [],
      image: "assets/photos/photo-hawker.jpg",
      personalOnly: true,
      seedStatus: "want",
    },
    {
      id: "ecp-bedok-jetty",
      filter: "heritage",
      motif: "bus",
      coverColor: COLOURS.sky,
      placeName: "Bedok Jetty",
      title: "Coastal walk out to the jetty tip",
      lat: 1.3164,
      lng: 103.9462,
      preferredBy: [],
      image: "assets/photos/photo-bus.jpg",
      personalOnly: true,
      seedStatus: "been",
    },
  ];

  /**
   * Map pins — Explore / Wonderwall.
   * preferredBy: personas that treat this pin as “For you”.
   */
  const MAP_PINS = [
    {
      id: "albert-fishball",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      placeName: "Uncle Lim's at Albert Centre",
      title: "Uncle Lim's fishball noodles: the queue that never lies",
      lat: 1.3009,
      lng: 103.854,
      preferredBy: ["makan-explorer"],
      image: "assets/photos/photo-hawker.jpg",
    },
    {
      id: "ojeje-raffles",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.sun,
      placeName: "Ojeje, Raffles City",
      title: "Ojeje after class: the mall makan that feels like a secret",
      lat: 1.2937,
      lng: 103.853,
      preferredBy: ["makan-explorer"],
      image: "assets/photos/photo-hawker.jpg",
    },
    {
      id: "civilian-war-memorial",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.mint,
      placeName: "Civilian War Memorial",
      title: "Four pillars, one quiet pause in the CBD rush",
      lat: 1.2917,
      lng: 103.8564,
      preferredBy: ["heritage-fan"],
      image: "assets/photos/photo-esplanade.jpg",
    },
    {
      id: "cenotaph-esplanade",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.sky,
      placeName: "Cenotaph, Esplanade Park",
      title: "The Cenotaph nobody stops to read",
      lat: 1.2899,
      lng: 103.8553,
      preferredBy: ["heritage-fan"],
      image: "assets/photos/photo-esplanade.jpg",
    },
    {
      id: "lim-bo-seng",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.lilac,
      placeName: "Lim Bo Seng Memorial",
      title: "Lim Bo Seng Memorial: courage between the trees",
      lat: 1.2896,
      lng: 103.8546,
      preferredBy: ["heritage-fan"],
      image: "assets/photos/photo-hdb.jpg",
    },
    {
      id: "battle-box",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.pink,
      placeName: "Battle Box, Fort Canning",
      title: "Battle Box secrets under Fort Canning",
      lat: 1.2943,
      lng: 103.845,
      preferredBy: ["heritage-fan", "career-curious"],
      image: "assets/photos/photo-fort.jpg",
    },
  ];

  function haversineKm(aLat, aLng, bLat, bLng) {
    var toRad = Math.PI / 180;
    var dLat = (bLat - aLat) * toRad;
    var dLng = (bLng - aLng) * toRad;
    var lat1 = aLat * toRad;
    var lat2 = bLat * toRad;
    var h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  function formatDistance(km) {
    if (km < 1) return Math.round(km * 1000) + " m";
    return km.toFixed(1) + " km";
  }

  /** Community-suggested places (shown when “include community” is on) */
  const COMMUNITY_PINS = [
    {
      id: "comm-bugis-alley",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.mint,
      placeName: "Back-alley kopi near Bugis",
      title: "Uncle’s 6am kopi that students swear by",
      lat: 1.3002,
      lng: 103.8555,
      source: "community",
      suggestedBy: "Rafi",
      upvotes: 42,
      image: "",
    },
    {
      id: "comm-bras-basah",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.sun,
      placeName: "Hidden wanton stall, Bras Basah",
      title: "Wanton soup behind the bookstore",
      lat: 1.2969,
      lng: 103.8521,
      source: "community",
      suggestedBy: "Mei Ling",
      upvotes: 28,
      image: "",
    },
    {
      id: "comm-arab-street",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      placeName: "Late-night murtabak cart",
      title: "Murtabak after 11 — only if you know",
      lat: 1.3021,
      lng: 103.8592,
      source: "community",
      suggestedBy: "Danial",
      upvotes: 61,
      image: "",
    },
    {
      id: "comm-fort-canning-edge",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.lilac,
      placeName: "Spice garden overlook",
      title: "Quiet bench above the Battle Box crowd",
      lat: 1.2951,
      lng: 103.8472,
      source: "community",
      suggestedBy: "You",
      upvotes: 19,
      contributedByYou: true,
      image: "",
    },
    {
      id: "comm-national-museum-side",
      filter: "heritage",
      motif: "masks",
      coverColor: COLOURS.sky,
      placeName: "Museum side path mural",
      title: "Mural lane nobody queues for photos",
      lat: 1.2964,
      lng: 103.8486,
      source: "community",
      suggestedBy: "Priya",
      upvotes: 35,
      image: "",
    },
    {
      id: "comm-city-hall-underpass",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.pink,
      placeName: "City Hall underpass tiles",
      title: "The tiled tunnel that still feels 1980s",
      lat: 1.2932,
      lng: 103.8528,
      source: "community",
      suggestedBy: "Kai",
      upvotes: 22,
      image: "",
    },
    {
      id: "comm-peninsula-plaza",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.mint,
      placeName: "Peninsula Plaza level B1",
      title: "Burmese lunch that locals clock in for",
      lat: 1.2924,
      lng: 103.8511,
      source: "community",
      suggestedBy: "Thiri",
      upvotes: 47,
      image: "",
    },
    {
      id: "comm-armenian-church",
      filter: "heritage",
      motif: "masks",
      coverColor: COLOURS.sun,
      placeName: "Armenian Church lawn",
      title: "Shade + silence two minutes from Orchard buses",
      lat: 1.293,
      lng: 103.8494,
      source: "community",
      suggestedBy: "Sofia",
      upvotes: 31,
      image: "",
    },
  ];

  function enrichPin(p, personaId) {
    var km = haversineKm(MAP_USER.lat, MAP_USER.lng, p.lat, p.lng);
    var isCommunity = p.source === "community";
    return Object.assign({}, p, {
      source: isCommunity ? "community" : "wonderwall",
      distanceKm: km,
      distanceLabel: formatDistance(km),
      forYou: !isCommunity && (p.preferredBy || []).indexOf(personaId) !== -1,
    });
  }

  function pinMatchesFilters(p, filters) {
    if (!filters || !filters.length) return true;
    return filters.indexOf(p.filter) !== -1;
  }

  function getMapPins(personaId, filterIdOrList, opts) {
    var filters = Array.isArray(filterIdOrList)
      ? filterIdOrList
      : !filterIdOrList || filterIdOrList === "all"
        ? []
        : [filterIdOrList];
    var includeCommunity = opts && opts.includeCommunity;
    var ww = MAP_PINS.filter(function (p) {
      return pinMatchesFilters(p, filters);
    }).map(function (p) {
      return enrichPin(p, personaId);
    });

    ww.sort(function (a, b) {
      if (a.forYou !== b.forYou) return a.forYou ? -1 : 1;
      return a.distanceKm - b.distanceKm;
    });

    if (!includeCommunity) return ww;

    var community = COMMUNITY_PINS.filter(function (p) {
      return pinMatchesFilters(p, filters);
    }).map(function (p) {
      return enrichPin(p, personaId);
    });
    community.sort(function (a, b) {
      return a.distanceKm - b.distanceKm;
    });

    return ww.concat(community);
  }

  function getMapPinById(id) {
    return (
      MAP_PINS.find(function (p) {
        return p.id === id;
      }) ||
      MY_MAP_SEED_PINS.find(function (p) {
        return p.id === id;
      }) ||
      COMMUNITY_PINS.find(function (p) {
        return p.id === id;
      }) ||
      null
    );
  }

  function getAllPlaces() {
    return MAP_PINS.map(function (p) {
      return enrichPin(Object.assign({ source: "wonderwall" }, p), null);
    })
      .concat(
        MY_MAP_SEED_PINS.map(function (p) {
          return enrichPin(
            Object.assign({ source: "wonderwall", personalOnly: true }, p),
            null
          );
        })
      )
      .concat(
        COMMUNITY_PINS.map(function (p) {
          return enrichPin(p, null);
        })
      );
  }

  function getMyMapSeedPins() {
    return MY_MAP_SEED_PINS.map(function (p) {
      return enrichPin(
        Object.assign({ source: "wonderwall", personalOnly: true }, p),
        null
      );
    });
  }

  function getMyMapSeedDefaults() {
    var out = {};
    MY_MAP_SEED_PINS.forEach(function (p) {
      out[p.id] = p.seedStatus || "want";
    });
    return out;
  }

  /** Gamification — explorer levels */
  const EXPLORER_LEVELS = [
    { level: 1, title: "Neighbourhood Newbie", minXp: 0 },
    { level: 2, title: "Block Explorer", minXp: 50 },
    { level: 3, title: "District Scout", minXp: 120 },
    { level: 4, title: "Island Rover", minXp: 220 },
    { level: 5, title: "SG Pathfinder", minXp: 350 },
  ];

  const BADGES = [
    {
      id: "location-adder",
      title: "Pin planter",
      desc: "Mark 3 places as been or want-to-go",
      icon: "⌖",
    },
    {
      id: "reviewer",
      title: "Local reviewer",
      desc: "Leave a visit note or tip on a map pin",
      icon: "✎",
    },
    {
      id: "map-contributor",
      title: "Link dropper",
      desc: "Import or export places with Google Maps",
      icon: "↗",
    },
    {
      id: "story-tip",
      title: "Story scout",
      desc: "Add useful map info tied to a Wonderwall story",
      icon: "◎",
    },
  ];

  const MERCH_ITEMS = [
    {
      id: "tee",
      title: "Wonderwall tee",
      xp: 400,
      image: "assets/merch/merch-tee.jpg",
    },
    {
      id: "mug",
      title: "Wonderwall mug",
      xp: 250,
      image: "assets/merch/merch-mug.jpg",
    },
    {
      id: "tote",
      title: "Wonderwall tote",
      xp: 320,
      image: "assets/merch/merch-tote.jpg",
    },
  ];

  const GO_TOGETHER_AREAS = [
    { id: "makan", label: "Makan" },
    { id: "heritage", label: "Heritage" },
    { id: "green", label: "Green corners" },
    { id: "nightlife", label: "After dark" },
    { id: "hidden", label: "Hidden gems" },
  ];

  const IG_DEMO_PLACES = [
    {
      id: "ig-tanjong-pagar",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.coral,
      placeName: "Tanjong Pagar Road kopitiam",
      title: "From Instagram — charcoal toast corner",
      address: "48 Tanjong Pagar Rd",
      lat: 1.2768,
      lng: 103.8454,
      story:
        "AI read the reel: morning toast, marble tables, and a queue that moves by 9am.",
      image: "assets/photos/photo-hawker.jpg",
    },
    {
      id: "ig-katong",
      filter: "heritage",
      motif: "shophouse",
      coverColor: COLOURS.pink,
      placeName: "Katong shophouse stretch",
      title: "From Instagram — pastel façades after rain",
      address: "Joo Chiat Rd near Everitt",
      lat: 1.3048,
      lng: 103.9032,
      story: "AI pulled the caption: soft light, Peranakan tiles, and a quiet walk.",
      image: "assets/photos/photo-hdb.jpg",
    },
    {
      id: "ig-rochor",
      filter: "makan",
      motif: "noodle",
      coverColor: COLOURS.sun,
      placeName: "Rochor Canal Road stall",
      title: "From Instagram — late supper noodles",
      address: "Near Rochor MRT Exit B",
      lat: 1.3039,
      lng: 103.8526,
      story: "AI noted steam, plastic stools, and a 1am last order.",
      image: "assets/photos/photo-hawker.jpg",
    },
  ];

  const LEADERBOARD_PEOPLE = [
    { id: "you", name: "You", teamId: "east-side", baseXp: 95 },
    { id: "rafi", name: "Rafi", teamId: "east-side", baseXp: 180 },
    { id: "mei", name: "Mei Ling", teamId: "central-crew", baseXp: 165 },
    { id: "priya", name: "Priya", teamId: "central-crew", baseXp: 140 },
    { id: "kai", name: "Kai", teamId: "west-wander", baseXp: 120 },
    { id: "sofia", name: "Sofia", teamId: "west-wander", baseXp: 110 },
    { id: "danial", name: "Danial", teamId: "east-side", baseXp: 88 },
  ];

  const LEADERBOARD_TEAMS = [
    { id: "east-side", name: "East Side Eats", color: COLOURS.coral },
    { id: "central-crew", name: "Central Crew", color: COLOURS.sky },
    { id: "west-wander", name: "West Wanderers", color: COLOURS.mint },
  ];

  const ACTIVE_CHALLENGE = {
    id: "hidden-makan-week",
    title: "Hidden makan week",
    desc: "Log 3 makan spots (been or want-to-go) this demo week.",
    target: 3,
    xpReward: 40,
  };

  const MY_MAP_SHARE_MESSAGES = [
    "Building my Singapore map on Wonderwall — come judge my taste 👉 {link}",
    "Been / want-to-go list, no gatekeeping: {link}",
    "My SG exploration map so far. Roast or add tips 👉 {link}",
    "Community finds + Wonderwall picks on one map: {link}",
  ];

  function getExplorerLevel(xp) {
    var level = EXPLORER_LEVELS[0];
    EXPLORER_LEVELS.forEach(function (L) {
      if (xp >= L.minXp) level = L;
    });
    var next = EXPLORER_LEVELS.find(function (L) {
      return L.minXp > level.minXp;
    });
    var progress = next
      ? Math.min(1, (xp - level.minXp) / (next.minXp - level.minXp))
      : 1;
    return { level: level, next: next || null, progress: progress, xp: xp };
  }

  function getLeaderboard(bonusXp) {
    var bonus = bonusXp || 0;
    var people = LEADERBOARD_PEOPLE.map(function (p) {
      var xp = p.baseXp + (p.id === "you" ? bonus : 0);
      return Object.assign({}, p, { xp: xp });
    }).sort(function (a, b) {
      return b.xp - a.xp;
    });
    people.forEach(function (p, i) {
      p.rank = i + 1;
    });

    var teams = LEADERBOARD_TEAMS.map(function (t) {
      var sum = people
        .filter(function (p) {
          return p.teamId === t.id;
        })
        .reduce(function (acc, p) {
          return acc + p.xp;
        }, 0);
      return Object.assign({}, t, { xp: sum });
    }).sort(function (a, b) {
      return b.xp - a.xp;
    });
    teams.forEach(function (t, i) {
      t.rank = i + 1;
    });

    return { people: people, teams: teams };
  }

  /** Be a Star — places the clip can introduce (links to a Wonderwall story) */
  const STAR_PLACES = [
    {
      id: "albert-centre",
      name: "Albert Centre Food Centre",
      reason: "The queue that never lies — and the fishball that does.",
      storyId: "fishball-queue",
      coverColor: COLOURS.sun,
      motif: "noodle",
    },
    {
      id: "ojeje",
      name: "Ojeje at Raffles City",
      reason: "Mall makan that still feels like a secret.",
      storyId: "hawker-tuesday",
      coverColor: COLOURS.coral,
      motif: "noodle",
    },
    {
      id: "battle-box",
      name: "Battle Box, Fort Canning",
      reason: "Underground history you walk past every exam week.",
      storyId: "fort-canning-box",
      coverColor: COLOURS.lilac,
      motif: "shophouse",
    },
    {
      id: "cenotaph",
      name: "Cenotaph, Esplanade Park",
      reason: "A quiet pause between the CBD rush and the bay.",
      storyId: "esplanade-cenotaph",
      coverColor: COLOURS.mint,
      motif: "masks",
    },
    {
      id: "lim-bo-seng",
      name: "Lim Bo Seng Memorial",
      reason: "Courage between the trees — worth a two-minute stop.",
      storyId: "garden-city-walk",
      coverColor: COLOURS.sky,
      motif: "bus",
    },
    {
      id: "hdb-corridor",
      name: "An HDB corridor near you",
      reason: "The Singapore the brochure never posts.",
      storyId: "postcard-hdb",
      coverColor: COLOURS.pink,
      motif: "hdb",
    },
  ];

  function getStarPlaceById(id) {
    return STAR_PLACES.find(function (p) {
      return p.id === id;
    });
  }

  function buildStarScript(name, place) {
    var who = (name && String(name).trim()) || "a neighbour";
    var where = place ? place.name : "this spot";
    var why = place ? place.reason : "It’s a Singapore story worth two minutes.";
    return {
      lines: [
        "Hey — let's check this out together.",
        "I'm " + who + ", and this is " + where + ".",
        why,
        "Meet me here? Full story is on Wonderwall.",
      ],
      full:
        "Hey — let's check this out together. I'm " +
        who +
        ", and this is " +
        where +
        ". " +
        why +
        " Meet me here? Full story is on Wonderwall.",
    };
  }

  function getGoAreasForStory(story) {
    if (story && Array.isArray(story.goAreas) && story.goAreas.length) {
      return story.goAreas;
    }
    return GO_TOGETHER_AREAS;
  }

  function buildGoTogetherScript(name, story, areas, customNote) {
    var who = (name && String(name).trim()) || "your friend";
    var title = story ? story.title : "this Wonderwall find";
    var options = getGoAreasForStory(story);
    var labels = (areas || [])
      .map(function (id) {
        var hit = options.find(function (a) {
          return a.id === id;
        });
        return hit ? hit.label : id;
      })
      .filter(Boolean);
    var note = (customNote && String(customNote).trim()) || "";
    if (note) labels.push(note);
    var areaText = labels.length ? labels.join(", ") : "interesting corners";
    return {
      lines: [
        "Hey — let's check this out together.",
        "I'm " + who + ".",
        "I saved “" + title + "” for us.",
        "We can wander " + areaText + " after.",
        "Tap Wonderwall when you're free.",
      ],
      full:
        "Hey — let's check this out together. I'm " +
        who +
        ". I saved “" +
        title +
        "” for us. We can wander " +
        areaText +
        " after. Tap Wonderwall when you're free.",
    };
  }

  return {
    COLOURS: COLOURS,
    CATEGORIES: CATEGORIES,
    INTEREST_TILES: INTEREST_TILES,
    PERSONAS: PERSONAS,
    TIME_SLICES: TIME_SLICES,
    SERIES: SERIES,
    STORIES: STORIES,
    FEED_ORDERS: FEED_ORDERS,
    SHARE_MESSAGES: SHARE_MESSAGES,
    NEXT_STEPS: NEXT_STEPS,
    GREETINGS: GREETINGS,
    getShareLink: getShareLink,
    fillShareMessage: fillShareMessage,
    getNextSteps: getNextSteps,
    MAP_USER: MAP_USER,
    MY_MAP_CENTER: MY_MAP_CENTER,
    MY_MAP_SEED_PINS: MY_MAP_SEED_PINS,
    MAP_FILTERS: MAP_FILTERS,
    MAP_PINS: MAP_PINS,
    COMMUNITY_PINS: COMMUNITY_PINS,
    getMyMapSeedPins: getMyMapSeedPins,
    getMyMapSeedDefaults: getMyMapSeedDefaults,
    getStoryById: getStoryById,
    getSeriesById: getSeriesById,
    getSeriesEpisodes: getSeriesEpisodes,
    getFeedOrder: getFeedOrder,
    getInterestBars: getInterestBars,
    getMapPins: getMapPins,
    getMapPinById: getMapPinById,
    getAllPlaces: getAllPlaces,
    haversineKm: haversineKm,
    formatDistance: formatDistance,
    STAR_PLACES: STAR_PLACES,
    getStarPlaceById: getStarPlaceById,
    buildStarScript: buildStarScript,
    buildGoTogetherScript: buildGoTogetherScript,
    getGoAreasForStory: getGoAreasForStory,
    GO_TOGETHER_AREAS: GO_TOGETHER_AREAS,
    IG_DEMO_PLACES: IG_DEMO_PLACES,
    EXPLORER_LEVELS: EXPLORER_LEVELS,
    BADGES: BADGES,
    MERCH_ITEMS: MERCH_ITEMS,
    LEADERBOARD_PEOPLE: LEADERBOARD_PEOPLE,
    LEADERBOARD_TEAMS: LEADERBOARD_TEAMS,
    ACTIVE_CHALLENGE: ACTIVE_CHALLENGE,
    MY_MAP_SHARE_MESSAGES: MY_MAP_SHARE_MESSAGES,
    getExplorerLevel: getExplorerLevel,
    getLeaderboard: getLeaderboard,
  };
})();
