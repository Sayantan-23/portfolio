// Public profile copy, from the Monograph v3 mockup. All of it is provisional until the content pass.
export const profile = {
  name: "Sayantan Ghosh",
  email: "sayantan358@gmail.com",
  github: "https://github.com/Sayantan-23",
  linkedin: "https://www.linkedin.com/in/sayantan-ghosh-103740250/",
  location: "Kolkata, India",
  roleLine: "Software engineer — web, mobile & APIs",
  lede: "I build web and mobile apps and the APIs and data systems behind them, and lead the team that ships them.",
  spec: [
    ["Based", "Kolkata, India"],
    ["Role", "Team lead, Weloin Global"],
  ],
  about: {
    howIWork:
      "I think through what people need at each step, then design the flow and build the interface that makes the next action clear.",
    facts: [
      ["Focus", "Web & mobile apps, APIs"],
      ["Team", "Lead at Weloin Global"],
      ["Based", "Kolkata, India"],
    ],
  },
  experience: {
    intro: "Leading a team and working across the stack, from interface to release.",
    role: "Software Engineer",
    summary:
      "I lead my team at Weloin and work across frontend and backend development for web and mobile applications.",
    start: "2024-01",
    startLabel: "Jan 2024",
    endLabel: "Present",
    employer: "Weloin Global Pvt. Ltd.",
    place: "Kolkata",
    duties: [
      [
        "Team leadership",
        "I assign work across the team, track progress against deadlines, and support teammates through code reviews, mentoring, and technical guidance.",
      ],
      ["Frontend & UX", "I design flows and build reusable interfaces that make the next action clear."],
      [
        "Backend & APIs",
        "I build the APIs behind application features and tune database queries, caching, and data fetching.",
      ],
      ["Releases", "I support web and mobile releases and automate build and deployment steps through CI/CD."],
    ],
  },
  toolkit: {
    intro: "The tools I reach for at each step a product takes.",
    areas: [
      { name: "Web", line: "Interfaces people use in the browser.", tools: ["TypeScript", "React", "Next.js", "Vue", "Nuxt"] },
      { name: "Mobile", line: "The same product, in people’s pockets.", tools: ["React Native", "Flutter", "Capacitor"] },
      { name: "Services & data", line: "The APIs and storage behind both.", tools: ["Node.js", "Express", "PostgreSQL", "Redis"] },
      { name: "Delivery", line: "Tests, builds and releases that ship it.", tools: ["Docker", "GitHub Actions", "Vitest", "Testing Library"] },
    ],
  },
  education: [
    { short: "MCA", degree: "Master of Computer Applications", institution: "Techno Main Salt Lake", detail: "2021 — 2023 · CGPA 9.53" },
    { short: "BSc", degree: "Bachelor of Science", institution: "Serampore College", detail: "2017 — 2020" },
  ],
} as const;

// Whole years since a "YYYY-MM" start: Jan 2024 reads "2+ years" until January 2027.
export function yearsSince(start: string, now = new Date()): string {
  const [y, m] = start.split("-").map(Number);
  const years = Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
  return years < 1 ? "Under a year" : `${years}+ year${years > 1 ? "s" : ""}`;
}
