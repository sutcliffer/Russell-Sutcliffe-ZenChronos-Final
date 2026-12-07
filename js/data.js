/* ==========================================================================
   ZenChronos product data
   --------------------------------------------------------------------------
   Every page reads from this ONE file, so a price or spec only ever has to
   be changed in one place. All of it comes from the ZenChronos data set
   (Product Information, Subscription Plans, Accessories, Product Reviews).

   Data clean-up notes (from my Missing Inventory Analysis):
   - The plans document lists models that don't exist ("Element Luxe",
     "Pulse Stealth"). Those were dropped; only the 6 real variants are used.
   - No plan lists the Element Sport or any base model, so they show "no plans".
   - Water resistance isn't listed for the Infinity line, so it says so.
   ========================================================================== */

const WATCHES = [
  /* ---- Base models ----
     The data set lists each line's base model with its own price, but no
     materials, strap colors, reviews or plan compatibility for them. */
  {
    id: "element", base: true,
    model: "Element", name: "Element",
    category: "everyday", focus: "Everyday Usage",
    tagline: "Elegance Meets Everyday Efficiency",
    description: "The perfect blend of classic design and modern technology. Ideal for professionals and multitaskers, the Element is both a statement piece and a smart assistant.",
    price: 249.99,
    caseMaterial: "Not listed", strap: "Not listed", strapColors: [],
    battery: "10 days", batteryDays: 10,
    display: '1.3" AMOLED',
    water: "50 m",
    connectivity: "GPS + NFC payments",
    features: ["Heart rate and sleep monitoring", "GPS + NFC payment integration", "Syncs with iOS and Android"],
    review: null, rating: null,
    look: { shape: "round", caseColor: "#d8d4c8", strapColor: "#1b1b1b", accent: "#f2c94c" }
  },
  {
    id: "pulse", base: true,
    model: "Pulse", name: "Pulse",
    category: "fitness", focus: "Fitness",
    tagline: "Driven by Data, Designed for Performance",
    description: "Your perfect workout companion. Built to withstand the toughest training sessions, with advanced fitness tracking, real-time performance insights, and durable construction.",
    price: 329.99,
    caseMaterial: "Not listed", strap: "Not listed", strapColors: [],
    battery: "14 days (quick charge)", batteryDays: 14,
    display: '1.4" rugged AMOLED',
    water: "100 m",
    connectivity: "Bluetooth 5.0 + Wi-Fi",
    features: ["ECG and VO2 Max", "Built-in workout modes and coaching", "Bluetooth 5.0 + Wi-Fi"],
    review: null, rating: null,
    look: { shape: "rugged", caseColor: "#3a3a3a", strapColor: "#1b1b1b", accent: "#f2c94c" }
  },
  {
    id: "infinity", base: true,
    model: "Infinity", name: "Infinity",
    category: "smarthome", focus: "Smart Home",
    tagline: "Limitless Potential, Limitless Style",
    description: "The pinnacle of wearable technology. For tech aficionados who want nothing less than the best: the most advanced features in a sleek, sophisticated design.",
    price: 449.99,
    caseMaterial: "Not listed", strap: "Not listed", strapColors: [],
    battery: "20 days (wireless charging)", batteryDays: 20,
    display: '1.5" bezel-less OLED, always-on',
    water: "Not listed",
    connectivity: "Cellular 4G LTE",
    features: ["AI-driven personal assistant", "Built-in smart home control hub", "Calls without your phone"],
    review: null, rating: null,
    look: { shape: "slim", caseColor: "#c9c4b6", strapColor: "#1b1b1b", accent: "#f2c94c" }
  },

  /* ---- Variations ---- */
  {
    id: "element-classic",
    model: "Element", name: "Element Classic",
    category: "everyday", focus: "Everyday Usage",
    tagline: "Elegance Meets Everyday Efficiency",
    price: 249.99,
    caseMaterial: "Stainless steel case",
    strap: "Leather strap",
    strapColors: ["Brown", "Black", "Navy"],
    battery: "10 days", batteryDays: 10,
    display: '1.3" AMOLED',
    water: "50 m",
    connectivity: "GPS + NFC payments",
    features: ["Heart rate and sleep monitoring", "GPS + NFC payment integration", "Syncs with iOS and Android"],
    review: { rating: 5, title: "A smartwatch that actually looks like a watch!", text: "I love the stainless steel case and leather strap. It looks professional and doesn't scream 'tech gadget.'" },
    rating: 4.0,
    // Colors used to draw this watch's picture (see watchSVG in site.js)
    look: { shape: "round", caseColor: "#c9ccd1", strapColor: "#6b4a33", accent: "#d9b26a" }
  },
  {
    id: "element-sport",
    model: "Element", name: "Element Sport",
    category: "everyday", focus: "Everyday Usage",
    tagline: "Elegance Meets Everyday Efficiency",
    price: 229.99,
    caseMaterial: "Lightweight aluminum case",
    strap: "Silicone strap",
    strapColors: ["Red", "Charcoal", "White"],
    battery: "10 days", batteryDays: 10,
    display: '1.3" AMOLED',
    water: "50 m",
    connectivity: "GPS + NFC payments",
    features: ["Heart rate and sleep monitoring", "GPS + NFC payment integration", "Syncs with iOS and Android"],
    review: { rating: 5, title: "A solid watch with a reasonable price tag.", text: "For the price, this watch is a steal! It tracks my daily steps and the GPS works well when I'm running." },
    rating: 4.0,
    look: { shape: "round", caseColor: "#b7bcc2", strapColor: "#b8473d", accent: "#ff8a6b" }
  },
  {
    id: "pulse-active",
    model: "Pulse", name: "Pulse Active",
    category: "fitness", focus: "Fitness",
    tagline: "Driven by Data, Designed for Performance",
    price: 329.99,
    caseMaterial: "Lightweight carbon fiber case",
    strap: "Rubberized strap",
    strapColors: ["Lime", "Black", "Blue"],
    battery: "14 days (quick charge)", batteryDays: 14,
    display: '1.4" rugged AMOLED',
    water: "100 m",
    connectivity: "Bluetooth 5.0 + Wi-Fi",
    features: ["ECG and VO2 Max", "Built-in workout modes and coaching", "Bluetooth 5.0 + Wi-Fi"],
    review: { rating: 5, title: "A beast of a fitness watch!", text: "I've used it for everything from running to weightlifting, and it tracks everything perfectly." },
    rating: 4.0,
    look: { shape: "rugged", caseColor: "#2b2d30", strapColor: "#8fbf3a", accent: "#b6e35a" }
  },
  {
    id: "pulse-adventure",
    model: "Pulse", name: "Pulse Adventure",
    category: "fitness", focus: "Fitness",
    tagline: "Driven by Data, Designed for Performance",
    price: 349.99,
    caseMaterial: "Reinforced titanium case",
    strap: "Nylon strap",
    strapColors: ["Desert Tan", "Forest Green", "Slate"],
    battery: "14 days (quick charge)", batteryDays: 14,
    display: '1.4" rugged AMOLED',
    water: "100 m",
    connectivity: "Bluetooth 5.0 + Wi-Fi",
    features: ["ECG and VO2 Max", "Built-in workout modes and coaching", "Bluetooth 5.0 + Wi-Fi"],
    review: { rating: 5, title: "Survived my toughest hikes!", text: "I took this watch on a week-long hiking trip and it held up perfectly. The rugged design is no joke." },
    rating: 4.0,
    look: { shape: "rugged", caseColor: "#8d9096", strapColor: "#b9a07a", accent: "#f0a04b" }
  },
  {
    id: "infinity-luxe",
    model: "Infinity", name: "Infinity Luxe",
    category: "smarthome", focus: "Smart Home",
    tagline: "Limitless Potential, Limitless Style",
    price: 499.99,
    caseMaterial: "Ceramic case, sapphire glass",
    strap: "Metal link bracelet",
    strapColors: ["Gold", "Silver", "Rose Gold"],
    battery: "20 days (wireless charging)", batteryDays: 20,
    display: '1.5" bezel-less OLED, always-on',
    water: "Not listed",
    connectivity: "Cellular 4G LTE",
    features: ["AI-driven personal assistant", "Built-in smart home control hub", "Calls without your phone"],
    review: { rating: 5, title: "The ultimate luxury smartwatch!", text: "The sapphire glass and ceramic finish scream luxury. And the features? Top of the line." },
    rating: 4.3,
    look: { shape: "slim", caseColor: "#ece7dc", strapColor: "#c8a86a", accent: "#e7c98b" }
  },
  {
    id: "infinity-stealth",
    model: "Infinity", name: "Infinity Stealth",
    category: "smarthome", focus: "Smart Home",
    tagline: "Limitless Potential, Limitless Style",
    price: 469.99,
    caseMaterial: "Matte black titanium case",
    strap: "Leather/silicone hybrid strap",
    strapColors: ["Smoke Grey", "Midnight Black"],
    battery: "20 days (wireless charging)", batteryDays: 20,
    display: '1.5" bezel-less OLED, always-on',
    water: "Not listed",
    connectivity: "Cellular 4G LTE",
    features: ["AI-driven personal assistant", "Built-in smart home control hub", "Calls without your phone"],
    review: { rating: 5, title: "Sleek, powerful, and perfect for my tech-heavy life.", text: "I love the matte black design. It's understated but powerful, and it runs my smart home." },
    rating: 4.0,
    look: { shape: "slim", caseColor: "#232427", strapColor: "#55575b", accent: "#7fd1c0" }
  }
];

