export interface StoryChapterData {
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  body: string;
  highlights: string[];
  /** CSS radial gradient color tint for subtle stage ambient lighting */
  glowColor: string;
}

export const STORY_CHAPTERS: StoryChapterData[] = [
  {
    num: "01",
    tag: "Identity",
    title: "Who I Am",
    subtitle: "Senior Full Stack Web Developer · AI-Native Engineer · Team Lead",
    body: "Based in Baldia Town, Karachi, Pakistan and fluent in Urdu and English, I am a motivated and results-driven developer passionate about building modern, scalable, and high-performance digital solutions.",
    highlights: ["Karachi, Pakistan", "Urdu & English", "Product-Focused"],
    glowColor: "rgba(232, 93, 42, 0.16)",
  },
  {
    num: "02",
    tag: "Journey",
    title: "My Development Journey",
    subtitle: "Ameer Chishty Public High School (2022–2024) → DORLD (Private) Limited (2025–Present)",
    body: "After completing Matric with 75% marks in 2024, I progressed into full stack web engineering and now lead end-to-end product development as Senior Full Stack Web Developer & Team Lead at DORLD (Private) Limited.",
    highlights: ["Matric · 75% (2022–2024)", "DORLD Team Lead (2025–Present)", "Continuous Learning"],
    glowColor: "rgba(214, 174, 120, 0.16)",
  },
  {
    num: "03",
    tag: "Craft",
    title: "My Technical Expertise",
    subtitle: "Frontend, Backend Architecture, API Integration & CMS",
    body: "I craft responsive interfaces and full stack architectures using HTML5, CSS3, JavaScript (ES6+), Bootstrap, and WordPress—paired with API integration, database optimization, and Git/GitHub workflows.",
    highlights: ["HTML5 / CSS3 / JS (ES6+)", "Bootstrap & WordPress", "Git & GitHub"],
    glowColor: "rgba(242, 139, 66, 0.16)",
  },
  {
    num: "04",
    tag: "Mindset",
    title: "My Problem-Solving Mindset",
    subtitle: "AI-Native Engineering & Workflow Automation",
    body: "I leverage advanced AI coding tools and AI-assisted development to accelerate delivery, solve complex technical challenges, automate repetitive tasks, and continuously improve application performance.",
    highlights: ["AI-Native Engineering", "AI-Powered Problem Solving", "Workflow Automation"],
    glowColor: "rgba(182, 120, 58, 0.16)",
  },
  {
    num: "05",
    tag: "Leadership",
    title: "My Work Philosophy",
    subtitle: "Smart Engineering, Mentoring & Code Quality",
    body: "As Team Lead, I coordinate engineering workflows, mentor developers, maintain code quality standards, and drive technical decisions to ensure reliable, timely project delivery.",
    highlights: ["Team Coordination", "Developer Mentorship", "Code Quality"],
    glowColor: "rgba(16, 185, 129, 0.12)",
  },
  {
    num: "06",
    tag: "Horizon",
    title: "What I Am Building Next",
    subtitle: "Scalable Web Applications & AI-Powered Engineering Systems",
    body: "Committed to continuous learning and smart innovation—turning ambitious ideas into real-world digital products through resilient full stack engineering and AI-accelerated workflows.",
    highlights: ["End-to-End Products", "Performance Tuning", "Smart Innovation"],
    glowColor: "rgba(242, 139, 66, 0.18)",
  },
];
