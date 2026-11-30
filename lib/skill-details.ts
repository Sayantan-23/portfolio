export const skillDetails: Record<
  string,
  { icon: string; level: "Expert" | "Advanced" | "Intermediate" | "Beginner"; context: string; detail: string }
> = {
  JavaScript: {
    icon: "javascript",
    level: "Expert",
    context: "Professional practice",
    detail:
      "Application behaviour, asynchronous data flows, and the interactions behind an interface.",
  },
  TypeScript: {
    icon: "typescript",
    level: "Expert",
    context: "Professional practice",
    detail:
      "Typed components, API contracts, and application code that stays easier to change and review.",
  },
  React: {
    icon: "react",
    level: "Expert",
    context: "Professional practice",
    detail:
      "Reusable components, application state, data fetching, and production interface delivery.",
  },
  "Next.js": {
    icon: "nextdotjs",
    level: "Expert",
    context: "Professional practice",
    detail:
      "Application routing, server-side rendering, SEO, and integrating interfaces with backend services.",
  },
  "Vue.js": {
    icon: "vuedotjs",
    level: "Expert",
    context: "Frontend toolkit",
    detail:
      "Component-based interfaces and reactive application behaviour in the Vue ecosystem.",
  },
  Nuxt: {
    icon: "nuxt",
    level: "Expert",
    context: "Frontend toolkit",
    detail:
      "Vue application structure, routing, and rendering across the frontend stack.",
  },
  HTML: {
    icon: "html5",
    level: "Expert",
    context: "Interface foundations",
    detail:
      "Document structure, meaningful elements, forms, and the foundation of browser interfaces.",
  },
  CSS: {
    icon: "css",
    level: "Expert",
    context: "Interface foundations",
    detail:
      "Responsive layouts, visual detail, states, and the interaction layer of an interface.",
  },
  "Tailwind CSS": {
    icon: "tailwindcss",
    level: "Expert",
    context: "Frontend toolkit",
    detail:
      "Utility-based styling for layouts, reusable components, and responsive interfaces.",
  },
  "Node.js": {
    icon: "nodedotjs",
    level: "Advanced",
    context: "Professional practice",
    detail:
      "Backend application logic, API integration, and the data flows behind production features.",
  },
  "Express.js": {
    icon: "express",
    level: "Advanced",
    context: "Backend toolkit",
    detail:
      "HTTP endpoints, middleware, and application services; also used in my personal job-search tracker.",
  },
  "REST APIs": {
    icon: "api",
    level: "Advanced",
    context: "Professional practice",
    detail:
      "Connecting interfaces and services through request/response workflows and validated application data.",
  },
  WebSockets: {
    icon: "network",
    level: "Advanced",
    context: "Backend toolkit",
    detail:
      "Real-time communication and keeping shared application views up to date.",
  },
  "JWT authentication": {
    icon: "jsonwebtokens",
    level: "Advanced",
    context: "Backend toolkit",
    detail:
      "Token-based authentication and maintaining authenticated application sessions.",
  },
  PostgreSQL: {
    icon: "postgresql",
    level: "Advanced",
    context: "Professional practice",
    detail:
      "Relational application data, query optimisation, and persistent backend workflows.",
  },
  Redis: {
    icon: "redis",
    level: "Advanced",
    context: "Data toolkit",
    detail:
      "Caching and application data access alongside relational persistence.",
  },
  AWS: {
    icon: "cloud",
    level: "Beginner",
    context: "Cloud toolkit",
    detail:
      "Cloud infrastructure and deployment tooling within my broader engineering toolkit.",
  },
  Docker: {
    icon: "docker",
    level: "Advanced",
    context: "Professional practice",
    detail:
      "Containerised development environments and supporting web production deployments.",
  },
  Kubernetes: {
    icon: "kubernetes",
    level: "Intermediate",
    context: "Deployment practice",
    detail:
      "Supporting container-based web production deployments and their application environments.",
  },
  "GitHub Actions": {
    icon: "githubactions",
    level: "Intermediate",
    context: "Professional practice",
    detail:
      "Automating builds and release workflows across application environments.",
  },
  "CI/CD": {
    icon: "pipeline",
    level: "Intermediate",
    context: "Professional practice",
    detail:
      "Connecting code changes to repeatable builds, checks, and release workflows.",
  },
  Git: {
    icon: "git",
    level: "Expert",
    context: "Daily development",
    detail:
      "Source control, reviewing changes, and keeping implementation work organised.",
  },
  Vitest: {
    icon: "vitest",
    level: "Intermediate",
    context: "Testing toolkit",
    detail:
      "Testing application behaviour and implementation logic in JavaScript and TypeScript projects.",
  },
  "React Testing Library": {
    icon: "testinglibrary",
    level: "Intermediate",
    context: "Testing toolkit",
    detail:
      "Checking component behaviour through the interactions a user performs.",
  },
  "React Native": {
    icon: "react",
    level: "Intermediate",
    context: "Personal project",
    detail:
      "Mobile screens and application flows in a React Native / Expo client connected to a shared backend.",
  },
  Flutter: {
    icon: "flutter",
    level: "Intermediate",
    context: "Mobile toolkit",
    detail:
      "Cross-platform mobile application development alongside my web engineering work.",
  },
  Capacitor: {
    icon: "capacitor",
    level: "Intermediate",
    context: "Mobile toolkit",
    detail:
      "Bringing web-based application experiences into mobile application environments.",
  },
  "Claude Code": {
    icon: "claude",
    level: "Expert",
    context: "Development workflow",
    detail:
      "Agentic assistance for implementation and debugging, with code review and verification.",
  },
  Codex: {
    icon: "terminal",
    level: "Expert",
    context: "Development workflow",
    detail:
      "Agentic coding support for implementation, debugging, and checking changes.",
  },
};