/* Keep each line together everywhere watches are listed:
   Element, Element Classic, Element Sport, Pulse, ... (base model first). */
const LINE_ORDER = ["Element", "Pulse", "Infinity"];
WATCHES.sort((a, b) => LINE_ORDER.indexOf(a.model) - LINE_ORDER.indexOf(b.model) || (b.base ? 1 : 0) - (a.base ? 1 : 0));

/* The three categories from the home page wireframe */
const CATEGORIES = {
  fitness:   { label: "Fitness Smart Watches",    line: "Pulse",    blurb: "Rugged, waterproof, and built around your training." },
  everyday:  { label: "Everyday Smart Watches",   line: "Element",  blurb: "A classic watch first, with the smart stuff built in." },
  smarthome: { label: "Smart Home Watches",       line: "Infinity", blurb: "Cellular, AI assistant, and your whole home on your wrist." }
};

/* Subscription plans. `watches` = which of the 6 real variants each works with. */
const PLANS = [
  {
    id: "zenbasic", name: "ZenBasic", price: 4.99, priceLabel: "$4.99/mo",
    watches: ["element-classic", "pulse-active", "pulse-adventure"],
    features: ["Weekly health and fitness summaries", "Watch face marketplace", "ZenFit app sync (Pulse only)", "Standard email support", "10% off select accessories"]
  },
  {
    id: "zenfitpro", name: "ZenFit Pro", price: 9.99, priceLabel: "$9.99/mo",
    watches: ["pulse-active", "pulse-adventure"],
    features: ["Advanced fitness analytics and workout suggestions", "Detailed sleep analysis", "Nutrition tracking via ZenFit", "ZenFit Smart Scale sync", "Priority support", "15% off accessories"]
  },
  {
    id: "zenhome", name: "ZenHome", price: 12.99, priceLabel: "$12.99/mo",
    watches: ["infinity-luxe", "infinity-stealth"],
    features: ["Full smart home integration", "Alexa and Google Assistant", "Remote home monitoring and alerts", "Extended 3-year warranty", "Luxury watch faces", "20% off premium accessories"]
  },
  {
    id: "zenelite", name: "ZenElite", price: 14.99, priceLabel: "$14.99/mo",
    watches: ["pulse-adventure", "infinity-luxe", "infinity-stealth"],
    features: ["Everything in ZenFit Pro and ZenHome", "Early access to new features", "Unlimited custom watch faces", "Real-time coaching (Pulse)", "30% off all accessories", "24/7 VIP live chat"]
  },
  {
    id: "zenfamily", name: "Family", price: 19.99, priceLabel: "$19.99/mo (up to 4 users)",
    watches: ["pulse-active", "pulse-adventure", "infinity-stealth"],
    features: ["Benefits shared across 4 users", "Separate profiles in the ZenApp", "Family activity challenges (Pulse)", "Shared home automation (Infinity)", "25% off accessories"]
  },
  {
    id: "zencorporate", name: "ZenCorporate", price: null, priceLabel: "Custom pricing",
    watches: ["pulse-active", "pulse-adventure", "infinity-luxe", "infinity-stealth"],
    features: ["10+ users", "Company-branded watch faces", "Employee wellness tracking (Pulse)", "Smart office integrations (Infinity)", "Aggregate-only HR dashboard", "Dedicated support team"]
  }
];

