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
  marketmate,
  vonladiNew,
  ambleverseNew,
  tachpae,
  elsoft,
  tega,
  ben,
  dara,
  cwt,
  gpaCalc,
  tachpaeEvents,
  tachpaeRide,
  pjtravels,
  vegeelsvg,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "arcade",
    title: "Arcade 🎮",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Backend & Microservices Systems",
    icon: backend,
    description: "Architecting high-throughput Node.js / Express microservices, RESTful APIs, and secure database schemas.",
  },
  {
    title: "Full-Stack Web Engineering",
    icon: web,
    description: "Building responsive web applications using React, Next.js, TypeScript, and modern state management.",
  },
  {
    title: "Mobile App Development",
    icon: mobile,
    description: "Developing cross-platform iOS & Android mobile apps with React Native, Expo, and offline sync hooks.",
  },
  {
    title: "DevOps & Infrastructure",
    icon: creator,
    description: "Docker containerization, CI/CD automated deployment pipelines, Redis caching, and server management.",
  },
];

const technologies = [
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "NestJS",
    icon: backend,
  },
  {
    name: "Express JS",
    icon: backend,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "React Native",
    icon: reactjs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Git & GitHub",
    icon: git,
  },
];

const experiences = [
  {
    title: "Lead Backend & Systems Engineer",
    company_name: "MarketMate Connect Ltd & Vonladi",
    company_url: "https://www.marketmateconnectltd.com/",
    icon: backend,
    iconBg: "#1E1B4B",
    date: "July 2025 - Present",
    points: [
      "Architecting complex backend microservices, RBAC security layers, and real-time inventory engines for MarketMate Connect Ltd and Property/Shortlet renting for Vonladi.",
      "Engineered production-ready RESTful APIs, database caching strategies with Redis & MongoDB, and administrative vendor dashboards.",
      "Streamlined payment gateway webhooks, multi-tenant property booking workflows, and automated notification services.",
    ],
  },
  {
    title: "Software Engineer (Backend & DevOps)",
    company_name: "Xpertech Solutions",
    company_url: "https://xpertechsolutions.com/",
    icon: backend,
    iconBg: "#0F172A",
    date: "March 2025 - Mid-July 2025",
    points: [
      "Engineered high-impact backend API architectures, system optimizations, and database models across enterprise projects under NDA.",
      "Handled foundational DevOps tasks including server provisioning, environment configuration, basic CI/CD pipeline maintenance, and Docker container deployments.",
      "Refactored data processing pipelines to improve API response speeds and eliminate bottlenecks under heavy traffic load.",
      "Implemented role-based access control (RBAC), OAuth/JWT authentication, and secure request validation layers.",
    ],
  },
  {
    title: "Backend Systems Architect (Contract)",
    company_name: "FarmX",
    company_url: "https://www.usefarmx.com/",
    icon: mobile,
    iconBg: "#064E3B",
    date: "April 2025 - July 2025",
    points: [
      "Contracted to design system architecture for migrating legacy Firebase backend services into a scalable Node.js & Express RESTful infrastructure.",
      "Authored database migration plans, data relational schemas, and backend API specs prior to contract conclusion.",
    ],
  },
  {
    title: "Backend Lead & Systems Architect",
    company_name: "Tachpae (Tachpae Ride & Events)",
    company_url: "https://www.tachpae.com/",
    icon: tachpae,
    iconBg: "#312E81",
    date: "2023 - 2025 (~2 Years)",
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
    iconBg: "#1E293B",
    date: "April 2023 - October 2024",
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
    iconBg: "#4C1D95",
    date: "March 2020 - Present (5+ Years)",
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
    name: "MarketMate — E-Commerce API & Admin",
    category: "Backend & Systems",
    role: "Lead Backend Engineer",
    status: "Upcoming Launch / Backend Ready",
    description:
      "Production-ready e-commerce API & admin dashboard for MarketMate Connect Ltd, tailored for Nigerian foodstuff trade. Features Node.js, Express, TypeScript, MongoDB, Docker containerization, Swagger API documentation, inventory analytics, and multi-vendor order routing.",
    tags: [
      { name: "nodejs", color: "pink-text-gradient" },
      { name: "typescript", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "docker", color: "cyan-text-gradient" },
    ],
    image: marketmate,
    is_private: false,
    doc_link: "https://marketmate-kmn1.onrender.com/api/docs/",
    source_code_link: "https://www.marketmateconnectltd.com/",
  },
  {
    name: "AmbleVerse — Sickle Cell Companion",
    category: "Mobile Apps",
    role: "Mobile App Engineer",
    status: "Live on Play Store",
    description:
      "Comprehensive digital companion empowering Sickle Cell warriors, caregivers, and doctors. Features pain logging & analytics, instant crisis emergency alerts, daily medication & hydration management, remote caregiver monitoring, and healthcare provider dashboards.",
    tags: [
      { name: "react native", color: "blue-text-gradient" },
      { name: "expo", color: "cyan-text-gradient" },
      { name: "mobile app", color: "pink-text-gradient" },
      { name: "healthcare", color: "green-text-gradient" },
    ],
    image: ambleverseNew,
    doc_link: "",
    source_code_link: "",
    play_store_link: "https://play.google.com/store/apps/details?id=com.toyinnn.AmbleVerse",
  },
  {
    name: "Vonladi — PropTech Property Rental & Shortlet Marketplace",
    category: "SaaS & Microservices",
    role: "Backend & Mobile Infrastructure Engineer",
    status: "Upcoming Launch / Production-Ready",
    description:
      "Full-stack property rental & shortlet marketplace platform enabling location-based property discovery, shortlet booking engines, rental applications, and landlord revenue analytics. Powered by Node.js/Express (TypeScript, MongoDB, Redis caching, BullMQ job queues, Socket.IO real-time messaging, Paystack payment escrow, and Dojah KYC) paired with a feature-packed React Native Expo mobile app.",
    tags: [
      { name: "react native", color: "blue-text-gradient" },
      { name: "expo", color: "cyan-text-gradient" },
      { name: "nodejs", color: "pink-text-gradient" },
      { name: "typescript", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "redis", color: "pink-text-gradient" },
      { name: "socket.io", color: "cyan-text-gradient" },
      { name: "proptech", color: "green-text-gradient" },
    ],
    image: vonladiNew,
    is_private: true,
    doc_link: "https://vonladi-api.onrender.com/api/v1/api-docs/",
    source_code_link: "",
  },
  {
    name: "Tachpae Ride — Rider Payment App",
    category: "Mobile Apps",
    role: "Mobile App & Systems Engineer",
    status: "Live on Play Store",
    description:
      "Ride payment made easy. The official rider application for Tachpae that enables drivers and riders to seamlessly collect fare payments from users via dynamic QR code scanning and receive daily automated reimbursements.",
    tags: [
      { name: "react native", color: "blue-text-gradient" },
      { name: "expo", color: "cyan-text-gradient" },
      { name: "qr payment", color: "pink-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
    ],
    image: tachpaeRide,
    play_store_link: "https://play.google.com/store/apps/details?id=com.jay_stance.tactpae",
  },
  {
    name: "Tachpae Events — Ticketing & Event Ecosystem",
    category: "Full Stack",
    role: "Backend Lead & Systems Architect",
    description:
      "Comprehensive ticketing and event discovery platform featuring high-concurrency ticket processing, organizer analytics dashboards, biometric authentication, and automated payment webhooks.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "react native", color: "cyan-text-gradient" },
      { name: "nodejs", color: "pink-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "redux", color: "blue-text-gradient" },
    ],
    image: tachpaeEvents,
    is_private: false,
    source_code_link: "https://www.tachpae.com/events",
  },
  {
    name: "Vegeel — Cybersecurity & GRC Compliance SaaS",
    category: "SaaS & Microservices",
    role: "Frontend & Admin Systems Engineer",
    description:
      "Enterprise cybersecurity & GRC compliance automation SaaS platform. Spearheaded the web interface and administrative portal engineering to automate evidence collection, real-time control monitoring, continuous security auditing, and compliance management for global standards including ISO 27001, PCI DSS, HIPAA, and NDPR.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "cybersecurity", color: "pink-text-gradient" },
      { name: "compliance & grc", color: "cyan-text-gradient" },
      { name: "admin portal", color: "green-text-gradient" },
      { name: "tailwind", color: "blue-text-gradient" },
    ],
    image: vegeelsvg,
    is_private: false,
    source_code_link: "https://www.vegeel.com/",
  },
  {
    name: "GPA Calculator",
    category: "Web Tools",
    role: "Solo Developer",
    description:
      "An interactive web-based GPA calculation tool built with React, TypeScript, Framer Motion, and Tailwind CSS to calculate course GPAs instantly.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "typescript", color: "pink-text-gradient" },
      { name: "framer motion", color: "green-text-gradient" },
      { name: "tailwind", color: "cyan-text-gradient" },
    ],
    image: gpaCalc,
    is_private: false,
    source_code_link: "https://gpa-calculator-jade.vercel.app/",
  },
  {
    name: "PJ Travels",
    category: "Web Tools",
    role: "Frontend Developer",
    description:
      "A sleek travel agency portal offering destination guides, service itineraries, and booking inquiries for travelers.",
    tags: [
      { name: "html5", color: "blue-text-gradient" },
      { name: "css3", color: "green-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
    ],
    image: pjtravels,
    is_private: false,
    source_code_link: "https://pj-smoky-five.vercel.app/",
  },
  {
    name: "Code With Toyin — Student Teaching Platform",
    category: "Full Stack",
    role: "Tech Educator & Developer",
    description:
      "A personal educational platform designed to support online coding instruction, providing interactive tutorials, coding exercises, and progress tracking tools to assist bootcamp students.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "education", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "nodejs", color: "cyan-text-gradient" },
    ],
    image: cwt,
    is_private: false,
    source_code_link: "https://code-with-toyin.vercel.app/",
  },
];

