/**
 * Central portfolio content store (`data/portfolio.ts`).
 *
 * All personal details, navigation, education, experience, skills, projects,
 * and social links live in this single file (no backend database).
 *
 * Note: Only verified user-provided facts are populated. Missing details are
 * explicitly marked with clear `[Placeholder]` labels so nothing is fabricated.
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutStat {
  id: string;
  label: string;
  sublabel?: string;
}

export interface Profile {
  name: string;
  initials: string;
  greeting: string;
  headline: string;
  roles: string[];
  location: string;
  email: string;
  shortBio: string;
  bio: string;
  avatarUrl: string;
  avatarAlt: string;
  availability: {
    available: boolean;
    label: string;
  };
  ctaProjectsLabel: string;
  cvUrl: string;
  cvLabel: string;
  viewCvLabel: string;
  stats: AboutStat[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  status: "Completed" | "Pursuing";
  isCurrent?: boolean;
  grade?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
  technologies: string[];
}

export type SkillIconKey = "code" | "globe" | "smartphone" | "chart" | "wrench";

export interface SkillCategory {
  id: string;
  category: string;
  icon: SkillIconKey;
  items: string[];
}

export type ProjectCategory = "Web" | "Mobile" | "Data";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ContactInfo {
  heading: string;
  description: string;
  availableLabel: string;
  email: string;
  location: string;
}

export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export const navLinks: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const profile: Profile = {
  name: "Dishant Patel",
  initials: "DP",
  greeting: "Hi, I'm",
  headline: "Full-Stack Developer (Python/PHP) | Data Science & AI/ML Enthusiast",
  roles: [
    "Full-Stack Developer",
    "Android Developer",
    "Data Science & AI/ML Enthusiast",
  ],
  location: "Bilimora, Navsari, Gujarat, India (studying in Ahmedabad)",
  email: "dishantkukna@gmail.com",
  shortBio:
    "BCA graduate with hands-on experience in full-stack web development (Python/PHP), Android development (Kotlin), and data analytics. I translate business problems into technical solutions.",
  bio: "I'm a BCA graduate with hands-on experience in full-stack web development (Python/PHP), Android development (Kotlin), and data analytics. I enjoy translating business problems into reliable technical solutions, and I'm currently pursuing my MCA in AI & ML to deepen my expertise in machine learning, advanced analytics, and AI-driven applications.",
  avatarUrl: "/assets/profile.jpg",
  avatarAlt: "Portrait of Dishant Patel",
  availability: {
    available: true,
    label: "Available for opportunities",
  },
  ctaProjectsLabel: "View Projects",
  cvUrl: "/assets/Dishant_Patel_Resume.pdf",
  cvLabel: "Download CV",
  viewCvLabel: "View my CV",
  stats: [
    { id: "projects", label: "3+ Projects" },
    { id: "internship", label: "1 Internship" },
    { id: "degree", label: "MCA (AI & ML)" },
  ],
};

export const education: EducationItem[] = [
  {
    id: "mca-aiml",
    degree: "MCA – AI & ML",
    institution: "Rollwala Computer Center, Gujarat University, Ahmedabad",
    period: "2026 – Present (Pursuing)",
    status: "Pursuing",
    isCurrent: true,
  },
  {
    id: "bca",
    degree: "BCA",
    institution: "V.S. Patel College of Arts & Science, Bilimora – VNSGU University",
    period: "Graduated 2026",
    status: "Completed",
    grade: "CGPA 7.11",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "vasudhara-dairy-intern",
    role: "Software Development Intern",
    company: "Vasudhara Dairy (Dudh Sanjivni Scheme)",
    period: "December 2025",
    bullets: [
      "Developed a backend system to track milk collection, distribution and payments for a dairy cooperative",
      "Designed a relational database schema and optimized queries for real-time inventory tracking",
      "Worked directly with stakeholders to understand business needs and deliver practical solutions",
    ],
    technologies: ["PHP", "MySQL"],
  },
];

export const skills: SkillCategory[] = [
  {
    id: "languages",
    category: "Languages",
    icon: "code",
    items: ["Python", "JavaScript", "PHP", "HTML", "CSS", "Kotlin"],
  },
  {
    id: "web-development",
    category: "Web Development",
    icon: "globe",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Design",
      "PHP",
      "Node.js",
      "RESTful APIs",
      "Database Design",
    ],
  },
  {
    id: "mobile-development",
    category: "Mobile Development",
    icon: "smartphone",
    items: [
      "Android (Kotlin)",
      "Firebase Auth",
      "Firestore",
      "Real-time Sync",
    ],
  },
  {
    id: "data-science-analytics",
    category: "Data Science & Analytics",
    icon: "chart",
    items: [
      "Python (Pandas, NumPy)",
      "Data Visualization",
      "Statistical Analysis",
      "Jupyter Notebook",
    ],
  },
  {
    id: "tools-platforms",
    category: "Tools & Platforms",
    icon: "wrench",
    items: ["MySQL", "Firebase", "Git/GitHub", "Canva"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "serveease",
    title: "ServeEase – Home Services Booking Android App",
    category: "Mobile",
    summary:
      "A three-role mobile platform where users book home services, providers manage their listings, and admins oversee operations. Uses secure Firebase authentication and real-time Firestore sync across roles, with role-specific UI workflows.",
    highlights: [
      "Three-role mobile platform supporting customers booking home services, providers managing listings, and admins overseeing operations.",
      "Secure user authentication powered by Firebase Auth across roles.",
      "Real-time Firestore synchronization and media handling with Firebase Storage.",
      "Role-specific UI workflows tailored to each user type.",
    ],
    imageUrl: "/assets/projects/serveease.png",
    imageAlt: "ServeEase Home Services Booking Android App preview",
    tags: ["Kotlin", "Firebase Auth", "Firestore", "Storage"],
    repoUrl: "https://github.com/D1shu/HomeService",
    liveUrl: "",
    featured: true,
  },
  {
    id: "aqi-dashboard",
    title: "AQI Data Analytics Dashboard",
    category: "Data",
    summary:
      "Interactive dashboard analyzing air quality trends across major Indian cities using CPCB data (2020–2024), with filtering and time-series analysis.",
    highlights: [
      "Analyzes air quality trends across major Indian cities using CPCB data (2020–2024).",
      "Interactive filtering for exploring city-level and temporal patterns.",
      "Time-series analysis and interactive visualization built with Python, Pandas, and Streamlit.",
    ],
    imageUrl: "/assets/projects/aqi-dashboard.png",
    imageAlt: "AQI Data Analytics Dashboard preview",
    tags: ["Python", "Pandas", "Streamlit"],
    repoUrl: "https://github.com/D1shu/AQI-Data-Analytics",
    liveUrl: "",
    featured: true,
  },
  {
    id: "prime-furniture",
    title: "PrimeFurniture E-commerce Site",
    category: "Web",
    summary:
      "Responsive e-commerce and institutional websites with product management, user authentication and admin panels.",
    highlights: [
      "Responsive e-commerce and institutional web pages built with HTML5, CSS3, and JavaScript.",
      "Backend logic and relational data modeling powered by PHP and MySQL.",
      "Includes product management, user authentication, and dedicated admin panels.",
    ],
    imageUrl: "/assets/projects/prime-furniture.png",
    imageAlt: "PrimeFurniture E-commerce Site preview",
    tags: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    repoUrl:
      "https://github.com/D1shu/furniture-shop-php-project/tree/main/prime_furniture",
    liveUrl: "",
    featured: true,
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    platform: "github",
    label: "GitHub",
    href: "https://github.com/D1shu",
    handle: "@D1shu",
  },
  {
    id: "linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dishant-kukna-593b66307/",
    handle: "dishant-kukna",
  },
  {
    id: "email",
    platform: "email",
    label: "Email",
    href: "mailto:dishantkukna@gmail.com",
    handle: "dishantkukna@gmail.com",
  },
];

export const contactInfo: ContactInfo = {
  heading: "Let's work together",
  description:
    "Have a project idea, internship opportunity, or collaboration in mind? Send me a message and I'll get back to you soon.",
  availableLabel: "Available",
  email: "dishantkukna@gmail.com",
  location: "Gujarat, India",
};

export const portfolioData = {
  navLinks,
  profile,
  education,
  experience,
  skills,
  projects,
  socialLinks,
  contactInfo,
};
