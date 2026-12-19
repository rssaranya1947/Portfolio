export interface ProjectItem {
  slug: string;
  index: string;
  category: string;
  title: string;
  badge?: string;
  status?: string;
  tagline: string;
  summary: string;
  techStack: string[];
  accentTint: string;
  visualCode: string;
  imagePlaceholderLabel: string;
  highlights: string[];
}

export interface SystemItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  headlineTop: string;
  headlineAccent: string;
  headlineEnd: string;
  subLine: string;
  darkCover: boolean;
  fullWidth?: boolean;
  icon: "shield" | "server" | "database" | "terminal";
  tags: string[];
  details: string[];
}

export interface SkillGroup {
  title: string;
  items: {
    name: string;
    iconKey: string;
    levelLabel: string;
    levelPercent: number;
  }[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "globe" | "workflow" | "cpu" | "database" | "code";
  deliverables: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  status: string;
  credentialPlaceholder: string;
  description: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  bullets: string[];
}

/**
 * Update RESUME_PDF_PATH when uploading your actual resume PDF to /public.
 * Example: place your file at public/resume/Saranya-RS-Resume.pdf
 */
export const RESUME_PDF_PATH = "/resume/Saranya-RS-Resume.pdf";

export const SARANYA_PROFILE = {
  firstName: "SARANYA",
  lastName: "R S",
  fullName: "Saranya R S",
  initials: "SR",
  professionalTitle: "Aspiring Java Software Engineer",
  department: "Computer Science and Engineering",
  college: "J.J. College of Engineering and Technology",
  locationTitle: "J.J. College of Engineering and Technology",
  locationSubtitle: "Computer Science and Engineering",
  quote: "“Learn through practice. Build solutions that matter.”",
  craftSummary:
    "I am a Computer Science and Engineering student passionate about Java programming, software development, and emerging technologies. I enjoy learning through practical implementation, exploring new technologies, and building projects that solve real-world problems. I am continuously improving my technical skills and looking for opportunities to gain practical industry experience.",
  craftTags: ["JAVA", "C / C++", "SQL / MYSQL", "HTML"],
  mindsetText:
    "I believe in steady, hands-on growth — strengthening core Java and problem-solving fundamentals step by step, and turning curiosity into working projects.",
  email: "rssaranya1947@gmail.com",
  resumePath: RESUME_PDF_PATH,
  profileImageSrc: "", // Optional: add "/profile.jpg" in /public to display your photo
  mindsetImageSrc: "", // Optional: add "/mindset.jpg" in /public to display a personal visual
  socials: {
    github: "https://github.com/rssaranya1947",
    linkedin: "https://www.linkedin.com/in/saranya-r-s-98b87837b/",
    email: "mailto:rssaranya1947@gmail.com",
  },
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: "saranyamart-java-ecommerce",
    index: "01",
    category: "Java Application",
    title: "SaranyaMart – Java E-commerce Application",
    badge: "Java Project",
    tagline:
      "A Java-based e-commerce application with Buyer and Seller roles, user registration, and product-related functionality.",
    summary:
      "A Java-based e-commerce application featuring separate Buyer and Seller roles, user registration flows, and product-related management functionality built with Object-Oriented Programming.",
    techStack: ["Java", "Object-Oriented Programming", "Collections", "Exception Handling"],
    accentTint: "from-[#2563EB]/30 via-[#0B1F3A]/85 to-[#071426]",
    visualCode:
      "class SaranyaMart { // Buyer & Seller roles, user registration, product catalog }",
    imagePlaceholderLabel: "SaranyaMart · Java E-commerce",
    highlights: [
      "Role-based workflows supporting Buyer and Seller actions.",
      "User registration and structured product-related functionality.",
      "Built in Java using OOP principles, Collections, and Exception Handling.",
    ],
  },
  {
    slug: "ai-resume-builder",
    index: "02",
    category: "In Progress",
    title: "AI Resume Builder",
    badge: "In Progress",
    status: "In Progress",
    tagline:
      "An application designed to help users create and customize resumes based on company job descriptions.",
    summary:
      "An application designed to help users create and customize resumes tailored to specific company job descriptions. Currently in active development.",
    techStack: ["In Progress", "Job Description Customization", "Software Development"],
    accentTint: "from-[#3B82F6]/25 via-[#0B1F3A]/85 to-[#071426]",
    visualCode:
      "// Status: In Progress — Customizing resumes based on company job descriptions",
    imagePlaceholderLabel: "AI Resume Builder · In Progress",
    highlights: [
      "Focused on tailoring resume content to match target job descriptions.",
      "Designed to streamline resume creation and customization for applicants.",
      "Status: In Progress.",
    ],
  },
  {
    slug: "restaurant-ordering-system",
    index: "03",
    category: "Web Mini-Project",
    title: "Restaurant Ordering System",
    badge: "Mini-Project",
    tagline:
      "An individually developed mini-project designed to manage restaurant orders through a web interface.",
    summary:
      "An individually developed mini-project built to manage restaurant food orders cleanly through a structured web interface.",
    techStack: ["HTML", "Web Interface", "Order Management"],
    accentTint: "from-[#38BDF8]/25 via-[#0B1F3A]/85 to-[#071426]",
    visualCode:
      "<!-- Restaurant Ordering System: Individually developed web mini-project -->",
    imagePlaceholderLabel: "Restaurant Ordering System",
    highlights: [
      "Individually developed from concept to working web interface.",
      "Designed to organize and manage restaurant order workflows.",
    ],
  },
  {
    slug: "digital-pistol-target-system",
    index: "04",
    category: "Computer Vision Prototype",
    title: "Digital Pistol Target System",
    badge: "Prototype",
    tagline:
      "A prototype project focused on digital scoring for air-rifle target shooting using a camera and computer vision techniques.",
    summary:
      "A prototype project exploring digital scoring for air-rifle target shooting by analyzing camera input with computer vision techniques.",
    techStack: ["Python", "Computer Vision", "Camera Input", "Prototype"],
    accentTint: "from-[#38BDF8]/25 via-[#0E2748]/85 to-[#071426]",
    visualCode:
      "# Prototype: Camera-assisted digital scoring using computer vision techniques",
    imagePlaceholderLabel: "Digital Pistol Target System",
    highlights: [
      "Prototype focused on digital scoring for air-rifle target shooting.",
      "Applies camera capture and computer vision techniques for target evaluation.",
    ],
  },
  {
    slug: "lab-management-system",
    index: "05",
    category: "Proposed Web System",
    title: "Lab Management System",
    badge: "Proposed",
    status: "Proposed",
    tagline:
      "A proposed web-based system to manage student entry and exit records, project details, and laboratory activities.",
    summary:
      "A proposed web-based system designed to track student entry and exit records, organize project details, and manage daily laboratory activities.",
    techStack: ["HTML", "MySQL", "Web-Based Concept"],
    accentTint: "from-[#2563EB]/25 via-[#0B1F3A]/90 to-[#071426]",
    visualCode:
      "-- Proposed: Manage student entry/exit records, project details & lab activities",
    imagePlaceholderLabel: "Lab Management System",
    highlights: [
      "Covers student entry and exit log tracking for laboratories.",
      "Centralizes project details and laboratory activity records.",
    ],
  },
];

