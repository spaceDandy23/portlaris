export type VideoProject = {
  id: string;
  discipline: string;
  title: string;
  detail: string;
  format: string;
  src: string;
  poster: string;
  thumbnail?: string;
  shape: "square" | "landscape";
  featured: boolean;
  visible: boolean;
  order: number;
};

export type DevelopmentProject = {
  id: string;
  type: string;
  title: string;
  organization: string;
  description: string;
  stack: string[];
  impact: string;
  liveUrl?: string;
  linkLabel?: string;
  visible: boolean;
  order: number;
};

export type PortfolioContent = {
  general: {
    heroEyebrow: string;
    heroTitleFirst: string;
    heroTitleSecond: string;
    heroIntro: string;
    developmentLeadFirst: string;
    developmentLeadSecond: string;
    developmentSummary: string;
    profileStatement: string;
    bioFirst: string;
    bioSecond: string;
    contactLeadFirst: string;
    contactLeadSecond: string;
    contactIntro: string;
    availability: string;
  };
  contact: {
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    linkedInUrl: string;
    linkedInLabel: string;
  };
  videoServices: string[];
  developmentServices: string[];
  projects: VideoProject[];
  developmentWork: DevelopmentProject[];
};

export const defaultPortfolioContent: PortfolioContent = {
  general: {
    heroEyebrow: "SOFTWARE DEVELOPER / VIDEO EDITOR\nPHILIPPINES / GMT+8",
    heroTitleFirst: "SOFTWARE",
    heroTitleSecond: "MOTION",
    heroIntro:
      "I build and maintain production mobile and web applications using React Native, React, Expo, Laravel, and Supabase. I also work in video editing and motion graphics, with the same focus on clarity, polish, and shipping work that holds up in production.",
    developmentLeadFirst: "I build software people actually use.",
    developmentLeadSecond: "From mobile apps to web platforms and backend systems.",
    developmentSummary:
      "My work spans production React Native apps, React web applications, Laravel APIs, Supabase/Postgres, authentication, debugging, and release work. I am comfortable taking over existing codebases, tracing issues, and continuing development without breaking what already works.",
    profileStatement: "Software development first. Motion and editing as a creative edge.",
    bioFirst:
      "I'm Carlos Polaris R. Lubrica, a software developer based in the Philippines working primarily across mobile and web development. I currently work with React Native, Expo, React, Laravel, Firebase, and Supabase, with hands-on experience maintaining an inherited production mobile codebase and shipping Android releases.",
    bioSecond:
      "I also work in video editing and motion graphics. That background shapes how I think about interfaces, product polish, pacing, communication, and the overall feel of the things I build.",
    contactLeadFirst: "LET'S BUILD",
    contactLeadSecond: "SOMETHING USEFUL.",
    contactIntro:
      "If you need help with a mobile app, web product, backend system, or video project, send me what you're trying to ship.",
    availability: "AVAILABLE FOR PROJECTS",
  },
  contact: {
    email: "carlospolarislubrica@gmail.com",
    phoneDisplay: "0993 847 9533",
    phoneHref: "+639938479533",
    linkedInUrl: "https://www.linkedin.com/in/lubrica-carlos-polaris-r-74aa9429a/",
    linkedInLabel: "View developer profile",
  },
  videoServices: [
    "Video Editing",
    "Motion Graphics",
    "SaaS & Product Videos",
    "Short-Form Content",
  ],
  developmentServices: [
    "React Native & Expo",
    "React & TypeScript",
    "Next.js (Foundational)",
    "Framer",
    "Laravel & REST APIs",
    "Supabase / PostgreSQL / RLS",
    "Firebase & Native Integrations",
    "Android / Google Play",
  ],
  projects: [
    {
      id: "gummygum",
      discipline: "Brand motion",
      title: "GummyGum Motion",
      detail: "Logo animation / Kinetic type / Social graphics",
      format: "MOTION DESIGN EXERCISE",
      src: "/work/gummygum-motion-graphics.mp4",
      poster: "/work/gummygum-motion-graphics.jpg",
      thumbnail: "/work/gummygum-selected.png",
      shape: "square",
      featured: true,
      visible: true,
      order: 0,
    },
    {
      id: "trailer-ii",
      discipline: "Brand motion",
      title: "Motion Graphics Trailer II",
      detail: "Kinetic type / Transitions / Event graphics",
      format: "MOTION DESIGN EXERCISE",
      src: "/work/motion-graphics-trailer-2.mp4",
      poster: "/work/motion-graphics-trailer-2.jpg",
      thumbnail: "/work/trailer-selected.png",
      shape: "square",
      featured: true,
      visible: true,
      order: 1,
    },
    {
      id: "heart-to-heart",
      discipline: "Animated edit",
      title: "Heart to Heart",
      detail: "2D animation / Typography / Emotional pacing",
      format: "PERSONAL MOTION STUDY",
      src: "/work/heart-to-heart.mp4",
      poster: "/work/heart-to-heart.jpg",
      shape: "landscape",
      featured: false,
      visible: true,
      order: 2,
    },
    {
      id: "vampire",
      discipline: "Editorial motion",
      title: "Vampire",
      detail: "Collage / Kinetic type / Dramatic pacing",
      format: "PERSONAL MOTION STUDY",
      src: "/work/vampire-motion-graphics.mp4",
      poster: "/work/vampire-motion-graphics.jpg",
      shape: "square",
      featured: false,
      visible: true,
      order: 3,
    },
    {
      id: "hatsune-miku",
      discipline: "Character edit",
      title: "Hatsune Miku",
      detail: "Compositing / Character motion / Social format",
      format: "PERSONAL MOTION STUDY",
      src: "/work/hatsune-miku.mp4",
      poster: "/work/hatsune-miku.jpg",
      shape: "square",
      featured: false,
      visible: true,
      order: 4,
    },
    {
      id: "whiplash",
      discipline: "Cinematic motion",
      title: "Whiplash Motion Study",
      detail: "Typography / Editorial compositing / Sound-led pacing",
      format: "PERSONAL MOTION STUDY",
      src: "/work/whiplash-motion-graphics.mp4",
      poster: "/work/whiplash-motion-graphics.jpg",
      shape: "landscape",
      featured: false,
      visible: true,
      order: 5,
    },
  ],
  developmentWork: [
    {
      id: "juanflix",
      type: "Production React Native app",
      title: "JuanFlix for Android",
      organization: "Film Development Council of the Philippines",
      description:
        "Maintain and improve the Android app for JuanFlix, FDCP's streaming platform for Filipino films. Developed features for video playback, offline downloads, and Chromecast support, fixed bugs and crashes, and helped deliver updates on Google Play.",
      stack: ["React Native", "Expo", "TypeScript", "Firebase", "Android", "Google Play"],
      impact: "VIDEO STREAMING / OFFLINE VIEWING / APP MAINTENANCE",
      liveUrl: "https://play.google.com/store/apps/details?id=com.fdcp.juanflix",
      linkLabel: "VIEW ON GOOGLE PLAY",
      visible: true,
      order: 0,
    },
    {
      id: "altras",
      type: "Offline-first educational React web app",
      title: "ALTRAS",
      organization: "Independent client project",
      description:
        "Built an interactive math learning web app where students work through lessons, complete activities, and track progress locally. Includes offline-first lesson content, scoring, and prerequisite-based lesson unlocking.",
      stack: ["React", "TypeScript", "Vite", "Dexie", "IndexedDB", "Vercel"],
      impact: "INTERACTIVE LEARNING / OFFLINE PROGRESS / LESSON ACTIVITIES",
      liveUrl: "https://altras.vercel.app/",
      linkLabel: "VIEW LIVE DEMO",
      visible: true,
      order: 1,
    },
    {
      id: "common-canvas",
      type: "Realtime collaborative web app",
      title: "Common Canvas",
      organization: "Independent portfolio project",
      description:
        "A collaborative drawing app where multiple users can draw together on a shared canvas in real time. Features live cursor tracking, synchronized drawing, automatic saving, and recovery after reconnecting.",
      stack: ["React", "Vite", "WebSockets", "Node.js", "Express", "MongoDB", "Render", "Vercel"],
      impact: "LIVE COLLABORATION / SHARED DRAWING / SAVED CANVASES",
      liveUrl: "https://live-cursor-drawing.vercel.app/",
      linkLabel: "VIEW LIVE DEMO",
      visible: true,
      order: 2,
    },
    {
      id: "agricultural-analysis",
      type: "AI-integrated mobile app",
      title: "Agricultural Analysis App",
      organization: "Benguet State University",
      description:
        "Led development of a mobile app that uses an AI model to analyze agricultural produce. Turned interface designs into a working cross-platform application.",
      stack: ["React Native", "Expo", "SQLite", "AI integration"],
      impact: "MOBILE DEVELOPMENT / AI-POWERED ANALYSIS",
      visible: true,
      order: 3,
    },
    {
      id: "it-equipment-borrowing",
      type: "Internal QR-based web system",
      title: "IT Equipment Borrowing System",
      organization: "Film Development Council of the Philippines",
      description:
        "Built a web system for FDCP employees to borrow and return IT equipment using QR codes. Supports equipment requests, approval workflows, inventory status tracking, and borrowing history.",
      stack: ["Laravel", "Livewire", "MySQL", "SSO", "QR workflow"],
      impact: "EQUIPMENT TRACKING / QR CODES / APPROVAL WORKFLOWS",
      visible: true,
      order: 4,
    },
    {
      id: "fdcp-document-tracker",
      type: "Internal document routing system",
      title: "FDCP Document Tracking System",
      organization: "Film Development Council of the Philippines",
      description:
        "Built an internal web app for routing documents across FDCP divisions. Staff can see who is handling a document, acknowledge receipt, or return it for revision. Each document keeps a permanent tracking number, version history, and a record of its handoffs.",
      stack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "FDCP SSO"],
      impact: "CROSS-DIVISION ROUTING / DOCUMENT VERSION HISTORY / AUDIT TRAIL",
      visible: true,
      order: 5,
      liveUrl: "https://dts.fdcp.ph/",
    },
    {
      id: "rfid-attendance",
      type: "Real-time web system",
      title: "RFID Attendance Platform",
      organization: "Independent academic project",
      description:
        "Built an RFID-based attendance system that records student check-ins in real time and automatically sends SMS updates to guardians.",
      stack: ["Laravel", "MariaDB", "REST APIs", "SMS integration"],
      impact: "RFID ATTENDANCE / AUTOMATED SMS ALERTS",
      visible: true,
      order: 6,
    },
    
  ],
};
