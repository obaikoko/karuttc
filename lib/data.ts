// lib/data.ts — Karu TTC site content

export const CLUB_NAME = "Karu Table Tennis Club";
export const CLUB_SHORT = "Karu TTC";
export const CLUB_TAGLINE = "Where Champions Are Made.";
export const CLUB_ADDRESS = "Behind World Gate Shopping Centre, Karu, Abuja, Nigeria";
export const CLUB_EMAIL = "hello@karottc.ng";
export const CLUB_PHONE = "+234 801 234 5678";
export const CLUB_HOURS = "Mon–Sat: 4pm–10pm  ·  Sun: 10am–2pm";

export const STATS = [
  { value: "46", label: "Active Members" },
  { value: "2", label: "Head Coaches" },
  { value: "10+", label: "Tournaments" },
  { value: "1", label: "Family" },
];

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Schedule", href: "/schedule" },
  { label: "Coaches", href: "/coaches" },
  { label: "Members", href: "/members" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const LEADERSHIP = [
  {
    title: "Chairman",
    name: "Ismaila Shuaibu",
    nickname: "Fan Zhendong",
    icon: "👑",
  },
  {
    title: "Vice Chairman",
    name: "Alpha Styler",
    nickname: "Alfa Styler",
    icon: "🥈",
  },
];

export const COACHES = [
  {
    slug: "sharafa-mip",
    name: "Sharafa",
    nickname: "MIP",
    role: "Head Coach",
    specialty: "Technical Training",
    icon: "🏓",
    bio: "Sharafa brings sharp technique and deep knowledge of the game to every session at Karu TTC. Known by members as MIP, he is dedicated to developing players of all levels with precision-focused coaching that builds correct habits from day one.",
    highlights: [
      "Technical stroke correction",
      "Serve and return mastery",
      "Footwork patterns & positioning",
      "Beginner to intermediate development",
      "Individual player assessment",
    ],
    color: "#FF6B35",
  },
  {
    slug: "mof",
    name: "MOF",
    nickname: "Man on Fire",
    role: "Coach",
    specialty: "Competitive & High-Intensity Play",
    icon: "🔥",
    bio: "MOF — Man on Fire — lives up to his name on the table. His energetic, high-intensity coaching style pushes players to unlock their competitive edge and find their fire in every match. Sessions with MOF are tough, fun, and always productive.",
    highlights: [
      "High-intensity competitive drills",
      "Match pressure training",
      "Attack and counter-attack systems",
      "Tournament mental preparation",
      "Physical conditioning for TT",
    ],
    color: "#FFD700",
  },
];

export const MEMBERS = [
  { id: 1,  name: "Alfa Styler" },
  { id: 2,  name: "Ruth JPS" },
  { id: 3,  name: "CS1" },
  { id: 4,  name: "BlackChef" },
  { id: 5,  name: "Fanzhendong" },
  { id: 6,  name: "Jesse" },
  { id: 7,  name: "Sir Mozea" },
  { id: 8,  name: "Denzine" },
  { id: 9,  name: "Int. Umpire" },
  { id: 10, name: "42Years" },
  { id: 11, name: "Sam Gayya" },
  { id: 12, name: "Oga Shehu" },
  { id: 13, name: "MiP DBM" },
  { id: 14, name: "Siyabonga" },
  { id: 15, name: "Curver" },
  { id: 16, name: "M. Lefter" },
  { id: 17, name: "Randy Orton" },
  { id: 18, name: "Dr Light" },
  { id: 19, name: "Pepe" },
  { id: 20, name: "Aliyu Malali" },
  { id: 21, name: "Bala" },
  { id: 22, name: "Chigozie" },
  { id: 23, name: "Nony" },
  { id: 24, name: "MOF" },
  { id: 25, name: "Tunbosun" },
  { id: 26, name: "God'sPower" },
  { id: 27, name: "Mr Adams" },
  { id: 28, name: "Ene Frantina" },
  { id: 29, name: "August LH" },
  { id: 30, name: "I PVC Igwe" },
  { id: 31, name: "Sagio Ramos" },
  { id: 32, name: "Fumi JS" },
  { id: 33, name: "Oloye" },
  { id: 34, name: "Gabriel NH" },
  { id: 35, name: "2iC Aleeeeh" },
  { id: 36, name: "Sunshine" },
  { id: 37, name: "Big Sam" },
  { id: 38, name: "Uche Venza" },
  { id: 39, name: "Vivian" },
  { id: 40, name: "Ugo D Rock" },
  { id: 41, name: "Crd Ola" },
  { id: 42, name: "JK OTT" },
  { id: 43, name: "Baba Robo" },
  { id: 44, name: "SholaSmasher" },
  { id: 45, name: "Tim Dav" },
  { id: 46, name: "Richard" },
];

export const PROGRAMS = [
  {
    slug: "beginners",
    title: "Beginners Training",
    level: "Beginner",
    description: "New to table tennis? Start here. Learn grip, stance, and basic strokes in a welcoming environment with no experience required.",
    longDescription: "Our beginner sessions are the perfect entry point into table tennis. You will learn proper grip technique, balanced stance, forehand and backhand drives, and basic serving rules. Sessions are relaxed but structured, ensuring every new player builds confidence at the table from day one.",
    sessions: "Weekly",
    age: "All ages",
    duration: "90 min",
    fee: "Contact us",
    color: "#FF6B35",
    icon: "🏓",
    highlights: [
      "No experience needed",
      "Friendly, welcoming group",
      "Foundations of grip and stance",
      "Basic strokes and serving",
      "Free first session",
    ],
  },
  {
    slug: "intermediate",
    title: "Intermediate Play",
    level: "Intermediate",
    description: "Ready to level up? Work on advanced techniques, match strategy, and consistency with structured drills and coaching.",
    longDescription: "For players who have the basics down and want to sharpen their game. Sessions focus on topspin and backspin control, serve-return patterns, tactical positioning, and building consistency under pressure. Regular internal matches let you test your progress against fellow members.",
    sessions: "Multiple per week",
    age: "All ages",
    duration: "2 hours",
    fee: "Contact us",
    color: "#00D4FF",
    icon: "⚡",
    highlights: [
      "Topspin & backspin control",
      "Tactical match play",
      "Internal club competitions",
      "Serve and return patterns",
      "Footwork and positioning",
    ],
  },
  {
    slug: "competitive",
    title: "Competitive Training",
    level: "Advanced",
    description: "Train hard, compete harder. High-intensity drills and match preparation for players targeting tournaments.",
    longDescription: "Our competitive players train with purpose. Sessions include high-intensity multiball drills, third-ball attack systems, physical conditioning, and preparation for external tournaments. Coaches Sharafa MIP and MOF push players to reach their ceiling and beyond.",
    sessions: "Regular",
    age: "All ages",
    duration: "2+ hours",
    fee: "Contact us",
    color: "#FFD700",
    icon: "🥇",
    highlights: [
      "Tournament preparation",
      "Multiball training drills",
      "Physical conditioning",
      "Match analysis",
      "Coach-led intensive sessions",
    ],
  },
  {
    slug: "open-play",
    title: "Open Play",
    level: "All Levels",
    description: "Just come and play. Open tables for members to practice, rally, and enjoy the game at their own pace.",
    longDescription: "Open play sessions are available for all members to come in, warm up, and play freely. Pair up with other members, work on specific shots, or just enjoy a good rally. These sessions are a great way to build consistency and community at the same time.",
    sessions: "Weekly",
    age: "All ages",
    duration: "Flexible",
    fee: "Members only",
    color: "#7CFF6B",
    icon: "🎯",
    highlights: [
      "Relaxed, social atmosphere",
      "All skill levels welcome",
      "Great for building consistency",
      "Meet and play new members",
      "Flexible session length",
    ],
  },
];

export const SCHEDULE = [
  {
    day: "Monday",
    sessions: [
      { time: "4:00 – 6:00pm", name: "Beginner & Intermediate", coach: "Sharafa MIP", level: "All Levels" },
      { time: "6:00 – 9:00pm", name: "Open Play", coach: "Open", level: "All Levels" },
    ],
  },
  {
    day: "Tuesday",
    sessions: [
      { time: "4:00 – 9:00pm", name: "Training & Open Play", coach: "MOF", level: "All Levels" },
    ],
  },
  {
    day: "Wednesday",
    sessions: [
      { time: "4:00 – 6:00pm", name: "Competitive Training", coach: "Sharafa MIP", level: "Advanced" },
      { time: "6:00 – 9:00pm", name: "Open Play", coach: "Open", level: "All Levels" },
    ],
  },
  {
    day: "Thursday",
    sessions: [
      { time: "4:00 – 9:00pm", name: "Training & Open Play", coach: "MOF", level: "All Levels" },
    ],
  },
  {
    day: "Friday",
    sessions: [
      { time: "4:00 – 6:00pm", name: "Technique Session", coach: "Sharafa MIP", level: "Intermediate" },
      { time: "6:00 – 9:00pm", name: "All Members Open Play", coach: "Open", level: "All Levels" },
    ],
  },
  {
    day: "Saturday",
    sessions: [
      { time: "9:00am – 1:00pm", name: "Weekend Training", coach: "Sharafa MIP & MOF", level: "All Levels" },
      { time: "1:00 – 4:00pm", name: "Competitive Drills", coach: "MOF", level: "Advanced" },
    ],
  },
  {
    day: "Sunday",
    sessions: [
      { time: "10:00am – 2:00pm", name: "Open Play", coach: "Self-directed", level: "All Levels" },
    ],
  },
];

export const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1534158914592-062992fbe900?w=800&q=80", thumb: "https://images.unsplash.com/photo-1534158914592-062992fbe900?w=400&q=70", alt: "Player in action", category: "Action" },
  { src: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800&q=80", thumb: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&q=70", alt: "Training session", category: "Training" },
  { src: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80", thumb: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=70", alt: "Tournament match", category: "Tournament" },
  { src: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80", thumb: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&q=70", alt: "Table tennis rally", category: "Action" },
  { src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80", thumb: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=70", alt: "Focus and form", category: "Training" },
  { src: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=800&q=80", thumb: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=400&q=70", alt: "Competitive play", category: "Tournament" },
  { src: "https://images.unsplash.com/photo-1593786820985-2f5d4dee0f34?w=800&q=80", thumb: "https://images.unsplash.com/photo-1593786820985-2f5d4dee0f34?w=400&q=70", alt: "Match point", category: "Tournament" },
  { src: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=800&q=80", thumb: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=400&q=70", alt: "Spin serve", category: "Action" },
  { src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80", thumb: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=70", alt: "Coaching drill", category: "Training" },
];
