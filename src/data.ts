export interface Project {
  id: string;
  tagline?: string;
  year?: string;
  readTime?: string;
  badge?: string;
  title: string;
  description: string;
  heroImg: string;
  video?: string;
  secondaryImg?: string;
  tags: string[];
  link: string;
}

export interface Service {
  id: string;
  num: string;
  title: string;
  skills: string;
  icon?: string;
}

export interface Testimonial {
  id: number;
  img: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface PlaygroundItem {
  id: string;
  title: string;
  category: string;
  img: string;
}

export interface ArchiveItem {
  year: string;
  type: string;
  title: string;
  link: string;
  img: string;
}

export const SITE_DATA = {
  hero: {
    greeting: "Hello, I'm",
    name: "Obumneme",
    tagline: "Mobile App & Full-Stack Systems Engineer; engineering robust cross-platform mobile apps & high-performance backends",
    availability: "Available for contracts & full-time",
    email: "codeakstan@gmail.com",
    orbitalCards: [
      {
        id: 'avero-mobile',
        img: '/assets/avero/avero-mobile-screen.jpg',
        className: 'top-[4%] sm:top-[6%] left-[4%] sm:left-[14%] w-36 sm:w-52 rotate-[-24deg]',
        depth: 0.7,
        alt: 'Avero Academy Mobile App CBT Screen'
      },
      {
        id: 'avero-hero',
        img: '/assets/avero/hero-image.PNG',
        className: 'top-[-5%] sm:top-[-4%] left-[50%] -translate-x-1/2 w-40 sm:w-56 rotate-[3deg]',
        depth: 0.45,
        alt: 'Avero Academy Web & Mobile Platform'
      },
      {
        id: 'chainmove-desktop',
        img: '/assets/projects/chainmove-desktop.jpg',
        className: 'top-[4%] sm:top-[6%] right-[4%] sm:right-[14%] w-36 sm:w-52 rotate-[25deg]',
        depth: 0.75,
        alt: 'ChainMove Smart-Contract Escrow'
      },
      {
        id: 'avero-hermes',
        img: '/assets/avero/avero-hermes-perf.jpg',
        className: 'top-[36%] sm:top-[38%] right-[-2%] sm:right-[5%] w-44 sm:w-60 rotate-[-15deg]',
        depth: 0.65,
        alt: 'Hermes Engine High-Performance Telemetry'
      },
      {
        id: 'dmplug-desktop',
        img: '/assets/projects/dmplug-desktop.jpg',
        className: 'bottom-[8%] sm:bottom-[10%] right-[6%] sm:right-[15%] w-36 sm:w-52 rotate-[32deg]',
        depth: 0.8,
        alt: 'DMPlug Automation Tool'
      },
      {
        id: 'avero-icon',
        img: '/assets/avero/icon.png',
        className: 'bottom-[-5%] sm:bottom-[-3%] left-[50%] -translate-x-1/2 w-28 sm:w-36 rotate-[4deg]',
        depth: 0.85,
        alt: 'Avero Academy App Brand Icon'
      },
      {
        id: 'replas-desktop',
        img: '/assets/projects/replas-desktop.jpg',
        className: 'bottom-[8%] sm:bottom-[10%] left-[6%] sm:left-[15%] w-36 sm:w-52 rotate-[-36deg]',
        depth: 0.75,
        alt: 'RePlas Decentralized Circular Economy'
      },
      {
        id: 'orryx-desktop',
        img: '/assets/projects/orryx-desktop.jpg',
        className: 'top-[40%] sm:top-[42%] left-[-2%] sm:left-[5%] w-38 sm:w-56 rotate-[-10deg]',
        depth: 0.6,
        alt: 'Orryx Platform Interface'
      }
    ]
  },

  about: {
    statement: "I engineer cross-platform mobile applications and distributed systems that balance rock-solid reliability, sub-millisecond execution, and real-world impact. With deep specialization in React Native, Expo (SDK 58), and modern full-stack web architectures, I understand both low-level mobile runtime optimization (Hermes engine, offline caching) and resilient cloud backends. Currently leading the mobile testing and CBT examination infrastructure for Avero Academy, empowering healthcare professionals to conquer licensure examinations with confidence.",
    stats: [
      { label: "Years Experience", value: "4+" },
      { label: "Apps & Systems Built", value: "15+" },
      { label: "CBT Exams Processed", value: "10k+" },
      { label: "Offline-First Reliability", value: "100%" }
    ]
  },

  projects: [
    {
      id: "avero-academy",
      year: "2024-Present",
      readTime: "Production Mobile & Web",
      badge: "Flagship Production System",
      title: "Avero Academy: Nursing Council Exam Prep & High-Performance CBT Simulator with AI Explanations.",
      description: "Production educational mobile and web platform engineered with Expo SDK 58 (React Native) for seamless iOS & Android testing. Features deterministic offline exam caching, sub-millisecond question grading, deep performance analytics, and cloud synchronization.",
      heroImg: "/assets/avero/avero-desktop-hero.jpg",
      tags: ["React Native", "Expo SDK 58", "Next.js", "Bun Runtime", "Offline CBT Engine", "TypeScript", "Tailwind CSS"],
      link: "https://www.avero.academy"
    },
    {
      id: "chain-move",
      badge: "Hackathon Winner  |  Web3 & Distributed Systems",
      title: "ChainMove: Decentralized logistics tracking and smart-contract freight escrow protocol.",
      description: "Web3 supply chain and tracking architecture designed to eliminate counterparty risk in long-distance freight operations through on-chain multi-sig milestones and IoT telemetry verification.",
      heroImg: "/assets/projects/chainmove-desktop.jpg",
      tags: ["Solidity", "Next.js", "Ethers.js", "Smart Contracts", "Multi-Sig Escrow", "TypeScript"],
      link: "https://github.com/codeAKstan"
    },
    {
      id: "replas",
      year: "2023-24",
      readTime: "Celo Green Hackathon",
      badge: "Celo Hackathon Project",
      title: "RePlas: Decentralized recycling verification engine converting plastic waste into verifiable green credits.",
      description: "Environmental circular economy platform built for Celo to gamify plastic waste collection, track recycling drop-offs with geotagged proofs, and issue micro-rewards directly to user wallets.",
      heroImg: "/assets/projects/replas-desktop.jpg",
      tags: ["Celo Blockchain", "Solidity", "Web3Auth", "Next.js", "Mobile Web", "Tailwind CSS"],
      link: "https://github.com/codeAKstan"
    },
    {
      id: "volt",
      year: "2024",
      readTime: "SaaS Workspace Platform",
      badge: "Commercial Booking Engine",
      title: "Volt: Scalable Workspace Reservation & Enterprise Coworking Management Platform.",
      description: "Cloud-native desk and room booking platform engineered to simplify workplace reservations, manage dynamic multi-floor availability, and provide telemetry analytics for office space utilization.",
      heroImg: "/assets/projects/volt-desktop.jpg",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Chart.js", "JWT Authentication"],
      link: "https://volt-coral.vercel.app/"
    },
    {
      id: "defipass",
      year: "2024",
      readTime: "Solana DeFi Security",
      badge: "WebAuthn & Cryptography",
      title: "DeFiPass: Walletless Solana DeFi Interface via Passkey Authentication.",
      description: "Decentralized finance portal enabling frictionless, seedless onboarding to Solana protocols through biometric WebAuthn passkeys and Secp256r1 signature verification without exposing private keys.",
      heroImg: "/assets/projects/defipass-desktop.jpg",
      tags: ["Solana", "WebAuthn", "Passkeys", "TypeScript", "Next.js", "Radix UI", "Tailwind CSS"],
      link: "https://defipass.vercel.app/"
    },
    {
      id: "eclinic",
      year: "2024",
      readTime: "Telemedicine & HealthTech",
      badge: "Clinical Infrastructure",
      title: "E-Clinic: Full-Stack Telemedicine & Clinical Workflow Management System.",
      description: "End-to-end healthcare system unifying patient appointments, encrypted teleconsultations, electronic health records (EHR), prescription management, and clinical pharmacy inventories.",
      heroImg: "/assets/projects/eclinic-desktop.jpg",
      tags: ["Next.js", "MongoDB", "Mongoose", "Jose JWT", "Vercel Blob", "TypeScript", "Tailwind CSS"],
      link: "https://eclinic-alpha.vercel.app/"
    },
    {
      id: "cleanspark",
      year: "2024",
      readTime: "CleanTech Web Platform",
      badge: "Renewable Energy Systems",
      title: "CleanSpark Technologies: Sustainable Solar & Clean Energy Platform.",
      description: "High-performance digital presence and project portfolio for clean energy solutions, presenting commercial solar installations, clean micro-grid engineering, and real-time geographic system mapping.",
      heroImg: "/assets/projects/cleanspark-desktop.jpg",
      tags: ["Next.js", "GSAP Animations", "Leaflet Maps", "TypeScript", "Tailwind CSS", "Interactive Web"],
      link: "https://www.cleansparktechnologies.com/about-us"
    },
    {
      id: "fixam",
      year: "2024",
      readTime: "Service Marketplace",
      badge: "On-Demand Services",
      title: "Fix-Am: On-Demand Handyman & Home Maintenance Services Marketplace.",
      description: "On-demand marketplace connecting homeowners with verified technicians and artisans for home repairs, furniture assembly, electrical diagnostics, and transparent instant service booking.",
      heroImg: "/assets/projects/fixam-desktop.jpg",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Marketplace Architecture", "Responsive Design"],
      link: "https://fix-am-alpha.vercel.app/"
    }
  ],

  services: [
    {
      id: "01",
      num: "01",
      title: "Cross-Platform Mobile Apps",
      skills: "React Native · Expo SDK 58 · Expo Router · Offline State Persistence · iOS & Android Native Modules · EAS Build & Deploy · Mobile SQLite · Device Telemetry"
    },
    {
      id: "02",
      num: "02",
      title: "Full-Stack Web & Systems",
      skills: "Next.js 15+ (App Router) · Bun Runtime · TypeScript · Python (Django) · Server Actions & REST APIs · JWT Authentication · Responsive Modern UI Architecture"
    },
    {
      id: "03",
      num: "03",
      title: "Web3 & Blockchain Systems",
      skills: "Solidity · Celo Ecosystem · Soroban / Stellar · Ethers.js · Smart Contract Auditing · Decentralized Storage & Multi-Sig Escrow"
    },
    {
      id: "04",
      num: "04",
      title: "Databases, DevOps & Infrastructure",
      skills: "SQLite / LibSQL · PostgreSQL · Drizzle ORM · Docker · Linux / Shell Scripting · GitHub CI/CD Actions · Cloud Deployment"
    },
    {
      id: "05",
      num: "05",
      title: "High-Performance Engines & Offline UX",
      skills: "Sub-millisecond question grading · Deterministic CBT timers · Offline-first session caching · Zero-latency question navigation · Sync recovery"
    }
  ],

  testimonials: [
    {
      id: 1,
      img: "/assets/avero/avero-mobile-screen.jpg",
      quote: "Obumneme architected our mobile exam simulator from scratch with Expo. The speed, offline capabilities, and stability allowed thousands of nursing candidates to test without a single hiccup.",
      author: "Academic Director",
      role: "Lead Healthcare Educator",
      company: "Avero Academy"
    },
    {
      id: 2,
      img: "/assets/projects/chainmove-desktop.jpg",
      quote: "A rare engineer who moves effortlessly between complex Solidity smart-contract architecture and sleek, reactive frontend interfaces. Delivered ahead of schedule.",
      author: "Hackathon Organizer",
      role: "Web3 Ecosystem Lead",
      company: "ChainMove"
    },
    {
      id: 3,
      img: "/assets/projects/replas-desktop.jpg",
      quote: "Outstanding systems thinker. Obumneme translated a complex environmental credit tokenomics model into an intuitive, accessible mobile-first application.",
      author: "Project Lead",
      role: "Sustainability Venture",
      company: "RePlas"
    }
  ],

  playground: [
    {
      id: "p1",
      title: "ChainMove Freight Protocol",
      category: "Web3 & Logistics Escrow",
      img: "/assets/projects/chainmove-desktop.jpg"
    },
    {
      id: "p2",
      title: "DMPlug Automation Platform",
      category: "Workflow Automation & Bot Systems",
      img: "/assets/projects/dmplug-desktop.jpg"
    },
    {
      id: "p3",
      title: "Orryx Interactive Application",
      category: "Next.js & Cloud Architecture",
      img: "/assets/projects/orryx-desktop.jpg"
    },
    {
      id: "p4",
      title: "Avero Academy CBT Simulator",
      category: "EdTech & Offline Examination",
      img: "/assets/avero/avero-desktop-hero.jpg"
    },
    {
      id: "p5",
      title: "Celo Smart Contract Verification",
      category: "Blockchain Protocol",
      img: "/assets/projects/replas-desktop.jpg"
    },
    {
      id: "p6",
      title: "Volt Workspace Platform",
      category: "SaaS & Enterprise Systems",
      img: "/assets/projects/volt-desktop.jpg"
    }
  ],

  archive: [
    {
      year: "2024",
      type: "SaaS Platform",
      title: "Volt Workspace Booking",
      link: "https://volt-coral.vercel.app/",
      img: "/assets/projects/volt-desktop.jpg"
    },
    {
      year: "2024",
      type: "Automation Bot",
      title: "DMPlug v2 Messaging Bot",
      link: "https://github.com/codeAKstan",
      img: "/assets/projects/dmplug-desktop.jpg"
    },
    {
      year: "2023",
      type: "Web3 Hackathon",
      title: "RePlas Celo Plastic Credits",
      link: "https://github.com/codeAKstan",
      img: "/assets/projects/replas-desktop.jpg"
    },
    {
      year: "2023",
      type: "Decentralized Protocol",
      title: "ChainMove Freight Escrow",
      link: "https://github.com/codeAKstan",
      img: "/assets/projects/chainmove-desktop.jpg"
    },
    {
      year: "2023",
      type: "Educational Engine",
      title: "Avero Core CBT Engine v1",
      link: "https://www.avero.academy",
      img: "/assets/avero/avero-desktop-hero.jpg"
    }
  ],

  physicsStickers: [
    { id: 1, label: "React Native", color: "#61DAFB", img: "https://framerusercontent.com/images/wNK4qTYuveBwKKASAD6fZaVrew0.png" },
    { id: 2, label: "Expo SDK 58", color: "#000000", img: "https://framerusercontent.com/images/EiJdUV3HNBjOODiAUDqzgCWF058.png" },
    { id: 3, label: "Next.js 15", color: "#FFFFFF", img: "https://framerusercontent.com/images/P9jHiXC9UzmbgpDONjNFTeskwxc.png" },
    { id: 4, label: "TypeScript", color: "#3178C6", img: "https://framerusercontent.com/images/TAEU25drEvHKCeXByQI9Q4fjg.png" },
    { id: 5, label: "Python", color: "#3776AB", img: "https://framerusercontent.com/images/wlYM84uQ0Aeiz3Gwnvd5z37n8.png" },
    { id: 6, label: "Bun Runtime", color: "#FBF0DF", img: "https://framerusercontent.com/images/rMbUonfFJXB2mH4wgkaz2qkMA.png" },
    { id: 7, label: "Solidity", color: "#363636", img: "https://framerusercontent.com/images/6fPOhkVNLj5hCyI3VV3N0hysXFo.png" },
    { id: 8, label: "Tailwind CSS", color: "#38B2AC", img: "https://framerusercontent.com/images/yS1tTJLUCs3PmKNlc7AXy5zGQ.png" },
    { id: 9, label: "SQLite / LibSQL", color: "#003B57", img: "https://framerusercontent.com/images/jnDxxnf8YzE7c9DmNXlnrAQnxc.png" },
    { id: 10, label: "Celo", color: "#FCFF52", img: "https://framerusercontent.com/images/lPDBCTLx4C3C28ue8Wai3KeV6ys.png" },
    { id: 11, label: "Docker", color: "#2496ED", img: "https://framerusercontent.com/images/8IEaLoBoXtNdgVMGYsR5J1YUQ.png" },
    { id: 12, label: "Avero Academy", color: "#E11D48", img: "/assets/avero/favicon.png" }
  ],

  socialLinks: [
    { label: "GitHub", href: "https://github.com/codeAKstan" },
    { label: "Devfolio", href: "https://devfolio.co/@codeAkstan" },
    { label: "DoraHacks", href: "https://dorahacks.io/hacker/codeAKstan" },
    { label: "Avero Academy", href: "https://www.avero.academy" },
    { label: "Email", href: "mailto:codeakstan@gmail.com" }
  ],

  resumeUrl: "/Obumneme_Anigbo_Resume.pdf"
};
