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
      "Built a natural-language entity resolution API (Spring Boot) resolving free-text into 6 entity types via a single OpenSearch msearch across 3 indices — serving 600+ users at p95 390ms with 0% errors.",
      "Engineered its ranking pipeline: score normalization to 0–1 confidence, relevance cutoff, entity-key deduplication, and multi-tier deterministic sort over 200K+ entities.",
      "Built cascading filter-search endpoints using OpenSearch field collapsing and two-phase cross-index lookups for dependent (advertiser → campaign → publisher) filters.",
      "Designed an end-to-end Airflow DAG (15 tasks) orchestrating transient EMR clusters through sequential Spark steps, MDL catalog ingestion, and post-run DQA.",
      "Designed idempotent incremental merge with partition-level dedup, cutting daily write volume from 162M+ to ~2M rows (98.7%) across 17 markets and eliminating redundant S3 overwrites.",
      "Led a schema migration across data models, Spark transformation logic, and EMR bootstrap configs with zero downstream breakage on production pipelines.",
      "Integrated a DQC SDK with per-campaign failure publishing (Trino) that auto-escalates ticket severity by distinct-campaign blast radius, eliminating 100% of manual validation.",
      "Built a personal MCP server (Python, FastMCP) with 20+ tools over Airflow, EMR lifecycle, S3, and Trino SQL to automate day-to-day pipeline debugging.",
    ],
    tech: ["Java", "Spring Boot", "OpenSearch", "k6", "Python", "Scala", "Spark", "Airflow", "AWS EMR", "S3", "Trino", "FastMCP", "CI/CD"],
  },
  {
    company: "Texas Instruments",
    role: "Embedded Software Intern",
    location: "Bangalore",
    period: "Aug 2024 – Dec 2024",
    points: [
      "Built a Python I2C interface to read/write motor control parameters to EEPROM, replacing manual register-level configuration.",
      "Built a configurable automation tool for end-to-end motor testing, cutting repetitive manual test cycles.",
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
      "Complete eCommerce platform with stateless JWT auth, role-based access control, a tamper-proof Stripe checkout, and admin analytics.",
    highlights: [
      "Stateless JWT auth (HttpOnly cookie, BCrypt) with role-based access control",
      "Hardened public signup and cart/address endpoints against privilege escalation and IDOR",
      "Server-authoritative Stripe flow recomputing the charge from the cart to block amount tampering",
      "Resolved stock race conditions with JPA optimistic locking and idempotent PaymentIntent-keyed orders",
      "Cut checkout writes from 3N to 3 queries via batched stock updates and bulk cart clears",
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
      "Async resume analysis platform using the Gemini 2.5 multimodal model for ATS scoring and critique, with optional job-description matching.",
    highlights: [
      "Producer-consumer pipeline (Redis Queue + up to 5 workers) at ~200ms API latency",
      "Gemini 2.5 multimodal ATS scoring on PDF page images plus extracted text",
      "JD-matching that scores a resume against a pasted or uploaded job description",
      "4 resilience patterns: rate limiting, circuit breaker, backpressure, and 120s job timeouts",
      "Redis-availability detection with an in-process fallback for zero-downtime deploys",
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
  "Frameworks & Tools": ["Spring Boot", "Spring Security", "React", "Redux", "FastAPI", "Apache Spark", "Airflow", "k6", "ScalaTest"],
  "Databases & Infra": ["AWS (S3, EMR)", "Docker", "Kubernetes", "Git", "CI/CD", "Redis", "MongoDB", "OpenSearch/Elasticsearch", "PostgreSQL", "MySQL"],
  Concepts: ["REST APIs", "Microservices", "System Design", "OOP", "Design Patterns", "DSA", "DBMS", "OS", "CN"],
};

export const education = {
  institution: "Birla Institute of Technology and Science, Pilani",
  degree: "B.E., Electronics and Electrical Engineering",
  period: "Aug 2021 – May 2025",
  gpa: "8.03 GPA",
};
