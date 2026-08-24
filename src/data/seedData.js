// Initial Seed Data for Turf Mymensingh
export const INITIAL_TURF_INFO = {
  name: "Turf Mymensingh",
  tagline: "Premier FIFA Standard Football Arena in Mymensingh",
  location: "Motun Bazar, Mymensingh, Bangladesh",
  mapUrl: "https://maps.app.goo.gl/yXqqLxu3ZDpVLVSF7",
  phone: "01620811108",
  altPhone: "01620811108",
  whatsapp: "01620811108",
  email: "mdshahriarhossain08@gmail.com",
  regularPrice: 2500, // Saturday to Thursday
  fridayPrice: 3000,  // Friday
  dimensions: "120ft x 75ft (6-a-side / 7-a-side)",
  grass: "50mm FIFA Quality Pro Monofilament Synthetic Turf with Rubber Infill",
  floodlights: "8x 1000W Anti-Glare Commercial LED Floodlight Towers",
  operatingHours: "06:00 AM - 12:00 AM (Midnight)",
  sessionDurationHours: 1
};

// 18 standard 1-hour slots from 6:00 AM to 12:00 AM
export const DEFAULT_TIME_SLOTS = [
  { id: "slot_06_07", startTime: "06:00 AM", endTime: "07:00 AM", label: "06:00 AM - 07:00 AM", period: "Morning", popular: false },
  { id: "slot_07_08", startTime: "07:00 AM", endTime: "08:00 AM", label: "07:00 AM - 08:00 AM", period: "Morning", popular: false },
  { id: "slot_08_09", startTime: "08:00 AM", endTime: "09:00 AM", label: "08:00 AM - 09:00 AM", period: "Morning", popular: false },
  { id: "slot_09_10", startTime: "09:00 AM", endTime: "10:00 AM", label: "09:00 AM - 10:00 AM", period: "Morning", popular: false },
  { id: "slot_10_11", startTime: "10:00 AM", endTime: "11:00 AM", label: "10:00 AM - 11:00 AM", period: "Day", popular: false },
  { id: "slot_11_12", startTime: "11:00 AM", endTime: "12:00 PM", label: "11:00 AM - 12:00 PM", period: "Day", popular: false },
  { id: "slot_12_13", startTime: "12:00 PM", endTime: "01:00 PM", label: "12:00 PM - 01:00 PM", period: "Day", popular: false },
  { id: "slot_13_14", startTime: "01:00 PM", endTime: "02:00 PM", label: "01:00 PM - 02:00 PM", period: "Day", popular: false },
  { id: "slot_14_15", startTime: "02:00 PM", endTime: "03:00 PM", label: "02:00 PM - 03:00 PM", period: "Afternoon", popular: false },
  { id: "slot_15_16", startTime: "03:00 PM", endTime: "04:00 PM", label: "03:00 PM - 04:00 PM", period: "Afternoon", popular: false },
  { id: "slot_16_17", startTime: "04:00 PM", endTime: "05:00 PM", label: "04:00 PM - 05:00 PM", period: "Afternoon", popular: true },
  { id: "slot_17_18", startTime: "05:00 PM", endTime: "06:00 PM", label: "05:00 PM - 06:00 PM", period: "Evening", popular: true },
  { id: "slot_18_19", startTime: "06:00 PM", endTime: "07:00 PM", label: "06:00 PM - 07:00 PM", period: "Night (Floodlit)", popular: true },
  { id: "slot_19_20", startTime: "07:00 PM", endTime: "08:00 PM", label: "07:00 PM - 08:00 PM", period: "Night (Floodlit)", popular: true },
  { id: "slot_20_21", startTime: "08:00 PM", endTime: "09:00 PM", label: "08:00 PM - 09:00 PM", period: "Night (Floodlit)", popular: true },
  { id: "slot_21_22", startTime: "09:00 PM", endTime: "10:00 PM", label: "09:00 PM - 10:00 PM", period: "Night (Floodlit)", popular: true },
  { id: "slot_22_23", startTime: "10:00 PM", endTime: "11:00 PM", label: "10:00 PM - 11:00 PM", period: "Late Night", popular: true },
  { id: "slot_23_24", startTime: "11:00 PM", endTime: "12:00 AM", label: "11:00 PM - 12:00 AM", period: "Late Night", popular: false }
];

