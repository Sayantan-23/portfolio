// Public profile copy, from the Monograph v3 mockup. All of it is provisional until the content pass.
export const profile = {
  name: "Sayantan Ghosh",
  email: "hello@sayantanghosh.dev",
  // Set to a file under public/ (for example "/resume.pdf") to show a Résumé link in the header and phone menu.
  resume: null as string | null,
  github: "https://github.com/Sayantan-23",
  linkedin: "https://www.linkedin.com/in/sayantan-ghosh-103740250/",
  location: "Kolkata, India",
  roleLine: "Full-stack software engineer — web & mobile",
  lede: "I build web and mobile apps end to end, from the screens people use to the services behind them, and lead the team that ships them.",
  spec: [
    ["Based", "Kolkata, India"],
    ["Role", "Software Engineer, Weloin"],
  ],
  about: {
    howIWork:
      "I think through what people need at each step, then work the flow out in code until the next action is clear.",
    facts: [
      ["Focus", "Full-stack web & mobile apps"],
      ["Team", "Leading a small team at Weloin"],
      ["Based", "Kolkata, India"],
    ],
  },
  experience: {
    intro: "Day to day, the job is turning ideas into releases people can rely on.",
    role: "Software Engineer",
    summary:
      "I lead a small team at Weloin and own features end to end across web and mobile, from the interface and its APIs to testing and release.",
    start: "2024-01",
    startLabel: "Jan 2024",
    endLabel: "Present",
    employer: "Weloin Global Pvt. Ltd.",
    place: "Kolkata",
    duties: [
      [
        "Team leadership",
        "I lead a small team, assigning work and tracking it against deadlines. I review code, guide juniors on how to approach a problem and which call to make, and help shape our architecture and full-stack practices.",
      ],
      [
        "Frontend & UX",
        "I shape the experience in code. Starting from a first draft of a screen, I refine its layout, states, and details until the next step is clear, and build it from shared components.",
      ],
      [
        "Backend & APIs",
        "I build and maintain the REST APIs behind application features and design PostgreSQL schemas and transactions. I improve performance by tuning queries, caching, and data fetching, and load-test the changes before release.",
      ],
      ["Releases", "I release Android and iOS apps, run multi-environment builds through GitHub Actions, and deploy services with Docker and Kubernetes."],
    ],
  },
  toolkit: {
    intro: "The tools I reach for at each step a product takes.",
    areas: [
      { name: "Web", line: "Interfaces people use in the browser.", tools: ["TypeScript", "React", "Next.js", "Redux", "Vue", "Nuxt", "Tailwind CSS"] },
      { name: "Mobile", line: "The same product, in people’s pockets.", tools: ["Flutter", "Capacitor"] },
      { name: "Services & data", line: "The APIs and storage behind both.", tools: ["Node.js", "Express", "PostgreSQL", "Redis"] },
      { name: "Delivery", line: "Tests, builds and releases that ship it.", tools: ["Docker", "Kubernetes", "GitHub Actions", "Vitest", "React Testing Library"] },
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
