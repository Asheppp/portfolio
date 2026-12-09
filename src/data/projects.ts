/**
 * Project data. Metrics must be real numbers or facts only.
 * Leave a field empty ("" or []) while it is unknown; the site then
 * shows a quiet "coming soon / to be added" note instead of a guess.
 *
 * Preview images are picked up automatically from /public/projects/<slug>.webp
 * (16:10, at least 1280×800). Until a file exists, a placeholder is shown.
 */

export const PROJECT_FILTERS = ["All", "AI & Vision", "Web", "Security", "Game"] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;

export interface Project {
  slug: string;
  title: string;
  filter: ProjectCategory;
  /** Label shown on the card and case study page. */
  categoryLabel: string;
  /** One sentence. */
  description: string;
  /** Metric line facts. Empty array = "Details coming soon". */
  metrics: string[];
  /** "My role". Empty = "Role to be added". */
  role: string;
  stack: string[];
  /** Period or status, shown in the case study metadata row. */
  status: string;
  demoUrl?: string;
  /** Shown in place of a demo link while there is none. */
  demoNote: string;
  repoUrl?: string;
  repoNote?: string;
  caseStudy: {
    problem: string[];
    approach: string[];
    result: string[];
    /** What is still missing from this case study. */
    pending?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "active-learning-yolo",
    title: "Edge-Cloud Active Learning YOLO",
    filter: "AI & Vision",
    categoryLabel: "AI & Computer Vision",
    description:
      "Active-learning object detection for an autonomous vehicle, running real-time on the edge and retraining in the cloud.",
    metrics: ["Final-year project", "Sep 2026 – present"],
    role: "Researcher & developer",
    stack: [
      "YOLOv11 / YOLOv26",
      "TensorRT FP16",
      "NVIDIA Jetson AGX Orin",
      "Shannon Entropy sampling",
      "PEFT / LoRA",
      "Cloud computing",
    ],
    status: "In progress · Sep 2026 – present",
    demoNote: "Demo video planned",
    repoNote: "Repository coming soon", // TODO: [TA_REPO_URL]
    caseStudy: {
      problem: [
        "Labeling road data is slow and expensive, yet not every frame matters equally. Most frames from a vehicle camera repeat what the model already knows; the valuable ones are the frames it is unsure about.",
      ],
      approach: [
        "I designed an active-learning system around YOLO object detection.",
        "Inference is optimized on the NVIDIA Jetson AGX Orin with TensorRT FP16 so detection runs in real time on the vehicle.",
        "Each frame gets a Shannon Entropy score, and the most uncertain frames are selected for labeling.",
        "The edge device is integrated with cloud services for data selection, retraining and periodic model updates using PEFT / LoRA.",
      ],
      result: ["In progress."],
      pending: "mAP, FPS and labeling-efficiency results will be added when testing is complete.",
    },
  },
  {
    slug: "lp-tennis",
    title: "LP Tennis",
    filter: "Web",
    categoryLabel: "Web",
    description:
      "A booking platform prototype for tennis courts in Semarang, with player, partner and admin dashboards.",
    metrics: ["19 venues", "3 user roles"],
    role: "", // TODO: [LPTENNIS_ROLE], e.g. "Solo developer"
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Vitest", "Playwright", "axe-core"],
    status: "Live prototype",
    demoUrl: "https://lp-tennis-xi.vercel.app",
    demoNote: "",
    repoUrl: "https://github.com/Asheppp/LPTennis",
    caseStudy: {
      problem: ["Players can't check open court slots without contacting each venue."],
      approach: [
        "A Next.js static export with no backend: venue data is static, and user changes live in localStorage.",
        "Players filter courts by district, surface, facilities and hours. A chosen slot is held for 15 minutes, payment is simulated and confirmed with a QR e-ticket, and bookings can be rescheduled or fully refunded up to 24 hours before play.",
        "Partner and admin dashboards cover the other two roles. The app is tested with Vitest, Playwright and axe-core.",
      ],
      result: ["The full three-role flow is usable in the live demo."],
    },
  },
  {
    slug: "phisguardid",
    title: "PhisguardID",
    filter: "Security",
    categoryLabel: "Security",
    description: "A cybersecurity project on detecting and preventing phishing for Indonesian users.",
    metrics: [], // TODO: [PHISGUARD_METRIC]
    role: "", // TODO: [PHISGUARD_ROLE]
    stack: [], // TODO: [PHISGUARD_STACK]
    status: "Repository public",
    demoNote: "Demo coming soon",
    repoUrl: "https://github.com/Asheppp/PhisguardID",
    caseStudy: {
      problem: [], // TODO: [PHISGUARD_PROBLEM]
      approach: [], // TODO: [PHISGUARD_APPROACH]
      result: [], // TODO: [PHISGUARD_RESULTS]
      pending: "The problem, approach, stack, results and my role will be added soon.",
    },
  },
  {
    slug: "dewan-dakwah-semarang",
    title: "Dewan Dakwah Semarang Website",
    filter: "Web",
    categoryLabel: "Web",
    description:
      "Backend and admin panel for the Dewan Dakwah Semarang website, with trilingual content in Indonesian, English and Arabic.",
    metrics: ["Apr – Jun 2026", "3 languages"],
    role: "Backend developer (team project-based learning)",
    stack: ["Next.js", "TypeScript", "Prisma", "ESLint"],
    status: "Apr – Jun 2026",
    demoNote: "Demo coming soon",
    repoUrl: "https://github.com/Asheppp/PBLDEWANDAKWAH",
    repoNote: "Fork of the team repository",
    caseStudy: {
      problem: ["The organization's staff needed to update news and pages without touching code."],
      approach: [
        "I built the backend in Next.js with Prisma to manage News & Events, Islamic studies (Kajian), Consultation, Education and the organization profile.",
        "An admin panel controls the main site, including news, homepage banners and page content.",
        "Supporting features include news search, user authentication and multilingual support in Indonesian, English and Arabic.",
      ],
      result: ["Staff can update the website independently without changing code."],
    },
  },
  {
    slug: "root-fall",
    title: "Root-Fall",
    filter: "Game",
    categoryLabel: "Game",
    description: "A 2D action platformer built in Unity with evolution skills, puzzles and a boss fight.",
    metrics: ["Unity 2D", "Windows build", "Apr – Jun 2026"],
    role: "Project coordinator & game designer",
    stack: ["Unity", "C#"],
    status: "Windows build · Apr – Jun 2026",
    demoNote: "itch.io release planned", // TODO: [ITCH_IO_URL]
    repoUrl: "https://github.com/AndhikaMau/Root-Fall",
    repoNote: "Team repository",
    caseStudy: {
      problem: [
        "Build a platformer that blends action, exploration and puzzles in one mission flow, on a team schedule.",
      ],
      approach: [
        "I developed the game concept, core gameplay mechanics and main theme.",
        "I designed the storyline, storyboard sketches and level layouts as a guide for the developers, and planned the project timeline so every stage finished on time.",
        "The game features jump and dash movement, melee combat, EXP pickups that unlock evolution at altars (light and radar skills), pressure-plate and power-supply puzzles, an elder NPC with dialogue, checkpoints, hazards and a boss with turret projectiles.",
      ],
      result: ["A playable Windows build. A WebGL version is planned."],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    prev: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}