export const ENGINEERING_SYSTEMS: SystemItem[] = [
  {
    id: "sys-java-oop",
    eyebrow: "Java & Core Concepts",
    title: "Object-Oriented Java Foundations",
    description:
      "Practical application of classes, inheritance, polymorphism, exception handling, and Java Collections.",
    headlineTop: "building with ",
    headlineAccent: "Core Java",
    headlineEnd: " & clean OOP.",
    subLine: "OOP · Collections · Exception Handling · Modular Structure",
    darkCover: true,
    fullWidth: true,
    icon: "shield",
    tags: ["Java", "OOP", "Collections", "Exception Handling"],
    details: [
      "Practicing clean object-oriented modeling as demonstrated in SaranyaMart.",
      "Handling runtime errors gracefully with structured Java exception handling.",
      "Using Lists, Sets, and Maps from the Java Collections framework.",
    ],
  },
  {
    id: "sys-dsa-foundations",
    eyebrow: "Problem Solving",
    title: "Data Structures, Searching & Sorting",
    description:
      "Building step-by-step fluency in arrays, searching, sorting, and foundational data structures.",
    headlineTop: "Step by ",
    headlineAccent: "step",
    headlineEnd: " logic.",
    subLine: "Data Structures · Searching and Sorting",
    darkCover: false,
    icon: "terminal",
    tags: ["Data Structures", "Searching and Sorting", "Java / C++"],
    details: [
      "Implementing core searching and sorting techniques to build algorithmic clarity.",
      "Strengthening fundamentals across Java, C++, and Python.",
    ],
  },
  {
    id: "sys-mysql-db",
    eyebrow: "Database Practice",
    title: "MySQL & Relational Data Modeling",
    description:
      "Structuring tables and queries using MySQL and MySQL Workbench for project storage.",
    headlineTop: "Structured ",
    headlineAccent: "MySQL",
    headlineEnd: " schemas.",
    subLine: "MySQL · MySQL Workbench · Table Design",
    darkCover: false,
    icon: "database",
    tags: ["MySQL", "MySQL Workbench"],
    details: [
      "Designing relational tables and queries using MySQL Workbench.",
      "Supporting structured storage for projects like Lab Management System.",
    ],
  },
  {
    id: "sys-web-cv",
    eyebrow: "Emerging Tech Exploration",
    title: "Web Interfaces & Computer Vision Prototypes",
    description:
      "Exploring practical web interfaces with HTML and camera-based prototyping with Python.",
    headlineTop: "Learning ",
    headlineAccent: "by building",
    headlineEnd: " real ideas.",
    subLine: "HTML · Python · Practical Prototypes",
    darkCover: false,
    icon: "server",
    tags: ["HTML", "Python", "Git & GitHub"],
    details: [
      "Built web interfaces such as the Restaurant Ordering System mini-project.",
      "Explored camera-based digital scoring in the Digital Pistol Target System prototype.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: [
      {
        name: "Java",
        iconKey: "java",
        levelLabel: "Beginner · Core Java & OOP",
        levelPercent: 45,
      },
      { name: "C++", iconKey: "cpp", levelLabel: "Beginner", levelPercent: 40 },
      { name: "C", iconKey: "c", levelLabel: "Basic", levelPercent: 35 },
    ],
  },
  {
    title: "Database & Web",
    items: [
      {
        name: "SQL / MySQL",
        iconKey: "mysql",
        levelLabel: "Very Basic · Queries, Keys & JOINs",
        levelPercent: 30,
      },
      { name: "HTML", iconKey: "web", levelLabel: "Basic", levelPercent: 35 },
    ],
  },
  {
    title: "Data Structures & Algorithms",
    items: [
      {
        name: "Arrays, Stacks & Queues",
        iconKey: "dsa",
        levelLabel: "Basic Understanding",
        levelPercent: 38,
      },
      {
        name: "Linked Lists, Trees & Graphs",
        iconKey: "layers",
        levelLabel: "Basic Understanding",
        levelPercent: 35,
      },
      {
        name: "Searching & Sorting",
        iconKey: "sort",
        levelLabel: "Basic Understanding",
        levelPercent: 40,
      },
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    title: "Java Application Development",
    description:
      "Building structured Java applications using Object-Oriented Programming, Collections, and Exception Handling.",
    icon: "code",
    deliverables: [
      "Role-based Java applications (e.g., SaranyaMart)",
      "Clean OOP class design",
      "Modular problem solving",
    ],
  },
  {
    title: "Core Programming & DSA Practice",
    description:
      "Applying Data Structures, Searching and Sorting, and algorithmic thinking across Java and C++.",
    icon: "workflow",
    deliverables: [
      "Searching and sorting logic",
      "Structured data handling",
      "Step-by-step debugging",
    ],
  },
  {
    title: "MySQL Database Design",
    description:
      "Creating organized relational databases and practicing SQL queries with MySQL and MySQL Workbench.",
    icon: "database",
    deliverables: [
      "Relational table schemas",
      "MySQL Workbench querying",
      "Record management design",
    ],
  },
  {
    title: "Web Interfaces & Mini-Projects",
    description:
      "Developing clean HTML-based web interfaces for academic and practical mini-projects.",
    icon: "globe",
    deliverables: [
      "Web order & lab management concepts",
      "Responsive layout structure",
      "Practical user flows",
    ],
  },
  {
    title: "Prototyping & Emerging Tech",
    description:
      "Exploring innovative ideas such as computer-vision scoring prototypes and AI-assisted tools.",
    icon: "cpu",
    deliverables: [
      "Hands-on prototype exploration",
      "Team innovation challenges",
      "Continuous technical learning",
    ],
  },
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    id: "cert-html-unstop",
    title: "HTML Certificate",
    issuer: "Unstop",
    detail: "Web Fundamentals Certification",
    status: "Completed",
    credentialPlaceholder: "Verified on Unstop (add PDF in /public/certificates/ if desired)",
    description:
      "Completed the HTML Certificate through Unstop, covering foundational HTML document structure and web page markup.",
  },
  {
    id: "cert-genai-google",
    title: "Generative AI",
    issuer: "Google Skills",
    detail: "Generative AI Learning Track",
    status: "In Progress",
    credentialPlaceholder: "Google Skills Learning Path (In Progress)",
    description:
      "Currently pursuing the Generative AI learning track on Google Skills to strengthen understanding of modern AI concepts and workflows.",
  },
  {
    id: "cert-solve-for-society",
    title: "4th Place — National-Level Ideathon “Solve for Society”",
    issuer: "National-Level Ideathon",
    detail: "Social Media Superstar Award · ₹2,000 Amazon Voucher",
    status: "Achievement",
    credentialPlaceholder: "Exoskeleton project supporting mobility for paralysed patients",
    description:
      "Achieved 4th place at the National-Level Ideathon “Solve for Society” for an exoskeleton project designed to support mobility and movement for paralysed patients; also received the Social Media Superstar Award and a ₹2,000 Amazon voucher.",
  },
  {
    id: "cert-promptopia",
    title: "1st Place — Promptopia",
    issuer: "Dhanalakshmi Srinivasan University",
    detail: "1st Place Competition Winner",
    status: "Achievement",
    credentialPlaceholder: "Promptopia competition conducted by Dhanalakshmi Srinivasan University",
    description:
      "Won 1st place in Promptopia, a competition conducted by Dhanalakshmi Srinivasan University.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    title: "B.E. Computer Science and Engineering",
    organization: "J.J. College of Engineering and Technology",
    period: "Undergraduate",
    bullets: [
      "Computer Science and Engineering student building practical foundations in Java, OOP, Data Structures, and basic SQL/MySQL",
    ],
  },
  {
    title: "National-Level Ideathon “Solve for Society” — 4th Place",
    organization: "Innovation Achievement",
    period: "Achievement",
    bullets: [
      "Project on an exoskeleton designed to support mobility and movement for paralysed patients",
      "Received the Social Media Superstar Award",
      "Awarded a ₹2,000 Amazon voucher",
    ],
  },
  {
    title: "Promptopia — 1st Place",
    organization: "Competition conducted by Dhanalakshmi Srinivasan University",
    period: "Achievement",
    bullets: [
      "Secured 1st place in the Promptopia competition",
    ],
  },
  {
    title: "Certifications & Learning",
    organization: "Unstop & Google Skills",
    period: "Ongoing",
    bullets: [
      "HTML Certificate — Unstop (Completed)",
      "Generative AI — Google Skills (In Progress)",
    ],
  },
];