/* Accessories, with the watches each one fits */
const ACCESSORIES = [
  { id: "zenpower", name: "ZenPower Wireless Charging Dock", price: 49.99, fits: "Element and Infinity", text: "Magnetic dock that fully charges your watch in 90 minutes." },
  { id: "zenstrap", name: "ZenStrap Custom Bands", price: 29.99, priceLabel: "$29.99 to $79.99", fits: "All models (band type varies)", text: "Leather, silicone, nylon, or steel. Quick-release, 15+ colors." },
  { id: "zenguard", name: "ZenGuard Screen Protector (2-pack)", price: 19.99, fits: "Pulse and Infinity", text: "0.3 mm, scratch- and smudge-resistant, bubble-free install." },
  { id: "zenfit-scale", name: "ZenFit Smart Scale", price: 99.99, fits: "Pulse and Infinity", text: "Weight, BMI and muscle mass, synced straight to your watch." },
  { id: "zensound", name: "ZenSound Bluetooth Earbuds", price: 79.99, fits: "Pulse Active and Infinity", text: "IPX5 sweat-proof, touch controls, 8 hours of playback." },
  { id: "zenlink", name: "ZenLink Smart Home Hub", price: 129.99, fits: "Infinity only", text: "Lights, locks and thermostat, controlled from your wrist." }
];