const skills = [
  {
    title: "Backend & Systems Engineering",
    skills: [
      { name: "Node.js", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" },
      { name: "NestJS", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-plain.svg" },
      { name: "TypeScript", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" },
    ],
  },
  {
    title: "Frontend & Web Architecture",
    skills: [
      { name: "React.js", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
      { name: "Next.js", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" },
      { name: "Tailwind CSS", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-plain.svg" },
      { name: "Redux Toolkit", level: "Advanced", image: "https://d33wubrfki0l68.cloudfront.net/0834d0215db51e91525a25acf97433051f280f2f/c30f5/img/redux.svg" },
      { name: "TanStack Query", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
    ],
  },
  {
    title: "Mobile & Database Systems",
    skills: [
      { name: "React Native", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
      { name: "Expo", level: "Advanced", image: "https://www.vectorlogo.zone/logos/expoio/expoio-icon.svg" },
      { name: "MongoDB", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", level: "Intermediate", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg" },
    ],
  },
  {
    title: "DevOps & Infrastructure",
    skills: [
      { name: "Docker", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg" },
      { name: "GitHub Actions", level: "Advanced", image: "https://www.vectorlogo.zone/logos/github/github-icon.svg" },
      { name: "Git & GitHub", level: "Expert", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" },
      { name: "Postman", level: "Expert", image: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
      { name: "Linux & Shell", level: "Advanced", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg" },
    ],
  },
];

export { services, technologies, experiences, testimonials, projects, skills };
