import {
  ashoptweek,
  backend,
  budget,
  chatapp,
  creator,
  css,
  evogym,
  git,
  html,
  javascript,
  mobile,
  mongodb,
  nodejs,
  quizmify,
  reactjs,
  redux,
  tailwind,
  web,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Full-Stack Developer", icon: web },
  { title: "Frontend Developer", icon: mobile },
  { title: "Backend Developer", icon: backend },
  { title: "AI/ML Engineering", icon: creator },
];

const technologies = [
  { name: "JavaScript", icon: javascript },
  { name: "React", icon: reactjs },
  { name: "Redux", icon: redux },
  { name: "Node.js", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "Tailwind", icon: tailwind },
  { name: "git", icon: git },
];

const experiences = [
  {
    title: "Software Development Engineer",
    company_name: "Media.net (AdExchange)",
    icon: backend,
    iconBg: "#383E56",
    date: "Jan 2023 -- Present",
    points: [
      "Reduced CPU usage by 11% via profiling and optimization of resource-intensive steps.",
      "Maintained AdminDashboard, fixed critical bugs, optimized SQL (98.5% query time reduction).",
      "Built utility website and aggregated dashboard, reducing daily overhead.",
      "Integrated cross-site and cross-device user targeting for revenue growth.",
      "Implemented 33Across and LiveIntent probabilistic cookie solutions; integrated DMPs (Symitri, Experian, LeadGen, Throttle).",
      "Delivered Digital Services Act compliance; owned Transformer, Cookie Lookup, UID, Loss Notification URL, WhiteOps modules.",
    ],
  },
  {
    title: "Tech Intern, Frontend Developer",
    company_name: "GoComet Pvt. Ltd.",
    icon: web,
    iconBg: "#383E56",
    date: "Dec 2021 -- Aug 2022",
    points: [
      "Contributed to GoTrack shipment container tracking; revamped filters and Quick Filter.",
      "Re-architected Dashboard UI: Overview Cards, World Map, Drilldown Dashboard with REST API.",
      "Unit tests for 25% of components; resolved bugs; refactored for stability.",
      "Deployed to production, secured PPO.",
    ],
  },
];

const projects = [
  {
    name: "Expense Tracker",
    description:
      "Analytics dashboard, Quick Add (Shadcn); expense categorization via Xenova/all-MiniLM-L6-v2 from SMS; gyroscope shake-to-add.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Shadcn", color: "green-text-gradient" },
      { name: "NLP", color: "pink-text-gradient" },
    ],
    image: budget,
    source_code_link: "https://expense-tracker-pro.vercel.app/",
  },
  {
    name: "E-commerce Website",
    description:
      "MERN stack with dashboard, inventory, auth; Python microservice for vector embeddings (Sentence Transformer, Milvus HNSW); NLP similarity search.",
    tags: [
      { name: "MERN", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
      { name: "Milvus", color: "pink-text-gradient" },
    ],
    image: ashoptweek,
    source_code_link: "https://fastweb-ecom.netlify.app/",
  },
  {
    name: "AI AdGames Generator",
    description:
      "Classified and generated games from page context; advertiser skins for product visibility and engagement.",
    tags: [
      { name: "AI", color: "blue-text-gradient" },
      { name: "Games", color: "green-text-gradient" },
    ],
    image: creator,
    source_code_link: "https://github.com/VaibhavKhandare/hackathon-sss",
  },
  {
    name: "AI Ad Injector",
    description:
      "Semantic analysis for hot regions; segment generation for ad placement; Audience Award; OpenAI for ad creation; Python HTML injection.",
    tags: [
      { name: "OpenAI", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
    ],
    image: evogym,
    source_code_link: "https://github.com/VaibhavKhandare/mowxhackathon",
  },
  {
    name: "Cement Bag Counter",
    description:
      "Real-time bag count from CCTV using OpenCV and Python; server integration for monitoring and analytics.",
    tags: [
      { name: "OpenCV", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
    ],
    image: backend,
    source_code_link: "#",
  },
  {
    name: "Face2Face App",
    description: "Multi-video calling with integrated gaming and live chat.",
    tags: [
      { name: "WebRTC", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
    ],
    image: chatapp,
    source_code_link: "https://vaibhavkhandare.github.io/F2FVCA/",
  },
];

const testimonials = [];

export { projects, services, technologies, experiences, testimonials };
