import {
  mobile,
  backend,
  creator,
  web,
  typescript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  docker,
  marketmateFresh,
  marketmateSplitbuy,
  marketmateTracking,
  ambleverseNew,
  tachpae,
  elsoft,
  tega,
  ben,
  dara,
  cwt,
  tachpaeEvents,
  tachpaeRide,
  vegeelsvg,
} from "../assets";

export const profile = {
  name: "Toyin Oni",
  fullName: "Sheriffdeen (Toyin) Oni",
  role: "Co-Founder, COO & Full-Stack Systems Engineer",
  shortRole: "Systems & Full-Stack Engineer",
  availability: "Co-Founder & COO at MarketMate · Open to strategic engineering & advisory roles",
  summary:
    "Co-Founder, COO, and Full-Stack Systems Engineer who takes products from initial architecture to live App Store, Play Store, and production backend scale—owning mobile, web, admin control planes, and distributed APIs end to end.",
  overview:
    "I architect, build, and operate production software ecosystems from zero to launch. At MarketMate Connect Ltd, I serve as Co-Founder & COO while personally engineering the entire platform—a 40-module Node.js/TypeScript backend, live iOS & Android React Native app, real-time operations admin dashboard, and public web platform.",
  highlights: [
    { label: "Venture & Role", value: "Co-Founder & COO — MarketMate Connect Ltd" },
    { label: "Core Discipline", value: "System Design, Backend & Product Architecture" },
    { label: "End-to-End Scope", value: "iOS & Android, Admin Control Plane & Distributed APIs" },
  ],
  resumePath: "/Sheriffdeen_Oni_Resume.pdf",
  resumeFileName: "Sheriffdeen_Oni_Resume.pdf",
  email: "sheriffdeenoluwatoyinoni@gmail.com",
  phone: "07062466189",
  whatsappUrl:
    "https://wa.me/2347062466189?text=Hi%20Toyin,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.",
  arcadeWhatsappUrl:
    "https://wa.me/2347062466189?text=Hi%20Toyin,%20I%20played%20your%20portfolio%20arcade%20game%20and%20I'd%20love%20to%20discuss%20hiring%20you!",
  githubUrl: "https://github.com/toyin2022",
  repoUrl: "https://github.com/toyin2022/folio",
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Live Web & Mobile Apps", value: "5+" },
    { label: "Production Backends", value: "10+" },
    { label: "Client Satisfaction", value: "100%" },
  ],
};

export const navLinks = [
  {
    id: "about",
    title: "Craft",
  },
  {
    id: "skills",
    title: "Systems",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "arcade",
    title: "Arcade",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    layer: "Backend & Microservices",
    title: "Backend & Microservices Systems",
    icon: backend,
    description:
      "Architecting high-throughput Node.js / Express microservices, RESTful APIs, and secure database schemas.",
  },
  {
    layer: "Frontend Architecture",
    title: "Full-Stack Web Engineering",
    icon: web,
    description:
      "Building responsive web applications using React, Next.js, TypeScript, and modern state management.",
  },
  {
    layer: "Mobile Engineering",
    title: "Mobile App Development",
    icon: mobile,
    description:
      "Developing cross-platform iOS & Android mobile apps with React Native, Expo, and offline sync hooks.",
  },
  {
    layer: "Cloud & Delivery",
    title: "DevOps & Infrastructure",
    icon: creator,
    description:
      "Docker containerization, CI/CD automated deployment pipelines, Redis caching, and server management.",
  },
];

const technologies = [
  { name: "Node JS", icon: nodejs },
  { name: "NestJS", icon: backend },
  { name: "Express JS", icon: backend },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "React Native", icon: reactjs },
  { name: "MongoDB", icon: mongodb },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Docker", icon: docker },
  { name: "Git & GitHub", icon: git },
];

