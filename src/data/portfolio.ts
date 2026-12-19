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
  locationTitle: "Computer Science & Engineering",
  locationSubtitle: "Aspiring Java Software Engineer",
  quote: "“Learn through practice. Build solutions that matter.”",
  craftSummary:
    "I am a Computer Science and Engineering student passionate about Java programming, software development, and emerging technologies. I enjoy learning through practical implementation, exploring new technologies, and building projects that solve real-world problems. I am continuously improving my technical skills and looking for opportunities to gain practical industry experience.",
  craftTags: ["JAVA", "OOP", "DATA STRUCTURES", "MYSQL"],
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
    accentTint: "from-emerald-500/25 via-emerald-950/30 to-black",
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
    accentTint: "from-teal-500/20 via-neutral-900 to-black",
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
    accentTint: "from-emerald-600/20 via-zinc-900 to-black",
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
    accentTint: "from-cyan-500/20 via-neutral-900 to-black",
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
    accentTint: "from-emerald-500/20 via-stone-900 to-black",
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
      { name: "Java", iconKey: "java", levelLabel: "Core Focus", levelPercent: 65 },
      { name: "C++", iconKey: "cpp", levelLabel: "Foundational", levelPercent: 55 },
      { name: "Python", iconKey: "python", levelLabel: "Beginner", levelPercent: 50 },
      { name: "HTML", iconKey: "web", levelLabel: "Foundational", levelPercent: 60 },
    ],
  },
  {
    title: "Database",
    items: [{ name: "MySQL", iconKey: "mysql", levelLabel: "Beginner", levelPercent: 55 }],
  },
  {
    title: "Core Concepts",
    items: [
      {
        name: "Object-Oriented Programming",
        iconKey: "oop",
        levelLabel: "Foundational",
        levelPercent: 65,
      },
      { name: "Data Structures", iconKey: "dsa", levelLabel: "Learning", levelPercent: 55 },
      {
        name: "Searching and Sorting",
        iconKey: "sort",
        levelLabel: "Foundational",
        levelPercent: 60,
      },
      {
        name: "Exception Handling",
        iconKey: "shield",
        levelLabel: "Foundational",
        levelPercent: 60,
      },
      { name: "Collections", iconKey: "layers", levelLabel: "Learning", levelPercent: 55 },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "VS Code", iconKey: "vscode", levelLabel: "Daily Tool", levelPercent: 65 },
      { name: "MySQL Workbench", iconKey: "dbtool", levelLabel: "Beginner", levelPercent: 55 },
      { name: "Git", iconKey: "git", levelLabel: "Beginner", levelPercent: 55 },
      { name: "GitHub", iconKey: "github", levelLabel: "Beginner", levelPercent: 60 },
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
    id: "cert-afe-4th",
    title: "Amazon Future Engineers – Pan-India Innovation Challenge (4th Place)",
    issuer: "Amazon Future Engineers",
    detail: "Exoskeleton / Flood-Relief Rover Innovation",
    status: "Achievement",
    credentialPlaceholder: "/certificates/afe-innovation-challenge.pdf (Optional)",
    description:
      "Achieved 4th place in the Amazon Future Engineers – Pan-India Innovation Challenge for the exoskeleton / flood-relief rover innovation.",
  },
  {
    id: "cert-afe-social",
    title: "Social Media Superstar Recognition & ₹2,000 Amazon Voucher",
    issuer: "Amazon Future Engineers – Pan-India Innovation Challenge",
    detail: "₹2,000 Amazon Voucher Winner",
    status: "Recognition",
    credentialPlaceholder: "/certificates/afe-social-superstar.pdf (Optional)",
    description:
      "Awarded the Social Media Superstar recognition along with a ₹2,000 Amazon voucher during the Amazon Future Engineers – Pan-India Innovation Challenge.",
  },
  {
    id: "cert-chisel",
    title: "Chisel Communication Training",
    issuer: "Chisel",
    detail: "Communication & Soft Skills Training",
    status: "Completed",
    credentialPlaceholder: "/certificates/chisel-communication.pdf (Optional)",
    description:
      "Completed Chisel communication training focused on structured presentation, clarity, and professional communication.",
  },
  {
    id: "cert-editable-slot",
    title: "Additional Certificate (Editable Slot)",
    issuer: "Add Issuer / Platform",
    detail: "Editable Certificate Placeholder",
    status: "Editable",
    credentialPlaceholder: "Add your certificate PDF in /public/certificates/",
    description:
      "Editable slot reserved for adding verified certificates when ready in src/data/portfolio.ts.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    title: "Amazon Future Engineers – Pan-India Innovation Challenge",
    organization: "Innovation & Team Achievement",
    period: "Achievement",
    bullets: [
      "Fourth-place achievement for the exoskeleton/flood-relief rover innovation",
      "Social Media Superstar recognition",
      "Awarded ₹2,000 Amazon voucher",
    ],
  },
  {
    title: "Chisel Communication Training",
    organization: "Professional & Communication Development",
    period: "Training",
    bullets: [
      "Completed structured communication training with Chisel",
      "Strengthened presentation clarity, collaborative communication, and technical articulation",
    ],
  },
  {
    title: "Computer Science and Engineering Student",
    organization: "Department of Computer Science and Engineering",
    period: "Current",
    bullets: [
      "Aspiring Java Software Engineer building practical projects in Java, OOP, Data Structures, and MySQL",
      "Actively seeking internship and entry-level opportunities to gain real-world industry experience",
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
  if (q.includes("about") || q.includes("saranya") || q.includes("department") || q.includes("intro")) {
    return SARANYA_PROFILE.craftSummary;
  }
  if (q.includes("skill") || q.includes("java") || q.includes("tool") || q.includes("tech")) {
    return "Saranya's technical skills include Programming Languages (Java, C++, Python, HTML), Database (MySQL), Core Concepts (Object-Oriented Programming, Data Structures, Searching and Sorting, Exception Handling, Collections), and Tools (VS Code, MySQL Workbench, Git, GitHub).";
  }
  if (q.includes("project") || q.includes("mart") || q.includes("resume") || q.includes("lab")) {
    return "Her projects include SaranyaMart – Java E-commerce Application, AI Resume Builder (In Progress), Restaurant Ordering System, Digital Pistol Target System (prototype), and Lab Management System (proposed).";
  }
  if (q.includes("achiev") || q.includes("amazon") || q.includes("chisel") || q.includes("cert")) {
    return "Her achievements include 4th place at the Amazon Future Engineers – Pan-India Innovation Challenge (exoskeleton/flood-relief rover innovation), Social Media Superstar recognition with a ₹2,000 Amazon voucher, and Chisel communication training.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("github") || q.includes("linkedin")) {
    return "You can reach Saranya at rssaranya1947@gmail.com, view her GitHub (github.com/rssaranya1947), or connect on LinkedIn.";
  }
  return "Hi! I'm Saranya R S's portfolio assistant. Ask about her background in Computer Science and Engineering, her Java & MySQL skills, her five projects, or her Amazon Future Engineers achievements.";
}
