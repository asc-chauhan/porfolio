export const personalInfo = {
  name: "Anshul Singh Chauhan",
  tagline: "Software Engineer | Building scalable systems",
  email: "anshulasc151976@gmail.com",
  phone: "7386253324",
  linkedin: "https://linkedin.com/in/anshul256691234/",
  github: "https://github.com/asc-chauhan",
  leetcode: "https://leetcode.com/u/perocomder/",
};

export const about = {
  bio: `I'm Anshul Singh Chauhan, a B.E. graduate from BITS Pilani (EEE, 8.03 GPA). Currently an MTS-I at Nielsen with ~11 months of experience building scalable data pipelines and backend systems, plus 5 months as an embedded software intern at Texas Instruments.`,
  bio2: `I'm passionate about development — building products and engineering solutions end-to-end. Outside of work, I enjoy gaming, hitting the gym, and swimming — I've competed at the district level. Former Head Boy of my school.`,
  highlights: [
    { label: "Experience", value: "~1.5 years" },
    { label: "Current Role", value: "MTS-I @ Nielsen" },
    { label: "Education", value: "BITS Pilani" },
    { label: "Focus", value: "Software Engineering" },
  ],
};

export const experience = [
  {
    company: "Nielsen",
    role: "Member of Technical Staff I",
    location: "Bangalore",
    period: "July 2025 – Present",
    points: [
      "Built filter search and entity resolution APIs in a Spring Boot microservice over OpenSearch with multi-index queries, wildcard matching, field collapsing, and hierarchical filter resolution (advertiser → campaign → publisher) — serving 600+ users across 200K+ campaign entities with sub-400ms response times.",
      "Designed a caching strategy using Caffeine (TTL-based eviction, 500-entry cap) achieving sub-10ms cached responses. Conducted k6 load testing validating p95 < 390ms at 15 req/s with 0% error rate under concurrent load.",
      "Designed idempotent incremental merge logic with partition-level deduplication, reducing daily write volume from 162M+ to ~2M rows (98.7% reduction) across 17 international markets, cutting EMR compute costs and eliminating redundant S3 overwrites.",
      "Owned and productionized a publisher-vs-publisher methodology service mapping 500+ group campaigns across 3 publisher groups, replacing ad-hoc scripts with a modular, config-driven Python backend integrated into CI/CD.",
      "Led a schema migration across 3 source tables (tv_panel_viewing, IVT, billing) by refactoring data models, transformation logic, and EMR bootstrap configurations — delivered with zero downstream breakage across production pipelines.",
      "Integrated DQC SDK into the ingestion pipeline with automated quality checks publishing to Grafana dashboards, eliminating 100% of manual validation effort and enabling real-time data health observability.",
    ],
    tech: ["Java", "Spring Boot", "OpenSearch", "Caffeine", "k6", "Python", "Scala", "Spark", "Airflow", "AWS EMR", "S3", "Grafana", "CI/CD"],
  },
  {
    company: "Texas Instruments",
    role: "Embedded Software Intern",
    location: "Bangalore",
    period: "Aug 2024 – Dec 2024",
    points: [
      "Developed a Python-based I2C communication interface to programmatically read/write motor control parameters to EEPROM, eliminating manual register-level configuration.",
      "Built a configurable automation tool accepting user-defined parameters to execute end-to-end workflows, significantly reducing manual effort and repetitive testing cycles.",
      "Analyzed competitor chips for Brushless DC motors, informing sensorless field-oriented control improvements.",
    ],
    tech: ["Python", "I2C", "EEPROM", "Embedded Systems"],
  },
  {
    company: "STEM4ALL",
    role: "Python Instructor (Intern)",
    location: "Remote, USA",
    period: "May 2023 – July 2023",
    points: [
      "Trained school students in Python for the USACO Olympiad, enhancing their problem-solving and programming skills.",
      "Developed a comprehensive curriculum with challenges from platforms like USACO and CodeChef to build programming proficiency.",
      "Took practice sessions and curated problem sets to progressively improve students' competitive programming abilities.",
    ],
    tech: ["Python", "DSA", "Curriculum Design", "USACO"],
  },
];