const experiences = [
  {
    title: "Co-Founder, COO & Lead Systems Architect",
    company_name: "MarketMate Connect Ltd",
    company_url: "https://www.marketmateconnectltd.com/",
    icon: backend,
    iconBg: "#171A21",
    date: "July 2025 – Present",
    points: [
      "Co-founded MarketMate Connect Ltd and lead product operations alongside owning the entire technical stack from zero to public launch across iOS, Android, web, and cloud infrastructure.",
      "Architected and built a 40-module Node.js/Express/TypeScript backend powered by MongoDB, Redis, BullMQ job queues, Socket.IO with Redis Adapter, Firebase push, Sentry observability, 2FA, and QR handover verification.",
      "Built and shipped the cross-platform React Native / Expo mobile application (live on Google Play and Apple App Store) for shoppers, verified market sellers, and delivery riders with Google/Apple Sign-In, biometrics, split-buy, live price negotiation, and real-time delivery tracking.",
      "Engineered the internal React 19 operations admin control plane (TanStack Query, Leaflet geospatial service-area maps, Recharts analytics, RBAC team access, disputes, withdrawals, and audit logs) and the GSAP/Lenis marketing site.",
    ],
  },
  {
    title: "Software Engineer (Backend & DevOps)",
    company_name: "Xpertech Solutions",
    company_url: "https://xpertechsolutions.com/",
    icon: backend,
    iconBg: "#171A21",
    date: "March 2025 – Mid-July 2025",
    points: [
      "Engineered high-impact backend API architectures, system optimizations, and database models across enterprise projects under NDA.",
      "Handled foundational DevOps tasks including server provisioning, environment configuration, CI/CD pipeline maintenance, and Docker container deployments.",
      "Refactored data processing pipelines to improve API response speeds and eliminate bottlenecks under heavy traffic load.",
      "Implemented role-based access control (RBAC), OAuth/JWT authentication, and secure request validation layers.",
    ],
  },
  {
    title: "Backend Lead & Systems Architect",
    company_name: "Tachpae (Tachpae Ride & Events)",
    company_url: "https://www.tachpae.com/",
    icon: tachpae,
    iconBg: "#171A21",
    date: "2023 – 2025 (~2 Years)",
    points: [
      "Evolved over ~2 years from sole Web Developer to Mobile App Engineer and Backend Systems Architect.",
      "Architected and refactored high-concurrency event ticketing systems, passenger-driver dispatching, and organizer management portals.",
      "Engineered real-time location hooks, biometric security authentication, and automated payment webhook integrations.",
      "Led full system redesign across web, mobile, and backend microservice infrastructures.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Elsoft Hub",
    company_url: "https://elsoft.ng/",
    icon: elsoft,
    iconBg: "#171A21",
    date: "April 2023 – October 2024",
    points: [
      "Developed enterprise-level dashboard applications using React, Context API, and Tailwind CSS.",
      "Created reusable component libraries and integrated automated testing workflows.",
      "Optimized backend API integration layers using reusable Axios data fetching instances.",
    ],
  },
  {
    title: "Software Engineer & Tech Educator",
    company_name: "Personal Projects & Coding Bootcamps",
    icon: reactjs,
    iconBg: "#171A21",
    date: "March 2020 – Present (5+ Years)",
    points: [
      "Engineered personal full-stack web platforms, mobile applications, and open-source backend tools.",
      "Taught and mentored over 100+ students in coding bootcamps, guiding them through web development, React, JavaScript (ES6+), and backend API engineering fundamentals.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Toyin is an outstanding software engineer. His ability to architect backends, refactor complex APIs, and solve tough concurrency challenges is impressive.",
    name: "Anjola Tega",
    designation: "Engineering Lead",
    company: "Lead City Tech",
    image: tega,
  },
  {
    testimonial:
      "I've never worked with a developer who cares as deeply about system quality and client success as Toyin. He delivers top-tier work consistently.",
    name: "Aisha Ajiyobiojo",
    designation: "Founder",
    company: "Baking Haven",
    image: dara,
  },
  {
    testimonial:
      "Toyin's versatility across Node.js backend architecture, MongoDB, and React Native mobile development made him an invaluable asset to our team.",
    name: "Benjamin Omohkodion",
    designation: "Founder",
    company: "Golden Tech",
    image: ben,
  },
];

const projects = [
  {
    name: "MarketMate — End-to-End Food Commerce Ecosystem",
    featured: true,
    category: "Full Stack",
    categories: ["Full Stack", "Backend & Systems", "Mobile Apps", "SaaS & Microservices"],
    role: "Co-Founder, COO & Sole Founding Engineer",
    status: "Live on Google Play & App Store",
    architecture:
      "40-Module Node.js/TypeScript API · Redis/BullMQ · Socket.IO · React Native (iOS & Android) · React 19 Admin Control Plane",
    description:
      "Complete Nigerian foodstuff commerce platform connecting households, verified market sellers, and neighborhood riders—supporting familiar local measures (derica/congo, paint bucket, bag), group Split-Buy, live price negotiation, and QR-verified doorstep delivery. Built end to end across mobile, admin operations, public web, and distributed backend.",
    systems: [
      {
        label: "Mobile App (iOS & Android)",
        detail:
          "React Native + Expo Router with Google/Apple Sign-In, Face ID biometrics, MMKV offline persistence, live negotiation chat, Split-Buy, and real-time rider tracking.",
      },
      {
        label: "40-Module Distributed Backend",
        detail:
          "Node.js 20, Express, TypeScript, MongoDB, Redis, BullMQ queues + Bull Board, Socket.IO Redis Adapter, Speakeasy 2FA, Firebase push, Sentry, and OpenAPI docs.",
      },
      {
        label: "Admin Operations Control Plane",
        detail:
          "React 19, TypeScript, TanStack Query, Leaflet geospatial service-area maps, Recharts analytics, RBAC team access, orders, riders, sellers, disputes, withdrawals, and audit logs.",
      },
      {
        label: "Public Web & Brand Platform",
        detail:
          "React, TypeScript, Tailwind CSS, GSAP & Lenis smooth-scroll site onboarding shoppers, verified market vendors, and delivery riders.",
      },
    ],
    tags: [
      { name: "nodejs" },
      { name: "typescript" },
      { name: "react native" },
      { name: "react 19" },
      { name: "mongodb" },
      { name: "redis & bullmq" },
      { name: "socket.io" },
    ],
    image: marketmateFresh,
    gallery: [
      { src: marketmateFresh, alt: "MarketMate mobile marketplace screen showing verified foodstuff sellers" },
      { src: marketmateSplitbuy, alt: "MarketMate Split-Buy group purchase and live price negotiation screen" },
      { src: marketmateTracking, alt: "MarketMate real-time rider delivery map and handover code screen" },
    ],
    is_private: false,
    play_store_link:
      "https://play.google.com/store/apps/details?id=com.marketmateconnectltd.market_mate",
    app_store_link: "",
    app_store_badge: "Live on Apple App Store",
    doc_link: "https://marketmate-kmn1.onrender.com/api/docs/",
    source_code_link: "https://www.marketmateconnectltd.com/",
  },
  {
    name: "AmbleVerse — Sickle Cell Companion",
    category: "Mobile Apps",
    role: "Mobile App Engineer",
    status: "Live on Play Store",
    architecture: "React Native + Expo + Crisis Alerts & Caregiver Sync",
    description:
      "Comprehensive digital companion empowering Sickle Cell warriors, caregivers, and doctors. Features pain logging & analytics, instant crisis emergency alerts, daily medication & hydration management, remote caregiver monitoring, and healthcare provider dashboards.",
    tags: [
      { name: "react native" },
      { name: "expo" },
      { name: "mobile app" },
      { name: "healthcare" },
    ],
    image: ambleverseNew,
    doc_link: "",
    source_code_link: "",
    play_store_link:
      "https://play.google.com/store/apps/details?id=com.toyinnn.AmbleVerse",
  },
  {
    name: "Tachpae Ride — Rider Payment App",
    category: "Mobile Apps",
    role: "Mobile App & Systems Engineer",
    status: "Live on Play Store",
    architecture: "React Native + Expo + Dynamic QR Payments + Node.js",
    description:
      "Ride payment made easy. The official rider application for Tachpae that enables drivers and riders to seamlessly collect fare payments from users via dynamic QR code scanning and receive daily automated reimbursements.",
    tags: [
      { name: "react native" },
      { name: "expo" },
      { name: "qr payment" },
      { name: "nodejs" },
    ],
    image: tachpaeRide,
    play_store_link:
      "https://play.google.com/store/apps/details?id=com.jay_stance.tactpae",
  },
  {
    name: "Tachpae Events — Ticketing & Event Ecosystem",
    category: "Full Stack",
    role: "Backend Lead & Systems Architect",
    architecture: "High-Concurrency Ticketing + Biometric Auth + Payment Webhooks",
    description:
      "Comprehensive ticketing and event discovery platform featuring high-concurrency ticket processing, organizer analytics dashboards, biometric authentication, and automated payment webhooks.",
    tags: [
      { name: "react" },
      { name: "react native" },
      { name: "nodejs" },
      { name: "mongodb" },
      { name: "redux" },
    ],
    image: tachpaeEvents,
    is_private: false,
    source_code_link: "https://www.tachpae.com/events",
  },
  {
    name: "Vegeel — Cybersecurity & GRC Compliance SaaS",
    category: "SaaS & Microservices",
    role: "Part-Time Frontend Developer",
    architecture: "React + Tailwind CSS + GRC Compliance UI (ISO 27001 / PCI DSS / NDPR)",
    description:
      "Enterprise cybersecurity and GRC compliance automation SaaS platform. Contributed as a part-time frontend developer building responsive React interfaces for evidence workflows, control monitoring views, and compliance management across ISO 27001, PCI DSS, HIPAA, and NDPR.",
    tags: [
      { name: "react" },
      { name: "tailwind" },
      { name: "cybersecurity" },
      { name: "compliance & grc" },
    ],
    image: vegeelsvg,
    is_private: false,
    source_code_link: "https://www.vegeel.com/",
  },
  {
    name: "Code With Toyin — Student Teaching Platform",
    category: "Full Stack",
    role: "Tech Educator & Developer",
    architecture: "React + Node.js + Interactive Exercises & Progress Tracking",
    description:
      "A personal educational platform designed to support online coding instruction, providing interactive tutorials, coding exercises, and progress tracking tools to assist bootcamp students.",
    tags: [
      { name: "react" },
      { name: "education" },
      { name: "tailwind" },
      { name: "nodejs" },
    ],
    image: cwt,
    is_private: false,
    source_code_link: "https://code-with-toyin.vercel.app/",
  },
];

const skills = [
  {
    title: "Backend & Systems Engineering",
    layer: "Layer 01",
    skills: [
      {
        name: "Node.js",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg",
      },
      {
        name: "NestJS",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-plain.svg",
      },
      {
        name: "TypeScript",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
      },
    ],
  },
  {
    title: "Frontend & Web Architecture",
    layer: "Layer 02",
    skills: [
      {
        name: "React.js",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Tailwind CSS",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-plain.svg",
      },
      {
        name: "Redux Toolkit",
        level: "Advanced",
        image:
          "https://d33wubrfki0l68.cloudfront.net/0834d0215db51e91525a25acf97433051f280f2f/c30f5/img/redux.svg",
      },
      {
        name: "TanStack Query",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      },
    ],
  },
  {
    title: "Mobile & Database Systems",
    layer: "Layer 03",
    skills: [
      {
        name: "React Native",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      },
      {
        name: "Expo",
        level: "Advanced",
        image: "https://www.vectorlogo.zone/logos/expoio/expoio-icon.svg",
      },
      {
        name: "MongoDB",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "PostgreSQL",
        level: "Intermediate",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "Redis",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
      },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    layer: "Layer 04",
    skills: [
      {
        name: "Docker",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
      },
      {
        name: "GitHub Actions",
        level: "Advanced",
        image: "https://www.vectorlogo.zone/logos/github/github-icon.svg",
      },
      {
        name: "Git & GitHub",
        level: "Expert",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
      },
      {
        name: "Postman",
        level: "Expert",
        image:
          "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
      },
      {
        name: "Linux & Shell",
        level: "Advanced",
        image:
          "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg",
      },
    ],
  },
];

const capabilities = [
  {
    domain: "Architecture",
    title: "System Design & Backend Architecture",
    summary:
      "Designing modular service boundaries, multi-tenant schemas, RBAC authorization, and fault-tolerant APIs built for real traffic rather than demos.",
    practices: [
      "Modular REST & real-time APIs (OpenAPI / Swagger, Socket.IO with Redis Adapter)",
      "Async job queues, caching & payment webhooks (Redis, BullMQ, Bull Board)",
      "Security & observability: RBAC, OAuth/JWT, 2FA, Zod validation, Sentry & Winston",
    ],
    stack: ["Node.js", "Express", "NestJS", "TypeScript", "MongoDB", "PostgreSQL", "Redis", "BullMQ"],
  },
  {
    domain: "Product Engineering",
    title: "Full-Stack & Cross-Platform Delivery",
    summary:
      "Owning features end to end—from database migrations and API contracts through enterprise admin portals and published React Native mobile apps.",
    practices: [
      "Operations admin control planes & responsive React web applications",
      "Cross-platform iOS & Android apps with QR payments, biometrics & offline sync",
      "Reusable component architecture, predictable client state & API caching",
    ],
    stack: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "Redux Toolkit", "TanStack Query"],
  },
  {
    domain: "Operations",
    title: "DevOps, Migrations & Reliability",
    summary:
      "Keeping production systems fast, observable, and deployable—whether containerizing new services or migrating legacy stacks cleanly.",
    practices: [
      "Docker containerization, Linux server provisioning & environment hardening",
      "Automated CI/CD deployment pipelines and repeatable release workflows",
      "Backend refactoring, database query optimization & high-load bottleneck removal",
    ],
    stack: ["Docker", "GitHub Actions", "Linux", "Git", "Postman"],
  },
  {
    domain: "Execution",
    title: "Technical Leadership & Project Management",
    summary:
      "Bridging product goals and engineering execution—scoping milestones, writing technical specs, and guiding teams from zero-to-one launch.",
    practices: [
      "Architecture specs, relational schema design & migration roadmaps",
      "Cross-functional delivery across web, mobile, and backend workstreams",
      "Code review standards, NDA enterprise delivery & mentoring engineering cohorts",
    ],
    stack: ["System Specs", "Roadmapping", "API Contracts", "Code Review", "Mentoring"],
  },
];

export { services, technologies, experiences, testimonials, projects, skills, capabilities };
