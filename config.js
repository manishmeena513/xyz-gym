/**
 * Customizable Gym Prototype Configuration.
 * Edit values below to tailor branding, contact info, currency, and accent colour.
 */
window.GYM_CONFIG = {
  brand: {
    name: "IRONHOUSE",
    subname: "ATHLETIC CLUB",
    city: "Mumbai",
    address: "14 Linking Road, Bandra West, Mumbai 400050",
    phone: "+91 98200 41230",
    whatsapp: "919820041230",
    email: "frontdesk@ironhouseclub.in",
    hours: "Mon to Sat: 5:00 AM to 11:00 PM | Sun: 7:00 AM to 9:00 PM",
    headlineLine1: "BUILT FOR DISCIPLINE.",
    headlineLine2: "TRAIN WITH PURPOSE.",
    subheadline:
      "Competition-grade strength equipment, coach-led small-group conditioning, and guided recovery under one roof in Bandra West.",
    accent: "#B34609",
    accentOnDark: "#F28336",
    accentInk: "#FFFFFF",
    currency: "INR", // "INR" or "USD"
  },

  presets: [
    { name: "Burnt Ember", hex: "#B34609", onDark: "#F28336", ink: "#FFFFFF" },
    { name: "Deep Crimson", hex: "#A61B1B", onDark: "#F87171", ink: "#FFFFFF" },
    { name: "Burnished Gold", hex: "#8A5A08", onDark: "#FBBF24", ink: "#FFFFFF" },
    { name: "Field Olive", hex: "#3F5524", onDark: "#A3E635", ink: "#FFFFFF" },
    { name: "Slate Cobalt", hex: "#1E40AF", onDark: "#60A5FA", ink: "#FFFFFF" },
  ],

  stats: [
    { value: "[18,000]", label: "Sq. Ft. Training Floor" },
    { value: "[40+]", label: "Weekly Coach-Led Classes" },
    { value: "[12]", label: "Max Class Capacity" },
    { value: "[4.9/5]", label: "Google Rating Slot" },
  ],

  programs: [
    {
      id: "strength",
      category: "strength",
      tag: "Strength Floor",
      title: "Barbell & Olympic Strength",
      description:
        "Structured eight-week lifting blocks on calibrated competition racks. Coaches monitor bar speed, check mechanics, and record weekly load targets so every session moves forward cleanly.",
      duration: "60 min",
      intensity: "All Levels",
      image: "assets/program-strength.jpg",
      alt: "Athlete performing a barbell deadlift in warm directional light inside a dark strength room",
    },
    {
      id: "hiit",
      category: "conditioning",
      tag: "Conditioning",
      title: "Metabolic & Battle Rope Intervals",
      description:
        "Short, focused work blocks combining battle ropes, sled drives, kettlebell complexes, and rowers. Designed to build stamina and repeatable power in forty-five crisp minutes.",
      duration: "45 min",
      intensity: "High Output",
      image: "assets/program-hiit.jpg",
      alt: "Athlete training with heavy black battle ropes in a minimalist dark studio",
    },
    {
      id: "recovery",
      category: "recovery",
      tag: "Recovery Suite",
      title: "Mobility & Contrast Reset",
      description:
        "Dedicated joint preparation, breathwork, and thermal contrast access. Built into weekly training schedules so members stay healthy, mobile, and consistent year-round.",
      duration: "45 min",
      intensity: "Restorative",
      image: "assets/program-recovery.jpg",
      alt: "Dark timber recovery and mobility suite with racked matte black kettlebells and warm cove light",
    },
  ],

  standards: [
    {
      title: "Calibrated Equipment",
      text: "Dedicated lifting platforms, competition bumper plates, and knurled steel barbells serviced every morning.",
    },
    {
      title: "Movement Onboarding",
      text: "Every new member begins with a 45-minute mobility screen and a clear training plan matched to their starting level.",
    },
    {
      title: "Small-Group Coaching",
      text: "Floor classes are capped at twelve participants so every athlete receives direct coaching cues on posture and pacing.",
    },
    {
      title: "Recovery & Amenities",
      text: "Infrared sauna, cold plunge access, clean rainfall showers, secure lockers, and filtered hydration stations included.",
    },
  ],

  schedule: {
    Mon: [
      { time: "06:30 AM", title: "Barbell Foundations", coach: "Vikram Rao", studio: "Strength Floor", level: "Intermediate" },
      { time: "07:45 AM", title: "Kinetic 45 Intervals", coach: "Meera Nair", studio: "Engine Room", level: "High Output" },
      { time: "12:30 PM", title: "Upper Body Strength", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
      { time: "06:00 PM", title: "Athletic Conditioning", coach: "Meera Nair", studio: "Turf Lane", level: "High Output" },
      { time: "07:30 PM", title: "Mobility Reset", coach: "Meera Nair", studio: "Recovery Suite", level: "Restorative" },
    ],
    Tue: [
      { time: "06:30 AM", title: "Lower Body Power", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
      { time: "08:00 AM", title: "Kettlebell Mechanics", coach: "Meera Nair", studio: "Turf Lane", level: "Intermediate" },
      { time: "05:30 PM", title: "Engine Builder Circuit", coach: "Meera Nair", studio: "Engine Room", level: "High Output" },
      { time: "07:00 PM", title: "Hypertrophy Block", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
    ],
    Wed: [
      { time: "06:30 AM", title: "Olympic Lift Clinic", coach: "Vikram Rao", studio: "Platforms", level: "Intermediate" },
      { time: "07:45 AM", title: "Kinetic 45 Intervals", coach: "Meera Nair", studio: "Engine Room", level: "High Output" },
      { time: "06:00 PM", title: "Push and Pull Strength", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
      { time: "07:30 PM", title: "Spine and Hip Mobility", coach: "Meera Nair", studio: "Recovery Suite", level: "Restorative" },
    ],
    Thu: [
      { time: "06:30 AM", title: "Deadlift & Posterior Chain", coach: "Vikram Rao", studio: "Strength Floor", level: "Intermediate" },
      { time: "08:00 AM", title: "Sled and Carry Circuit", coach: "Meera Nair", studio: "Turf Lane", level: "High Output" },
      { time: "05:30 PM", title: "Aerobic Base Row", coach: "Meera Nair", studio: "Engine Room", level: "All Levels" },
      { time: "07:00 PM", title: "Core and Stability", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
    ],
    Fri: [
      { time: "06:30 AM", title: "Full-Body Athletic", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
      { time: "07:45 AM", title: "Friday Team Metcon", coach: "Meera Nair", studio: "Engine Room", level: "High Output" },
      { time: "06:00 PM", title: "Loaded Carry Finishers", coach: "Vikram Rao", studio: "Turf Lane", level: "High Output" },
      { time: "07:30 PM", title: "Breathwork and Contrast", coach: "Meera Nair", studio: "Recovery Suite", level: "Restorative" },
    ],
    Sat: [
      { time: "08:00 AM", title: "Weekend Barbell Club", coach: "Vikram Rao", studio: "Platforms", level: "All Levels" },
      { time: "09:30 AM", title: "Partner Conditioning", coach: "Meera Nair", studio: "Turf Lane", level: "High Output" },
      { time: "11:00 AM", title: "Deep Mobility Reset", coach: "Meera Nair", studio: "Recovery Suite", level: "Restorative" },
    ],
    Sun: [
      { time: "08:30 AM", title: "Open Strength Floor", coach: "Vikram Rao", studio: "Strength Floor", level: "All Levels" },
      { time: "10:00 AM", title: "Sauna and Mobility", coach: "Meera Nair", studio: "Recovery Suite", level: "Restorative" },
    ],
  },

  coaches: [
    {
      name: "[Head Coach Name]",
      role: "Head of Strength & Performance",
      credentials: "Replace with real certifications and years of coaching",
      bio: "Use this profile block to showcase your head trainer's lifting background, real client coaching style, and weekly class focus.",
      slotLabel: "Insert real portrait (4:5)",
    },
    {
      name: "[Lead Coach Name]",
      role: "Conditioning & Mobility Lead",
      credentials: "Replace with real certifications and years of coaching",
      bio: "Real member trust rises sharply when prospective clients see the actual coaches who greet them on the gym floor every morning.",
      slotLabel: "Insert real portrait (4:5)",
    },
  ],

  plans: [
    {
      id: "open-floor",
      name: "Open Floor",
      audience: "Independent lifters",
      priceMonthlyINR: 3499,
      priceMonthlyUSD: 69,
      included: "Full gym floor, movement onboarding screen, showers, lockers, and workout tracking.",
      cta: "Enquire",
    },
    {
      id: "coaching-plus",
      name: "All-Access Club",
      audience: "Members joining classes & recovery",
      priceMonthlyINR: 5999,
      priceMonthlyUSD: 119,
      featured: true,
      included: "Open floor access plus unlimited 12-person classes, sauna and cold plunge lounge, and bi-weekly check-ins.",
      cta: "Book 3-Day Trial",
    },
    {
      id: "private-pt",
      name: "Personal Training",
      audience: "1-on-1 coached progression",
      priceMonthlyINR: 14999,
      priceMonthlyUSD: 289,
      included: "All-Access privileges plus eight private coaching sessions per month, nutrition plan, and dedicated locker.",
      cta: "Request Tour",
    },
  ],

  faqs: [
    {
      q: "How does the free 3-day trial pass work?",
      a: "Pick a preferred time slot using the booking form. You get three consecutive days of floor access, one coach-led class, and a guided walk-through with no card required.",
    },
    {
      q: "Do beginners fit into strength and conditioning classes?",
      a: "Yes. Every movement is scaled to your current mobility and strength during onboarding, and coaches adjust loads station by station.",
    },
    {
      q: "Can memberships be paused for travel?",
      a: "Members on active plans can pause for up to 60 days per calendar year by speaking with the front desk or messaging WhatsApp support.",
    },
    {
      q: "Are showers, lockers, and parking available?",
      a: "Complimentary parking, rainfall showers, secure lockers, and filtered water stations are included with all memberships.",
    },
  ],
};