export const ASSISTANT_QUICK_PROMPTS = [
  { label: "About Saranya", query: "Tell me about Saranya R S." },
  { label: "Technical Skills", query: "What are Saranya's technical skills?" },
  { label: "Projects", query: "What projects has Saranya worked on?" },
  { label: "Achievements", query: "What are Saranya's achievements?" },
];

export function replyAsSaranyaAssistant(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("about") || q.includes("saranya") || q.includes("department") || q.includes("college") || q.includes("intro")) {
    return `${SARANYA_PROFILE.craftSummary} She is studying Computer Science and Engineering at ${SARANYA_PROFILE.college}.`;
  }
  if (q.includes("skill") || q.includes("java") || q.includes("tool") || q.includes("tech")) {
    return "Saranya's technical skills include Programming Languages (Java beginner: Core Java & OOP fundamentals, C++ beginner, C basic), Database (SQL/MySQL very basic: simple queries, primary/foreign keys, JOIN concepts), Web (HTML basic), and Data Structures & Algorithms (basic understanding of arrays, stacks, queues, linked lists, trees, graphs, searching and sorting).";
  }
  if (q.includes("project") || q.includes("mart") || q.includes("resume") || q.includes("lab")) {
    return "Her projects include SaranyaMart – Java E-commerce Application, AI Resume Builder (In Progress), Restaurant Ordering System, Digital Pistol Target System (prototype), and Lab Management System.";
  }
  if (q.includes("achiev") || q.includes("promptopia") || q.includes("solve") || q.includes("cert") || q.includes("unstop")) {
    return "Her achievements and certifications include 4th place at the National-Level Ideathon “Solve for Society” (exoskeleton project, Social Media Superstar Award, ₹2,000 Amazon voucher), 1st place in Promptopia (Dhanalakshmi Srinivasan University), HTML Certificate (Unstop), and Generative AI on Google Skills (In Progress).";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("github") || q.includes("linkedin")) {
    return "You can reach Saranya at rssaranya1947@gmail.com, view her GitHub (github.com/rssaranya1947), or connect on LinkedIn.";
  }
  return `Hi! I'm Saranya R S's portfolio assistant. Ask about her Computer Science and Engineering studies at ${SARANYA_PROFILE.college}, her Java & MySQL skills, her five projects, or her achievements.`;
}
