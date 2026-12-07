export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  url?: string;
  type: string;
  startDate?: string; // YYYY-MM format, e.g. "2026-06"
  endDate?: string;   // YYYY-MM format or undefined for Present
  isCurrent?: boolean;
  period?: string;    // Fallback or override
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer (Member of Technical Staff - Level 3)",
    company: "Assertion Inc.",
    location: "Pune District, Maharashtra, India · Hybrid",
    type: "Full-time",
    startDate: "2026-10",
    isCurrent: true,
    description:
      "Architecting and scaling core software infrastructure, backend systems, and production services.",
    highlights: [
      "Designing resilient software infrastructure and scalable backend architectures for production workloads.",
      "Leading end-to-end feature development, system design reviews, and service reliability improvements.",
      "Collaborating across engineering teams to optimize performance, deployment pipelines, and code quality."
    ],
    technologies: [
      "Software Infrastructure",
      "Software Design",
      "Go (Golang)",
      "Redpanda",
      "Sentinel",
      "Defender",
      "Screener",
      "SIP",
      "Sandboxes",
      "Claude Code",
      "Agent Skills",
      "Linux",
      "REST APIs"
    ]
  },
  {
    role: "Full Stack Engineer Intern",
    company: "Assertion Inc.",
    location: "Pune District, Maharashtra, India · Hybrid",
    type: "Internship",
    startDate: "2026-06",
    endDate: "2026-10",
    isCurrent: false,
    description:
      "Developing production telephony systems, voice synthesis integrations, backend API pipelines, and Linux service infrastructure.",
    highlights: [
      "Integrated and configured Asterisk telephony services, SIP/FastAGI communication pipelines, and JSON-driven APIs.",
      "Implemented and optimized offline/local text-to-speech synthesis workflows using Piper TTS and espeak-ng engines.",
      "Managed Linux service environments, automated background daemons, and system deployment processes.",
      "Collaborated on debugging production services, improving API throughput, and ensuring high system availability."
    ],
    technologies: [
      "Node.js",
      "Asterisk",
      "Piper TTS",
      "espeak-ng",
      "Linux",
      "REST APIs",
      "JSON"
    ]
  },
  {
    role: "Co-Founder",
    company: "Govlyx",
    location: "Pune District, Maharashtra, India · Remote",
    url: "https://govlyx.com",
    type: "Self-employed",
    startDate: "2025-10",
    isCurrent: true,
    description:
      "Co-founding Govlyx (govlyx.com), a hyperlocal neighborhood and civic engagement platform for India connecting citizens with municipal administration and local communities via 6-digit PIN codes.",
    highlights: [
      "Architected a scalable monorepo codebase using Nx to manage shared packages, web apps, and backend services.",
      "Built civic issue reporting workflows with tamper-proof GPS coordinates, photo evidence, and ward-level routing.",
      "Implemented hyperlocal ward announcements, community alerts, and anonymous PIN-code-based neighborhood discussions."
    ],
    technologies: [
      "Monorepos",
      "Nx",
      "React",
      "TypeScript",
      "Node.js",
      "System Architecture"
    ]
  }
];