export const projects = [
  {
    title: "Full-Stack eCommerce Platform",
    description:
      "Complete eCommerce platform with JWT auth, role-based access control, Stripe payments, and admin analytics dashboard.",
    highlights: [
      "Stateless JWT auth with HTTP cookie & Bearer token strategies via Spring Security",
      "Stripe PaymentIntent API with stepper-based checkout flow",
      "Normalized relational schema (10 JPA entities) with dynamic search",
      "Admin analytics dashboard with aggregate JPQL queries",
    ],
    tech: ["Spring Boot", "React", "Redux", "PostgreSQL", "Spring Security", "Stripe", "Tailwind CSS"],
    live: "https://ecom-frontend-mv6g.onrender.com",
    github: "https://github.com/asc-chauhan/springEcommerce",
    github2: "https://github.com/asc-chauhan/ecom-frontend",
    image: "/images/ecom.png",
    featured: true,
  },
  {
    title: "ResumeLens – AI Resume Analyzer",
    description:
      "Async resume analysis platform using Gemini 2.5 Flash multimodal model to generate ATS scores and critique with optional job description matching.",
    highlights: [
      "Producer-consumer pipeline using Redis Queue with Valkey",
      "5-stage state machine: saving → queued → converting → analyzing → processed",
      "Non-blocking file I/O with aiofiles and PDF-to-image conversion",
      "Containerized 4 services with Docker Compose",
    ],
    tech: ["FastAPI", "MongoDB", "Redis", "Docker", "Gemini AI", "Python"],
    live: "https://resume-analyser-i9y1.onrender.com",
    github: "https://github.com/asc-chauhan/Gen-AI-project",
    image: "/images/resumelens.png",
    featured: true,
  },

  {
    title: "Hotel Simulation",
    description:
      "C-based hotel management system using OS concepts like IPC and synchronization with multi-process role simulation.",
    highlights: [
      "Simulated Admin, Manager, Waiter, and Customer roles as processes",
      "Real-time interaction and billing with multi-terminal execution",
    ],
    tech: ["C", "IPC", "Process Sync", "OS Concepts"],
    github: "https://github.com/asc-chauhan/hotel-simulation",
    featured: false,
  },
  {
    title: "Omnifood",
    description:
      "Responsive e-commerce webpage with an adaptive, user-friendly interface built with modern HTML/CSS practices.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://anshulomnifood.netlify.app/",
    image: "/images/omnifood.png",
    featured: false,
  },
  {
    title: "Pig Game",
    description:
      "Two-player dice game with dynamic game logic, turn-based mechanics, and interactive JavaScript gameplay.",
    tech: ["JavaScript", "HTML", "CSS"],
    live: "https://thepiggameanshul.netlify.app/",
    image: "/images/piggame.png",
    featured: false,
  },
];

export const skills = {
  Languages: ["C++", "Java", "Python", "Scala", "SQL"],
  "Frameworks & Tools": ["Spring Boot", "Spring Security", "React", "Redux", "FastAPI", "Apache Spark", "Airflow", "k6", "Grafana", "ScalaTest"],
  "Databases & Infra": ["AWS (S3, EMR)", "Docker", "Kubernetes", "Git", "CI/CD", "Redis", "MongoDB", "OpenSearch", "PostgreSQL"],
  Concepts: ["REST APIs", "Microservices", "System Design", "OOP", "Design Patterns", "DSA", "DBMS", "OS", "CN"],
};

export const education = {
  institution: "Birla Institute of Technology and Science, Pilani",
  degree: "B.E., Electronics and Electrical Engineering",
  period: "Aug 2021 – May 2025",
  gpa: "8.03 GPA",
};
