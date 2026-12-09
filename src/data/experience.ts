/**
 * Experience timeline (education lives in profile.education and is shown in About).
 */
export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description?: string;
  current?: boolean;
}

export interface ExperienceGroup {
  title: string;
  items: ExperienceItem[];
}

export const experienceGroups: ExperienceGroup[] = [
  {
    title: "Projects & Roles",
    items: [
      {
        title: "Final-Year Researcher",
        organization: "Active Learning Object Detection (YOLO) on Edge & Cloud for Autonomous Vehicles",
        period: "Sep 2026 – present",
        description:
          "Designing active learning for YOLO, optimizing real-time inference on NVIDIA Jetson AGX Orin, and integrating the edge device with the cloud for data selection, retraining and model updates.",
        current: true,
      },
      {
        title: "Backend Developer",
        organization: "Dewan Dakwah Semarang Website",
        period: "Apr – Jun 2026",
        description:
          "Built the Next.js backend and admin panel for news, banners and page content, plus search, authentication and trilingual support.",
      },
      {
        title: "Project Coordinator",
        organization: "Root-Fall (Unity game)",
        period: "Apr – Jun 2026",
        description:
          "Led game concept, mechanics, storyline, storyboard and level layout, and managed the development timeline.",
      },
    ],
  },
  {
    title: "Organizations",
    items: [
      {
        title: "Transportation Committee",
        organization: "National Assembly (Munas) of BEM SI",
        period: "Jul 2026",
        description: "Coordinated mobility and pick-up schedules for delegations from universities across Indonesia.",
      },
      {
        title: "Staff, Community Service Division",
        organization: "Electrical Engineering Student Association (HMJ Teknik Elektro)",
        period: "May 2025 – May 2026",
        description:
          "Ran community programs such as E-Blessing and the Electro social service, handled student advocacy, and managed the association's communication channels.",
      },
      {
        title: "Master of Ceremony",
        organization: "Student Organization Management Training (LMOM)",
        period: "Dec 2025",
        description: "Hosted the event from opening to closing and kept every session on time.",
      },
      {
        title: "Event Chair",
        organization: "Electro Familiarization Forum & Social Service",
        period: "Oct 2025",
        description:
          "Led the committee, set the event concept, timeline and division tasks, and liaised with the department and partners.",
      },
    ],
  },
];