export const ADD_ONS_LIST = [
  { id: "addon_ball", name: "FIFA Approved Match Ball (Size 5)", price: 200, icon: "CircleDot" },
  { id: "addon_bibs", name: "14x Team Bibs (2 Colors)", price: 300, icon: "Shirt" },
  { id: "addon_referee", name: "Certified Match Referee", price: 600, icon: "ShieldCheck" },
  { id: "addon_recording", name: "HD Match Highlights Recording", price: 800, icon: "Video" },
  { id: "addon_drinks", name: "Energy Drink & Mineral Water Pack (12x)", price: 500, icon: "CupSoda" }
];

// Helper to format Date YYYY-MM-DD
export const getTodayDateString = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getNextFridayDateString = () => {
  const d = new Date();
  const day = d.getDay(); // 0 is Sun, 5 is Fri
  const daysUntilFriday = (5 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + daysUntilFriday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const dateNum = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${dateNum}`;
};

export const INITIAL_BOOKINGS = [
  {
    id: "TM-2026-8801",
    bookingCode: "TM-8801",
    date: getTodayDateString(0),
    slotId: "slot_18_19",
    slotLabel: "06:00 PM - 07:00 PM",
    customerName: "Tanvir Ahmed",
    teamName: "Mymensingh Titans FC",
    phone: "+880 1712-445566",
    email: "tanvir.fc@gmail.com",
    pricePerSession: 2500,
    totalAmount: 2800,
    addOns: [{ id: "addon_bibs", name: "14x Team Bibs (2 Colors)", price: 300 }],
    paymentMethod: "bKash",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    txId: "BK9X47L01A",
    createdAt: new Date().toISOString(),
    bookedByRole: "user",
    notes: "Regular weekly 7v7 friendly derby"
  },
  {
    id: "TM-2026-8802",
    bookingCode: "TM-8802",
    date: getTodayDateString(0),
    slotId: "slot_19_20",
    slotLabel: "07:00 PM - 08:00 PM",
    customerName: "Rafiul Karim",
    teamName: "Brahmaputra Strikers",
    phone: "+880 1819-223344",
    email: "rafiul.strikers@yahoo.com",
    pricePerSession: 2500,
    totalAmount: 2500,
    addOns: [],
    paymentMethod: "Nagad",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    txId: "NG882190XP",
    createdAt: new Date().toISOString(),
    bookedByRole: "user",
    notes: "Night floodlit session"
  },
  {
    id: "TM-2026-8803",
    bookingCode: "TM-8803",
    date: getTodayDateString(0),
    slotId: "slot_20_21",
    slotLabel: "08:00 PM - 09:00 PM",
    customerName: "Sajib Chowdhury",
    teamName: "Medical Warriors",
    phone: "+880 1622-334455",
    email: "sajib.med@gmail.com",
    pricePerSession: 2500,
    totalAmount: 3100,
    addOns: [{ id: "addon_referee", name: "Certified Match Referee", price: 600 }],
    paymentMethod: "Cash",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    txId: "CASH-COUNTER",
    createdAt: new Date().toISOString(),
    bookedByRole: "admin",
    notes: "Mymensingh Medical College tournament practice"
  },
  {
    id: "TM-2026-8804",
    bookingCode: "TM-8804",
    date: getNextFridayDateString(),
    slotId: "slot_16_17",
    slotLabel: "04:00 PM - 05:00 PM",
    customerName: "Mahmudul Hasan",
    teamName: "Zilla School Alumni FC",
    phone: "+880 1933-778899",
    email: "mahmud.alumni@gmail.com",
    pricePerSession: 3000,
    totalAmount: 3800,
    addOns: [
      { id: "addon_ball", name: "FIFA Approved Match Ball", price: 200 },
      { id: "addon_recording", name: "HD Match Highlights Recording", price: 800 }
    ],
    paymentMethod: "bKash",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    txId: "BK771092LL",
    createdAt: new Date().toISOString(),
    bookedByRole: "user",
    notes: "Friday prime afternoon match"
  },
  {
    id: "TM-2026-8805",
    bookingCode: "TM-8805",
    date: getNextFridayDateString(),
    slotId: "slot_17_18",
    slotLabel: "05:00 PM - 06:00 PM",
    customerName: "Arif Shariar",
    teamName: "City Royals 7s",
    phone: "+880 1788-990011",
    email: "arif.royals@gmail.com",
    pricePerSession: 3000,
    totalAmount: 3000,
    addOns: [],
    paymentMethod: "bKash",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    txId: "BK990231AA",
    createdAt: new Date().toISOString(),
    bookedByRole: "user",
    notes: "Friday dusk showdown"
  }
];

export const INITIAL_BLOCKED_SLOTS = [
  {
    date: getTodayDateString(1),
    slotId: "slot_12_13",
    reason: "Scheduled Turf Grooming & Infill Redistribution"
  }
];

export const TURF_FACILITIES = [
  {
    title: "FIFA Quality 50mm Synthetic Turf",
    description: "Imported high-density monofilament grass with shock-absorbing silica sand & rubber granules for realistic ball roll and knee safety.",
    icon: "Layers"
  },
  {
    title: "1000W LED Floodlight Towers",
    description: "Even, high-lumen, flicker-free illumination engineered specifically for crystal clear HD video recordings and nighttime matches.",
    icon: "SunMedium"
  },
  {
    title: "Player Dugouts & VIP Lounge",
    description: "Spacious shaded team benches with hydration counters, phone charging stations, and fan gallery seating.",
    icon: "Armchair"
  },
  {
    title: "Locker Rooms & Clean Washrooms",
    description: "Sanitized changing areas with secure lockers, showers, and dedicated washrooms for players.",
    icon: "Bath"
  },
  {
    title: "Sports Refreshment Cafe",
    description: "Chilled energy drinks, electrolyte fluids, mineral water, and post-match light snacks on-site.",
    icon: "Coffee"
  },
  {
    title: "Secure Parking & CCTV Guarded",
    description: "Dedicated parking lot for cars and bikes with 24/7 security personnel and high-definition CCTV coverage.",
    icon: "Shield"
  }
];

export const TURF_RULES = [
  "Only Rubber Stud Turf shoes or flat indoor futsal shoes allowed. Metal cleat studs are strictly prohibited to preserve the synthetic grass.",
  "Please arrive at least 15 minutes before your booked kickoff time.",
  "Smoking, chewing betel leaf/gum, and open flame are strictly prohibited inside the pitch area.",
  "1-hour slot strictly begins and concludes on the hour to honor subsequent bookings.",
  "Cancellations made 6+ hours in advance are eligible for full reschedule credit."
];

export const REVIEWS = [
  {
    id: 1,
    name: "Dr. Shahriar Rahman",
    team: "Mymensingh Medicos FC",
    rating: 5,
    comment: "Undoubtedly the best football turf in Mymensingh! The pitch quality is outstanding, perfect grip, and the floodlights feel like a mini stadium.",
    date: "August 2026"
  },
  {
    id: 2,
    name: "Zubair Al Mamun",
    team: "Brahmaputra All Stars",
    rating: 5,
    comment: "Booking our Friday slot was super fast. Love that the website immediately shows which slots are taken. No double booking confusion!",
    date: "August 2026"
  },
  {
    id: 3,
    name: "Farhan Kabir",
    team: "City Gunners 7s",
    rating: 5,
    comment: "The 2500 Tk regular / 3000 Tk Friday rate is completely worth it for the FIFA grass quality and locker room amenities. 10/10 recommended!",
    date: "August 2026"
  }
];