/* Helpers other scripts use */
const findWatch = id => WATCHES.find(w => w.id === id);
const plansFor = watchId => PLANS.filter(p => p.watches.includes(watchId));
const money = n => "$" + n.toFixed(2);

/* ==========================================================================
   Feature checklist for the Compare page
   --------------------------------------------------------------------------
   Most features belong to a whole line (Element / Pulse / Infinity), so they
   are listed per line. Sources: Product Information (key features), FAQs
   (iOS/Android, GPS on Pulse, what Pulse Active tracks), Company Profile
   (customizable faces), Accessories, and Shipping & Returns (warranty).
   A feature that no document mentions for a line is left out, and the
   Compare page shows "—" for it.
   ========================================================================== */
const LINE_FEATURES = {
  Element:  ["heart", "sleep", "gps", "nfc", "iosAndroid", "faces"],
  Pulse:    ["heart", "sleep", "steps", "ecg", "vo2", "workouts", "coaching", "zenfitApp", "gps", "wifi", "bluetooth", "quickCharge", "iosAndroid", "faces", "scale"],
  Infinity: ["alwaysOn", "faces", "ai", "smartHome", "calls", "cellular", "wirelessCharge", "iosAndroid", "scale"]
};
// Features only one variant has
const VARIANT_FEATURES = {
  "infinity-luxe": ["sapphire"]
};
const hasFeature = (w, f) => LINE_FEATURES[w.model].includes(f) || (VARIANT_FEATURES[w.id] || []).includes(f);

/* Which accessories fit which watches (from the Accessories document).
   Base models only get an accessory when it fits every variation of their line. */
const ACCESSORY_FITS = {
  zenpower:       ["element", "element-classic", "element-sport", "infinity", "infinity-luxe", "infinity-stealth"],
  zenstrap:       WATCHES.map(w => w.id),
  zenguard:       ["pulse", "pulse-active", "pulse-adventure", "infinity", "infinity-luxe", "infinity-stealth"],
  "zenfit-scale": ["pulse", "pulse-active", "pulse-adventure", "infinity", "infinity-luxe", "infinity-stealth"],
  zensound:       ["pulse-active", "infinity", "infinity-luxe", "infinity-stealth"],
  zenlink:        ["infinity", "infinity-luxe", "infinity-stealth"]
};
const accessoriesFor = id => ACCESSORIES.filter(a => ACCESSORY_FITS[a.id].includes(id));

// Warranty in years (Shipping & Returns policy: 1 year, 3 for Infinity)
const warrantyYears = w => (w.model === "Infinity" ? 3 : 1);
