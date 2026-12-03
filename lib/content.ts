/**
 * All page content in one place. Sections, JSON-LD and /llms.txt read from here,
 * so facts stay consistent everywhere (important for SEO and AI answer engines).
 */

export const img = (name: string) => `/images/${name}`;

export const nav = [
  { href: "#overview", label: "Overview" },
  { href: "#masterplan", label: "Master Plan" },
  { href: "#villas", label: "Villas" },
  { href: "#plans", label: "Floor Plans" },
  { href: "#clubhouse", label: "Clubhouse" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
] as const;

export const heroStats = [
  { value: "24", label: "Acres" },
  { value: "174", label: "G+2 Villas" },
  { value: "6,270", label: "Sq. m Clubhouse" },
  { value: "267–450", label: "Sq. yd plots" },
  { value: "60", label: "Amenities" },
];

export const marquee = [
  "Forest of Tranquility",
  "12-metre Canopy Boulevards",
  "G+2 Independent Villas",
  "6,270 sq. m Clubhouse",
  "Italian Marble Living",
  "HMDA Approved",
  "400+ Villas Delivered",
];

export const overviewFacts = [
  { value: "24", label: "Acres", sub: "13 guntas" },
  { value: "G+2", label: "Floors" },
  { value: "174", label: "Villas" },
  { value: "6,270", label: "Sq. m", sub: "Clubhouse" },
];

export const highlights = [
  { icon: "Trees", title: "24-acre gated forest", text: "Native trees, seasonal blooms and layered planting along 12-metre canopy boulevards." },
  { icon: "Home", title: "G+2 independent villas", text: "No shared walls. 174 standalone homes on 267, 350 and 450 sq. yd plots, east and west facing." },
  { icon: "Building2", title: "6,270 sq. m clubhouse", text: "Pool, banquet halls, 40-seat theatre, spa, squash, badminton, guest rooms and more." },
  { icon: "Gem", title: "Italian marble living", text: "Italian marble in drawing, living and dining; engineered wood in the master bedroom." },
  { icon: "Layers", title: "20+ villa variants", text: "Plots from 267 and 350 up to 1,150 sq. yds — choose a home around your rhythm." },
  { icon: "ShieldCheck", title: "HMDA & RERA approved", text: "HMDA approved, TG RERA P01100011057. 24/7 security with CCTV and a grand entrance." },
];

/** Built-up areas in sq. ft: [ground, first, second, total] */
export const AREAS: Record<string, [number, number, number, number]> = {
  "267e": [1547, 1433, 829, 3809],
  "267w": [1500, 1387, 1175, 4062],
  "350e": [1772, 1625, 1081, 4478],
  "350w": [1766, 1626, 1081, 4473],
  "450e": [2450, 2000, 1466, 5916],
  "450w": [2382, 1928, 1388, 5698],
};

export const villaTypes = [
  { type: "V1", size: "267", price: "from ₹6.5 Cr" },
  { type: "V2", size: "350", price: "price on request" },
  { type: "V3", size: "450", price: "price on request" },
] as const;

/** Villa elevation image per plot size + facing */
export const villaImage = (key: string) => (key === "350e" ? img("b2-villaroad.jpg") : img(`v${key}.jpg`));
export const planImage = (key: string) => img(`fp${key}.jpg`);

export const masterLegend = [
  "Grand Entrance with Security Cabin", "Meet & Greet with Water Feature and Loungers", "Dedicated School Bus Bay",
  "Half-Court Basketball Arena with Spectator Seating", "Pedestrian Path (1.5 m wide)", "Reflexology Path with Butterfly Garden",
  "Pathway with Informal Seating Area", "Golf Putting", "Informal Seating Court", "Multi-Purpose Lawn with Stage",
  "Arrival Plaza with Water Feature", "Extended Party Lawn with Water Feature", "Outdoor Café with Water Feature",
  "Amphitheatre with Water Feature", "Arrival Plaza with Mound", "Tree Court with Informal Seating", "Kids’ Pool", "Main Pool",
  "Lounge Seating with Shade Structure", "Party Lawn", "Sunken Court", "Barbecue Zone", "Picnicking Lawn with Mound",
  "Hammock Zone", "Cricket Practice Net", "Seating Gallery", "Mini Soccer", "Tennis Court", "Aromatic Garden", "Outdoor Gym",
  "Children’s Play Area", "Pet Park", "Trampoline Park", "Skate Park",
];
export const legendCode = (i: number) => (i < 26 ? String.fromCharCode(65 + i) : "A" + String.fromCharCode(65 + i - 26));

/** Hotspots on the master plan: [code, x%, y%, zone, title, text, image?] */
export const masterPins: [string, number, number, string, string, string, string | null][] = [
  ["A", 95.2, 61.6, "Arrival", "Grand Entrance", "Gated arrival with a security cabin, opening onto the 12-metre canopy boulevard.", img("entrance.jpg")],
  ["D", 93.0, 72.5, "Sport", "Basketball Arena", "A half-court basketball arena with spectator seating near the entrance.", null],
  ["H", 75.6, 57.0, "Leisure", "Golf Putting", "A putting green set into the landscaped spine of the eastern villas.", null],
  ["Y", 57.0, 33.6, "Sport", "Cricket Practice Net", "A dedicated practice net along the northern edge of the community.", null],
  ["L", 50.9, 64.1, "Clubhouse zone", "Extended Party Lawn", "Open lawns with a water feature for celebrations and long dinners outdoors.", img("am-dining.jpg")],
  ["N", 47.7, 53.1, "Clubhouse zone", "Amphitheatre", "A stepped amphitheatre with a water feature for community evenings.", img("am-seating.jpg")],
  ["R", 44.3, 58.7, "Clubhouse zone", "Main Pool", "Resort-style pool beside the clubhouse, with a kids’ pool alongside.", img("am-pool.jpg")],
  ["AE", 42.9, 43.7, "Play", "Children’s Play Area", "Safe, shaded play zones with soft flooring, within sight of seating for parents.", img("am-play.jpg")],
  ["AA", 31.0, 81.7, "Sport", "Mini Soccer", "A floodlit mini soccer pitch at the south-west sports court.", img("am-soccer.jpg")],
  ["AB", 28.8, 87.7, "Sport", "Tennis Court", "A full tennis court beside the mini soccer pitch and seating gallery.", null],
  ["AF", 11.6, 19.1, "Gardens", "Pet Park", "A fenced park for pets at the quiet western end of the community.", null],
  ["AH", 4.5, 44.2, "Play", "Skate Park", "A skate park for older children and teens, next to the trampoline park.", null],
];

export const masterStats = [
  { value: "24", label: "Acres" },
  { value: "174", label: "G+2 villas" },
  { value: "34", label: "Landscape zones" },
  { value: "12 m", label: "Canopy boulevard" },
  { value: "6,270", label: "Sq. m clubhouse" },
];

export const clubIcons = [
  { icon: "BedDouble", label: "Guest Rooms" },
  { icon: "PartyPopper", label: "Multipurpose Hall" },
  { icon: "Flower", label: "Gents & Ladies Spa Saloon" },
  { icon: "Waves", label: "Swimming Pool" },
  { icon: "Dumbbell", label: "Gym" },
  { icon: "ShoppingBasket", label: "Supermarket" },
  { icon: "Brain", label: "Yoga / Meditation Hall" },
  { icon: "Wine", label: "Club Lounge" },
  { icon: "Castle", label: "Indoor Games" },
];

export const clubMosaic = [
  { kind: "photo", src: img("b2-yoga.jpg"), alt: "Yoga and meditation hall" },
  { kind: "text", tone: "forest", n: "01", title: "Yoga / Meditation Hall", text: "Light-filled, quiet and calm." },
  { kind: "photo", src: img("b2-gym.jpg"), alt: "Clubhouse gym" },
  { kind: "text", tone: "olive", n: "02", title: "Gym", text: "Strength and cardio, with garden views." },
  { kind: "photo", src: img("b2-poolwoman.jpg"), alt: "Swimming pool" },
  { kind: "text", tone: "olive", n: "03", title: "Swimming Pool", text: "Resort-style, framed by palms." },
  { kind: "photo", src: img("b2-spa.jpg"), alt: "Spa" },
  { kind: "text", tone: "forest", n: "04", title: "Gents & Ladies Spa Saloon", text: "Unwind without leaving home." },
  { kind: "photo", src: img("b2-billiards.jpg"), alt: "Indoor games room" },
  { kind: "text", tone: "olive", n: "05", title: "Indoor Games", text: "Billiards, table tennis and chess." },
] as const;
export const clubWide = [
  { src: img("b2-cafe.jpg"), label: "Party Lawn", span: 2 },
  { src: img("b2-lounge.jpg"), label: "Club Lounge", span: 1 },
  { src: img("b2-poolwide.jpg"), label: "Pool Deck", span: 2 },
];

export const amenityTiles: [string, string][] = [
  ["b2-club", "The Clubhouse"], ["b2-poolwide", "Swimming Pool"], ["am-banquet", "Banquet Hall"], ["am-dining", "Party Lawn"],
  ["b2-gym", "Gymnasium"], ["int-theatre", "Home Theatre · 40 seats"], ["am-library", "Reading Lounge"], ["b2-lounge", "Club Lounge"],
  ["b2-yoga", "Yoga & Meditation"], ["b2-billiards", "Indoor Games"], ["b2-spa", "Spa · Ladies & Gents"], ["am-court", "Multi-Play Court"],
  ["b2-play", "Children’s Play Area"], ["b2-golf", "Golf Putting"], ["b2-courts", "Tennis & Mini Soccer"], ["am-plaza", "Arrival Plaza"],
  ["am-path", "Vana Trail"], ["b2-avenue", "12 m Canopy Boulevard"],
];

/** Full amenity list by category — [lucide icon name, label] */
export const amenitiesAll: Record<string, [string, string][]> = {
  Clubhouse: [["Waves", "Swimming Pool"], ["Utensils", "Outdoor Dining"], ["Coffee", "Cafeteria"], ["Gamepad2", "Indoor Games"], ["Briefcase", "Business Lounge"], ["Store", "Convenience Store"], ["ShoppingBasket", "Supermarket"], ["PartyPopper", "Banquet Hall"], ["Tent", "Pre-function Hall & Lawn"], ["LayoutGrid", "Multi-Play Court"], ["Feather", "2 Badminton Courts"], ["CircleDot", "Squash Court"], ["Dumbbell", "Gym"], ["BookOpen", "Reading Lounge"], ["Flower", "Spa (Ladies & Gents)"], ["Scissors", "Salon"], ["Wine", "Bar & Recreation"], ["Film", "Home Theatre · 40 seats"], ["BedDouble", "Guest Rooms"], ["Baby", "Tot-Lot"]],
  "Sports & Play": [["Medal", "Half-Court Basketball"], ["Trophy", "Tennis Court"], ["Goal", "Mini Soccer"], ["Target", "Cricket Practice Net"], ["Flag", "Golf Putting"], ["Zap", "Skate Park"], ["MoveVertical", "Trampoline Park"], ["ToyBrick", "Children’s Play Area"], ["Droplet", "Kids’ Pool"], ["HeartPulse", "Outdoor Gym"], ["Activity", "Outdoor Games"]],
  "Gardens & Leisure": [["Drama", "Amphitheatre"], ["Music", "Multi-Purpose Lawn & Stage"], ["Sparkles", "Party Lawn"], ["GlassWater", "Extended Party Lawn"], ["CupSoda", "Outdoor Café"], ["Flame", "Barbecue Zone"], ["TreeDeciduous", "Tree Court"], ["Sun", "Picnicking Lawn"], ["Armchair", "Hammock Zone"], ["Flower2", "Butterfly Garden"], ["Footprints", "Reflexology Path"], ["Leaf", "Aromatic Garden"], ["Sofa", "Lounge Seating"], ["SquareStack", "Sunken Court"], ["Users", "Seating Gallery"], ["Brain", "Meditation Area"], ["PawPrint", "Pet Park"], ["Droplets", "Lotus Ponds"], ["Map", "Vana Woodland Trail"], ["Mountain", "Deccan Basalt Landscapes"], ["Armchair", "Informal Seating Court"]],
  "Arrival & Safety": [["Landmark", "Grand Arch Entrance"], ["ShieldCheck", "Security Cabin"], ["Cctv", "24/7 Security with CCTV"], ["Droplets", "Arrival Plaza & Water Feature"], ["Handshake", "Meet & Greet Lounge"], ["Bus", "School Bus Bay"], ["Route", "1.5 m Pedestrian Paths"], ["Trees", "12 m Canopy Boulevard"]],
};

export const signature: [string, string, string][] = [
  [img("clubhouse.jpg"), "The Clubhouse", "6,270 sq. m at the centre of community life — where mornings begin with yoga and Sundays end with friends."],
  [img("b2-poolhost.jpg"), "Swimming Pool", "A resort-style main pool framed by palms and loungers, with a dedicated kids’ pool alongside."],
  [img("am-banquet.jpg"), "Banquet Hall", "A double-height, glass-walled hall with a pre-function space opening onto the banquet lawn."],
  [img("int-theatre.jpg"), "Home Theatre", "A 40-seat theatre for premieres, matches and family movie nights — right inside the clubhouse."],
  [img("b2-play.jpg"), "Children’s Play Area", "Safe, shaded play zones with soft flooring, set within sight of seating for parents."],
  [img("am-dining.jpg"), "Party Lawn & Dining", "Open lawns under string lights for celebrations, barbecues and long dinners outdoors."],
];

export const landscape = [
  { icon: "Sprout", title: "Native & Seasonal Planting", text: "Layered greenery with native trees, seasonal blooms and fragrant flora." },
  { icon: "Footprints", title: "Vana Trail", text: "Dappled woodland paths designed for immersive everyday walks." },
  { icon: "Droplets", title: "Lotus Ponds & Water Features", text: "Quiet waters woven naturally into the landscape." },
  { icon: "Flower2", title: "Butterfly Grove", text: "Diverse planting that welcomes butterflies, birds and native pollinators." },
  { icon: "Mountain", title: "Deccan Basalt Landscapes", text: "Natural rock formations bringing the character of the region into Vana." },
];

/** Gallery masonry: [file, caption, height px] */
export const gallery: [string, string, number][] = [
  ["int-living", "Living & dining", 420], ["b2-villarow", "Villa streets", 250], ["b2-poolhost", "Poolside", 300], ["b2-bedroom", "Master bedroom", 230],
  ["b2-sofa", "Evenings in", 260], ["family", "Family life", 380], ["b2-dining", "Dining", 320], ["b2-villaroad", "350 sq. yd villa", 300],
  ["homecoming", "Coming home", 360], ["b2-field", "Room to run", 250], ["int-kitchen", "Kitchen", 320], ["b2-elegance", "Garden mornings", 380],
  ["villa-dusk", "Villas at dusk", 280], ["b2-wellness", "Wellness", 250], ["b2-couple", "Belonging", 340], ["am-plaza", "Arrival plaza", 260],
  ["b2-villarow2", "Facades", 230], ["rhythm", "Mornings", 300], ["b2-villanight", "After dark", 330], ["sunset", "Nature. Family. Forever.", 250],
];

export const travelTimes = [
  { min: "2.5", place: "ORR Kollur Exit 2" },
  { min: "5", place: "Kollur SEZ" },
  { min: "18", place: "Kokapet SEZ" },
  { min: "22", place: "Continental Hospital" },
  { min: "25", place: "Wipro Circle" },
  { min: "25", place: "Hyatt Gachibowli" },
  { min: "30", place: "AMB Mall" },
  { min: "30", place: "RGIA Airport" },
  { min: "35", place: "AIG Hospital" },
];
export const schools = [
  { place: "Samashti International School", min: "6 min" },
  { place: "Delhi Public School", min: "7 min" },
  { place: "ICFAI Business School", min: "10 min" },
];

export const legacyTimeline = [
  { n: "1", years: "1985 – 1995", title: "Our first project", text: "Began with Lumbini Towers, a mixed-use development, followed by commercial and residential spaces in and around Punjagutta." },
  { n: "2", years: "1996 – 2005", title: "Differentiating through design", text: "Commercial and luxury residential projects — Lumbini Avenue, Rockdale, Rock Castle, Amrutha Chambers, Majestic and Jewel Mall." },
  { n: "3", years: "2006 – 2015", title: "A new chapter in villa living", text: "SLN Springs at Gachibowli laid the foundation for homes designed around aspiration and individuality." },
  { n: "4", years: "2016 – 2026", title: "Expanding into West Hyderabad", text: "310+ villas across Lumbini Brookville, Ivy and Amari, along with Lumbini Elysee in the Financial District." },
];
export const legacyStats = [
  { value: "40", label: "Years of building" },
  { value: "20+", label: "Years of villa craftsmanship" },
  { value: "400+", label: "Villas delivered" },
];

export const unitOptions = ["267 Sq. Yds · 3,809 SFT", "350 Sq. Yds · 4,478 SFT", "450 Sq. Yds · 5,916 SFT", "Larger plots (up to 1,150 Sq. Yds)"];
export const budgetOptions = ["₹6.5 – 7.5 Cr", "₹7.5 – 9 Cr", "₹9 – 12 Cr", "₹12 Cr +"];

/** FAQ — rendered on the page AND as FAQPage JSON-LD (answer engines quote these). */
export const faqs: { q: string; a: string }[] = [
  { q: "Where is Lumbini Vana located?", a: "Lumbini Vana is in Kollur, West Hyderabad, Telangana (PIN 502 300) — about 2.5 minutes from ORR Kollur Exit 2, 18 minutes from Kokapet SEZ, 25 minutes from Gachibowli and 30 minutes from Rajiv Gandhi International Airport." },
  { q: "What is the price of villas at Lumbini Vana?", a: "Villas at Lumbini Vana start from ₹6.5 Cr onwards for the 267 sq. yd villa. Prices for the 350 and 450 sq. yd villas are available on request. Amenity charges are free at the launching price for a limited period." },
  { q: "What villa sizes are available?", a: "All 174 villas are independent G+2 homes on plots of 267, 350 and 450 sq. yds (east and west facing), with 20+ variants up to 1,150 sq. yds. Built-up areas are 3,809–4,062 sq. ft (267 sq. yd), 4,473–4,478 sq. ft (350 sq. yd) and 5,698–5,916 sq. ft (450 sq. yd)." },
  { q: "How big is the project and the clubhouse?", a: "Lumbini Vana spreads across 24 acres 13 guntas with 174 villas and a 6,270.67 sq. m clubhouse, plus 60 amenities across the clubhouse, sports courts, gardens and arrival spaces." },
  { q: "What amenities does the clubhouse have?", a: "The clubhouse includes a swimming pool, gym, yoga and meditation hall, gents and ladies spa saloon, 40-seat home theatre, banquet and multipurpose halls, indoor games, club lounge, supermarket and guest rooms." },
  { q: "Is Lumbini Vana RERA approved?", a: "Yes. Lumbini Vana is registered with TG RERA under number P01100011057 and is HMDA approved (004700/HMDA/01393/SWDL/SKP2/2025)." },
  { q: "Who is the developer of Lumbini Vana?", a: "Lumbini Vana is developed by Lumbini Constructions, a Hyderabad developer building since 1985 with 400+ villas delivered across projects such as SLN Springs, Brookville, Ivy and Amari." },
  { q: "Which schools and hospitals are near Lumbini Vana?", a: "Samashti International School is about 6 minutes away, Delhi Public School about 7 minutes and ICFAI Business School about 10 minutes. Continental Hospital is about 22 minutes and AIG Hospital about 35 minutes away." },
];
