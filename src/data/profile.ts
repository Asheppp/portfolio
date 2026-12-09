/**
 * Personal profile & contact data.
 * Leave a URL as an empty string to hide it on the site.
 * The CV button, profile photo and campus logo switch on automatically
 * once /public/cv.pdf, /public/me.webp and /public/polines-logo.png exist.
 */
export const profile = {
  brandName: "Ihsan Dev",
  domain: "ihsan.dev",
  siteUrl: "https://ihsan.dev",
  fullName: "Aulia Fatihul Ihsan",
  initials: "AFI",
  role: "Informatics Student & Computer Vision Explorer",
  location: "Semarang, Indonesia",
  locationLong: "Semarang, Central Java, Indonesia",
  tagline: "I build software that can see, think, and stay secure.",
  heroSubtitle:
    "I build software that can see, think, and stay secure — from edge AI on autonomous vehicles to full-stack web apps.",
  availabilityBadge: "Available for internship",
  availabilityStatus: "Available for opportunities",

  about: {
    headline: "Turning classroom ideas into things people can use.",
    paragraphs: [
      "I'm a fifth-semester Informatics student at Politeknik Negeri Semarang with broad interests across software development, artificial intelligence and system infrastructure. I learn independently, adapt quickly to new technology, and enjoy solving problems with practical solutions. Right now my final-year research brings YOLO object detection onto an autonomous vehicle, running real-time on an NVIDIA Jetson AGX Orin and learning more efficiently through active learning.",
    ],
  },

  education: {
    institution: "Politeknik Negeri Semarang (Polines)",
    logoPath: "/polines-logo.png",
    program: "Diploma (D3) in Informatics Engineering · Department of Electrical Engineering",
    period: "2024 – present",
    semester: "Semester 5",
    gpa: "GPA 3.64 / 4.00",
    coursework: [
      "Image Processing",
      "AI Engineering",
      "Ethical Hacking",
      "Virtual Systems & Services",
      "IT Project Management",
    ],
    finalProject: {
      label: "Final-year project: Active Learning for YOLO on NVIDIA Jetson AGX Orin",
      href: "/projects/active-learning-yolo",
    },
    previous: "SMA Negeri 15 Semarang · Science (MIPA) · 2021 – 2024",
  },

  languages: "Indonesian (native) · English (intermediate, TOEIC 625)",

  contact: {
    headline: "Let's build something that sees further.",
    subline:
      "Open to internships, collaborations and conversations about computer vision and the web.",
  },

  email: "insanfatih93@gmail.com" as string,
  /** Set to false to hide the WhatsApp number everywhere. */
  showPhone: true as boolean,
  phone: "+62 896-4403-7832" as string,
  whatsappUrl: "https://wa.me/6289644037832",
  githubUrl: "https://github.com/Asheppp",
  githubHandle: "Asheppp",
  linkedinUrl: "https://www.linkedin.com/in/aulia-fatihul-ihsan/" as string,
  instagramUrl: "" as string,
  youtubeUrl: "" as string,

  cvPath: "/cv.pdf",

  services: ["AI & Computer Vision", "Web Development", "Game Design & Prototyping"],
  copyrightYear: 2026,
} as const;

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Instagram" | "YouTube" | "Email";
  href: string;
};

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [
    { label: "GitHub", href: profile.githubUrl },
    { label: "LinkedIn", href: profile.linkedinUrl },
    { label: "Instagram", href: profile.instagramUrl },
    { label: "YouTube", href: profile.youtubeUrl },
    { label: "Email", href: profile.email ? `mailto:${profile.email}` : "" },
  ];
  return links.filter((l) => l.href.trim() !== "");
}
