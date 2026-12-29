/** Everything factual on the site lives here, so it can be updated in one place. */

export const site = {
  name: "Malhar Mahajan",
  fullName: "Malhar Datta Mahajan",
  url: "https://portfoliomalhar.netlify.app",
  email: "mahajanmalhar992@gmail.com",
  github: "https://github.com/MaafiaTroodon",
  linkedin: "https://www.linkedin.com/in/malhar-mahajan-24a93214a/",
};

export const nav = [
  { label: "Work", href: "/#projects", id: "projects" },
  { label: "Experience", href: "/#work-experience", id: "work-experience" },
  { label: "Resume", href: "/#resume", id: "resume" },
  { label: "About", href: "/#about", id: "about" },
  { label: "M²", href: "/m2", id: "m2" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const resumes = [
  { id: "software", label: "Software", file: "/Software_Resume.pdf", focus: "Software engineering and full-stack development", pages: ["/resumes/software-1.webp"] },
  { id: "data", label: "Data analyst", file: "/Data_Analyst%20_Resume.pdf", focus: "Data analysis, reporting and business systems", pages: ["/resumes/data-1.webp"] },
  { id: "general", label: "General", file: "/general_resume.pdf", focus: "Systems, data, software and support", pages: ["/resumes/general-1.webp", "/resumes/general-2.webp"] },
];

export type Role = {
  id: string;
  role: string;
  org: string;
  kind: string;
  place: string;
  /** Months counted from January 2023 = 0. `to` is exclusive; null means present. */
  from: number;
  to: number | null;
  dates: string;
  line: string;
  points: string[];
  tools: string[];
  logo: string;
  href?: string;
};

export const roles: Role[] = [
  {
    id: "its",
    logo: "/logos/dalhousie.svg",
    role: "Student Support Desk Technician",
    org: "Dalhousie University Information Technology Services",
    kind: "Part-time contract",
    place: "Halifax",
    from: 44, to: null, dates: "Sep 2026 – Present",
    line: "Front-line technical support for students, faculty and staff.",
    points: [
      "Support people in person and by phone, email and Jira across Windows, macOS, Linux and Microsoft 365.",
      "Handle identity work: Azure and Microsoft 365 accounts, MFA resets, account verification and NetID lookups.",
      "Resolve network, sign-in and Brightspace issues, document each incident and escalate to specialised ITS teams.",
    ],
    tools: ["Jira", "Microsoft Azure", "Microsoft 365", "Brightspace", "Windows", "macOS", "Linux"],
  },
  {
    id: "handshake",
    logo: "/logos/handshake.svg",
    role: "Multimodal AI Training & Evaluation Specialist",
    org: "Handshake AI",
    kind: "Contract",
    place: "Remote",
    from: 46, to: 48, dates: "Nov – Dec 2026",
    line: "Evaluated audio, visual and text model outputs on Project Hedgehog.",
    points: [
      "Reviewed outputs across several modalities for accuracy, relevance and consistency.",
      "Applied structured evaluation criteria and human feedback to support AI quality assurance.",
    ],
    tools: ["Multimodal AI", "Human feedback", "AI quality assurance"],
  },
  {
    id: "mercor",
    logo: "/logos/mercor.svg",
    role: "AI Coding Task Contributor, Software Engineering",
    org: "Mercor",
    kind: "Contract",
    place: "Remote",
    from: 45, to: 48, dates: "Oct – Dec 2026",
    line: "Designed realistic engineering tasks used to evaluate AI coding models.",
    points: [
      "Built reproducible backend API scenarios in Node.js, Express and JavaScript, covering pagination, input validation and boundary cases.",
      "Created Java object-oriented exercises around inheritance, method overriding and validation.",
      "Wrote automated regression tests and documented constraints, results and workflows.",
    ],
    tools: ["Node.js", "Express", "JavaScript", "Java", "Regression testing"],
  },
  {
    id: "outlier",
    logo: "/logos/outlier.svg",
    role: "AI Training & Evaluation Specialist",
    org: "Outlier AI",
    kind: "Contract",
    place: "Remote",
    from: 43, to: 48, dates: "Aug – Dec 2026",
    line: "Judged language-model responses for accuracy, reasoning and instruction following.",
    points: [
      "Contributed to large language model training through structured human feedback.",
      "Identified factual, logical and reasoning errors in model outputs.",
    ],
    tools: ["LLM evaluation", "Human feedback", "AI quality assurance"],
  },
  {
    id: "portucana",
    logo: "/logos/portucana.svg",
    role: "Systems & Data Analyst Co-op",
    org: "Portucana Construction Services Limited",
    kind: "Co-op",
    place: "Halifax",
    from: 40, to: 44, dates: "May – Aug 2026",
    line: "Built the internal tools, automations and reporting a construction company runs on.",
    points: [
      "Designed and built a vacation and leave system with approvals, manager workflows, notifications and calendar integration.",
      "Built Power BI dashboards on QuickBooks Online data, and automated reporting with Power Query and Excel.",
      "Supported Microsoft 365 administration, including the move from Google Workspace.",
      "Worked directly with leadership to map processes and turn them into working systems.",
    ],
    tools: ["Power Apps", "Power Automate", "SharePoint", "Power BI", "QuickBooks Online", "Power Query", "Microsoft 365"],
    href: "/experience/portucana",
  },
  {
    id: "headstart",
    logo: "/logos/headstart.svg",
    role: "Help Desk & Front Desk Assistant",
    org: "HEADStart Tennis Centre",
    kind: "Part-time contract",
    place: "Halifax",
    from: 34, to: null, dates: "Nov 2025 – Present",
    line: "Keeps courts, bookings and people moving at an indoor tennis centre.",
    points: [
      "Manage court bookings, cancellations, registrations, schedules and point-of-sale payments.",
      "Coordinate with coaches, clients and staff, and monitor bubble temperature and pressure so courts stay playable.",
    ],
    tools: ["Scheduling", "Point of sale", "Client support"],
  },
  {
    id: "classroom",
    logo: "/logos/dalhousie.svg",
    role: "Classroom Technology Support",
    org: "Dalhousie University Information Technology Services",
    kind: "Part-time",
    place: "Halifax",
    from: 32, to: 40, dates: "Sep 2025 – Apr 2026",
    line: "Fixed classroom technology while the class was waiting.",
    points: [
      "Diagnosed problems across computers, projectors, touchscreens, microphones, document cameras and connected AV systems.",
      "Kept the person at the front of the room informed, documented incidents and escalated deeper account, network or hardware faults.",
    ],
    tools: ["AV systems", "Windows", "macOS", "Incident response"],
  },
  {
    id: "safety",
    logo: "/logos/dalhousie.svg",
    role: "Community Safety Team Member",
    org: "Dalhousie University",
    kind: "Part-time",
    place: "Halifax",
    from: 31, to: 40, dates: "Aug 2025 – Apr 2026",
    line: "A calm, visible presence across campus and residence.",
    points: [
      "Helped students, staff and visitors with questions and unexpected situations, and communicated university expectations clearly.",
      "Worked independently and knew when something needed escalation.",
    ],
    tools: ["Communication", "Situational awareness", "Independent judgment"],
  },
  {
    id: "myworship",
    logo: "/logos/myworship.svg",
    role: "Backend Developer & Backend Team Lead",
    org: "MyWorship",
    kind: "Volunteer",
    place: "Remote",
    from: 28, to: 36, dates: "May – Dec 2025",
    line: "Backend services for a church streaming and engagement platform.",
    points: [
      "Built Java and Spring Boot services on MongoDB: authentication, authorisation, account management and password resets.",
      "Built and integrated REST APIs while coordinating with front-end developers across a distributed Agile team.",
      "Gained practical exposure to AWS and preparing backend services for deployment.",
    ],
    tools: ["Java", "Spring Boot", "MongoDB", "REST APIs", "AWS", "Agile"],
  },
];

export const earlierRoles = [
  { org: "Aramark Canada", role: "Customer Service Representative", dates: "Sep 2024 – Nov 2025", months: 15, logo: "/logos/aramark.svg" },
  { org: "Butcher’s Block Bar and Grill", role: "Bartender", dates: "Aug 2023 – Sep 2024", months: 14, logo: "/logos/butchers-block.svg" },
  { org: "KFC", role: "Customer Service Representative", dates: "Jan – Jun 2023", months: 6, logo: "/logos/kfc.svg" },
  { org: "McDonald’s", role: "Customer Service Representative", dates: "Jan – Apr 2023", months: 4, logo: "/logos/mcdonalds.svg" },
];

/** "4 months", "1 yr 3 mos": counted the way LinkedIn counts, first and last month included. */
export const span = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m} month${m === 1 ? "" : "s"}`;
  return `${y} yr${y > 1 ? "s" : ""}${m ? ` ${m} mo${m > 1 ? "s" : ""}` : ""}`;
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  problem: string;
  did: string;
  decision: string;
  stack: string[];
  image: string;
  alt: string;
  portrait?: boolean;
  github?: string;
  live?: { label: string; href: string };
};

export const moreProjects: Project[] = [
  {
    id: "flexbeats",
    title: "FlexBeats",
    kind: "Music streaming web app",
    year: "2025",
    problem: "Browsing music breaks the moment playback stops between pages.",
    did: "Built a React app with global audio controls, lyrics, fast search and charts based on where you are.",
    decision: "Playback lives in Redux, outside the pages, so a song keeps playing as you move around.",
    stack: ["React 18", "Redux Toolkit", "Tailwind", "ShazamCore API", "Spotify API"],
    image: "/photos/optimized/project-flexbeats.webp",
    alt: "FlexBeats home screen with a grid of album covers, top charts and top artists.",
    github: "https://github.com/MaafiaTroodon/FlexBeats",
    live: { label: "Open the app", href: "https://flexbeatsx.netlify.app" },
  },
  {
    id: "chem-ar",
    title: "Chem-AR",
    kind: "Molecules in augmented reality",
    year: "2024",
    problem: "Molecular structures are three-dimensional, and textbooks are not.",
    did: "Built a browser tool that loads, renders and manipulates ball-and-stick molecules, delivered in Agile sprints for a university course.",
    decision: "WebXR and AR.js instead of a native app, so it only needs a browser.",
    stack: ["Node.js", "Express", "Three.js", "AR.js / WebXR", "Supabase"],
    image: "/photos/optimized/project-chemar.webp",
    alt: "Chem-AR landing screen with a black, white and red ball-and-stick molecule.",
    github: "https://github.com/MaafiaTroodon/chem-ar",
  },
  {
    id: "urban-swat",
    title: "Urban SWAT Platformer",
    kind: "3D action game",
    year: "2025",
    problem: "A complete third-person game loop, built from an empty Unity scene.",
    did: "Designed and built the levels, enemy AI, health and lives, camera follow, checkpoints and portals.",
    decision: "Movement runs on rigidbody physics, so moving platforms and jumps behave predictably.",
    stack: ["Unity 2022 LTS", "C#", "Rigidbody physics"],
    image: "/photos/optimized/project-game-scene.webp",
    alt: "Urban SWAT Platformer night arena with the player character, palm trees and a glowing portal.",
    github: "https://github.com/MaafiaTroodon/UrbanSWAT-Platformer",
    live: { label: "Play on itch.io", href: "https://maafiatroodon.itch.io/urban-swat-platformer" },
  },
  {
    id: "quicktutor",
    title: "QuickTutor",
    kind: "Android tutoring and store app",
    year: "Android",
    problem: "Finding a tutor and buying course material usually takes two separate apps.",
    did: "Implemented student, tutor and admin access, product search and details, and map locations, with UI tests.",
    decision: "Roles decide what each person can see and do, from sign-in onward.",
    stack: ["Java", "Android Studio", "JUnit / Espresso", "Google Maps API"],
    image: "/photos/optimized/project-store-details.webp",
    alt: "QuickTutor store search screen listing books and prices.",
    portrait: true,
    github: "https://github.com/MaafiaTroodon/QuickTutor",
  },
  {
    id: "apple",
    title: "Product page study",
    kind: "3D web practice, built with a friend",
    year: "2025",
    problem: "Practice project: rebuild Apple’s iPhone page to learn 3D and scroll choreography.",
    did: "Built it with my friend Dhyan Aaran: 3D device models, section reveals and scroll-driven animation.",
    decision: "Different motion for desktop and touch, instead of one compromise.",
    stack: ["React", "Three.js / R3F", "GSAP", "Tailwind", "Vite"],
    image: "/photos/optimized/project-apple-clone.webp",
    alt: "Practice recreation of an iPhone 15 Pro page with the word Titanium dissolving behind the phone.",
    github: "https://github.com/MaafiaTroodon/Apple_Website_Clone",
    live: { label: "Open the study", href: "https://malhar999clone.netlify.app/" },
  },
  {
    id: "interactive-portfolio",
    title: "Interactive Portfolio",
    kind: "Earlier personal site",
    year: "Early work",
    problem: "An early lesson in connecting a front end to a live backend.",
    did: "Built a React site with skill filtering, a theme switcher, projects served from an API and live weather.",
    decision: "Content comes from a Node and Express backend instead of being typed into the page.",
    stack: ["React", "Express", "CSS", "Netlify"],
    image: "/photos/optimized/project-interactive-portfolio.webp",
    alt: "Early interactive portfolio showing Halifax weather and a skill search.",
    github: "https://github.com/MaafiaTroodon/interactive-portfolio",
    live: { label: "Open the site", href: "https://fancy-lollipop-fcb73b.netlify.app/" },
  },
];

export const expertise = [
  { area: "Software engineering", items: ["Java", "JavaScript", "TypeScript", "Python", "C", "C#", "React", "Next.js", "Node.js", "Spring Boot", "REST APIs"] },
  { area: "Data and analytics", items: ["SQL", "PostgreSQL", "MongoDB", "Power BI", "Power Query", "Excel", "Data visualization"] },
  { area: "Business systems", items: ["Microsoft 365", "SharePoint", "Power Apps", "Power Automate", "Microsoft Azure"] },
  { area: "Artificial intelligence", items: ["LLM evaluation", "AI training", "AI quality assurance", "Multimodal AI", "AI integration"] },
  { area: "Creative development", items: ["Three.js", "React Three Fiber", "Framer Motion", "GSAP", "WebXR"] },
];

/** One service per stroke of the M, in the same order as STROKES. */
export const services = [
  {
    n: "01",
    title: "Web development",
    short: "Software",
    line: "Sites and web apps that are quick to use and easy to keep.",
    items: ["Modern business websites", "Custom web applications", "Interactive digital experiences", "Responsive front-end development"],
  },
  {
    n: "02",
    title: "Business automation",
    short: "Automation",
    line: "The repetitive part of the day, handled.",
    items: ["Workflow automation", "Microsoft Power Platform", "Microsoft 365 and SharePoint", "Internal business tools"],
  },
  {
    n: "03",
    title: "Data and business intelligence",
    short: "Data",
    line: "Numbers you can open in the morning and trust.",
    items: ["Power BI dashboards", "Reporting automation", "Data integration", "Business analytics"],
  },
  {
    n: "04",
    title: "AI integration",
    short: "AI",
    line: "AI where it saves time, with a person still in charge.",
    items: ["AI-assisted workflows", "Intelligent applications", "AI model evaluation", "Practical AI integration"],
  },
];

/** What two strokes make together, keyed by index pair. */
export const pairs: Record<string, { title: string; text: string }> = {
  "0-2": { title: "Live dashboards", text: "A portal that shows today’s numbers instead of last month’s spreadsheet." },
  "0-1": { title: "Internal tools", text: "One form that sets off the approval, the email and the calendar entry." },
  "0-3": { title: "Smarter apps", text: "Search, drafting or summaries built into a web app where they save real time." },
  "1-2": { title: "Self-running reports", text: "Data that refreshes, checks itself and lands in the right inbox." },
  "2-3": { title: "Questions in plain language", text: "Ask your own records a question and see where the answer came from." },
  "1-3": { title: "Sorted and routed", text: "Incoming requests read, sorted and passed on, with a person approving." },
};

export const studies = [
  { title: "Software and backend development", topics: "Java, JavaScript, API development, Spring Boot", text: "Structured applications through object-oriented programming, software design and server-side development." },
  { title: "Systems and low-level computing", topics: "C, C++, systems programming, CPU concepts", text: "What happens below the application layer: memory, computer architecture and operating-system fundamentals." },
  { title: "Data, databases and analysis", topics: "SQL, databases, statistics, data analysis", text: "Relational databases and SQL, with the statistics needed to use data properly." },
  { title: "Computer science foundations", topics: "Algorithms, software engineering, networks, programming languages", text: "Data structures, algorithms, networking and the mathematical reasoning behind them." },
];

export const credentials = [
  { title: "Software Engineer Intern Certificate", by: "HackerRank, May 2025", text: "Problem solving and SQL." },
  { title: "Software Engineering Job Simulation", by: "Electronic Arts on Forage, May 2025", text: "A feature proposal, a C++ class design and a bug fix with a better data structure." },
];
