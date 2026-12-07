import socialMediaGraphics from "../assets/graphics/social-media-posters.jpg";
import tshirtGraphics from "../assets/graphics/tshirt-designs.jpg";
import facebookCoverGraphics from "../assets/graphics/faceboook-cover.jpg";
import logoGraphics from "../assets/graphics/logo-spark.jpg";
import bannerGraphics from "../assets/graphics/banner-design.jpg";
import boxPackagingGraphics from "../assets/graphics/box-packaging.jpg";
import mockupGraphics from "../assets/graphics/mockup-design.jpg";
import upworkThumbnailGraphics from "../assets/graphics/upwork-thumbnail.jpg";
import logoDesignGraphics from "../assets/graphics/logo-nextdev.jpg";

import certWeb1 from "../assets/certificates/website-completion-1.jpg";
import certVolunteer from "../assets/certificates/voluntary-actions.jpg";
import certJeenie from "../assets/certificates/jeenie-course.jpg";
import certCetw from "../assets/certificates/cetw-training.jpg";

//Nav Component Data
// export const links = [
//   { href: "#summary", label: "Summary", sheet: "02" },
//   { href: "#capabilities", label: "Capabilities", sheet: "03" },
//   { href: "#experience", label: "Experience", sheet: "04" },
//   { href: "#projects", label: "Projects", sheet: "05" },
//   { href: "#certificates", label: "Certificates", sheet: "06" },
//   { href: "#contact", label: "Contact", sheet: "07" },
// ];

//Nav Component Data
export const links = [
  {
    href: "#summary",
    label: "Summary",
    sheet: "02",
    icon: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  },
  {
    href: "#capabilities",
    label: "Capabilities",
    sheet: "03",
    icon: `<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>`,
  },
  {
    href: "#experience",
    label: "Experience",
    sheet: "04",
    icon: `<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
  },
  {
    href: "#projects",
    label: "Projects",
    sheet: "05",
    icon: `<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>`,
  },
  {
    href: "#certificates",
    label: "Certificates",
    sheet: "06",
    icon: `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>`,
  },
  {
    href: "#contact",
    label: "Contact",
    sheet: "07",
    icon: `<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>`,
  },
];

//Summary Component Data
export const tags = [
  "Frontend",
  "Mobile",
  "AI & Data",
  "Design",
  "Marketing",
  "Support",
];

export const overallSummary = [
  "5+ Years Experience",
  "100% Clients Happy",
  "10+ Projects",
  "5 Industries Served",
];

//Capabilities Component Data
export const groups = [
  {
    label: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "Astro",
      "React.js",
      "Three.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "SASS/SCSS",
    ],
  },
  {
    label: "Mobile",
    items: ["React Native", "Kotlin", "Java"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express.js", "Firebase", "MongoDB"],
  },
  {
    label: "AI & Data",
    items: [
      "Prompt Engineering",
      "AI Data Annotation",
      "AI Model Evaluation",
      "AI Training Support",
      "Data Labeling",
      "LLM Testing",
      "Generative AI Tools",
    ],
  },
  {
    label: "Design & Tools",
    items: [
      "Figma",
      "VS Code",
      "Git",
      "GitHub / GitLab",
      "Canva",
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Premiere Pro",
      "Adobe XD",
    ],
  },
  {
    label: "Digital Marketing",
    items: ["Social Media Marketing", "Content Creation", "SEO Fundamentals"],
  },
  {
    label: "Customer Support",
    items: [
      "Email Support",
      "Live Chat Support",
      "CRM",
      "Technical Troubleshooting",
    ],
  },
  {
    label: "Office Suite",
    items: ["Word", "PowerPoint", "Excel"],
  },
];

//Experience Component Data
export const roles = [
  {
    range: "Jul 2021 — Present",
    title: "CEO & Founder",
    org: "NextDev",
    desc: "Lead a team of 4 designers and developers, delivering 10+ web and mobile projects. Build and deploy React and Next.js applications for clients across multiple industries.",
    type: "Hybrid",
    current: true,
  },
  {
    range: "Jul 2026 — Present",
    title: "AI Data Reviewer",
    org: "Jeenie (Data Services Quality)",
    desc: "Review and evaluate Amharic audio transcripts for accuracy, quality, and adherence to project-specific guidelines as part of AI data and language-model training workflows.",
    type: "Remote",
    current: true,
  },
  {
    range: "Dec 2021 — May 2025",
    title: "UI/UX Designer + Graphics Designer",
    org: "Spark Printing",
    desc: "Designed interfaces and experiences focused on clarity and usability, prioritizing user satisfaction and engagement across projects.",
    type: "Onsite",
    current: false,
  },
  {
    range: "Mar 2021 — Dec 2021",
    title: "Graphics Designer + Digital Marketing",
    org: "Image Printing Press",
    desc: "Created graphic designs for digital and print media channels, and supported marketing efforts across platforms.",
    type: "Onsite",
    current: false,
  },
];

//Projects Component Data
export const projects = [
  {
    index: "01",
    title: "NextDev Website",
    tech: ["Next.js", "React"],
    desc: "The official agency website and portfolio platform for NextDev — designed, built, and deployed end to end.",
    href: "https://nextdev.digital/",
    cta: "Visit site",
  },
  {
    index: "02",
    title: "Luna — Events Platform",
    tech: ["React Native", "Next.js"],
    desc: "A full-featured event discovery and management platform built for cross-platform web and mobile experiences.",
    href: null,
    cta: null,
  },
  {
    index: "03",
    title: "Laba Farm-to-Hotel Platform",
    tech: ["React", "Firebase", "Typescript"],
    desc: "A direct supply-chain platform connecting local farms directly to hotels for real-time ordering and delivery tracking.",
    href: "https://agrolink-61385.web.app/",
    cta: "View site",
  },
  {
    index: "04",
    title: "Ada's Recycler Website",
    tech: ["Astro", "Typescript", "Tailwindcss"],
    desc: "A fast, modern web platform showcasing eco-friendly recycling services and sustainable waste management solutions.",
    href: "https://ada-s-recycler.web.app/",
    cta: "View site",
  },
  {
    index: "05",
    title: "AJ Decor and Events Organizer",
    tech: ["Astro", "Typescript", "Sass"],
    desc: "An elegant showcase landing page for an event design agency, highlighting portfolio galleries and client services.",
    href: "https://ajdecorandevents.com/",
    cta: "View site",
  },
  {
    index: "06",
    title: "SDIO Website",
    tech: ["Astro", "React", "Tailwindcss"],
    desc: "An accessible, high-performance website built for SDIO to highlight community initiatives, news, and organizational impact.",
    href: "https://sdio.org.et/",
    cta: "View site",
  },
];

export const graphics = [
  {
    index: "G01",
    title: "Social Media Poster Series",
    tech: ["Social Media", "Poster Design"],
    desc: "Cross-platform poster designs formatted for Instagram, Facebook, Telegram, and Pinterest.",
    image: socialMediaGraphics,
  },
  {
    index: "G02",
    title: "Custom T-Shirt Designs",
    tech: ["Apparel", "Print"],
    desc: "Branded apparel graphic layouts and t-shirt merchandise designs.",
    image: tshirtGraphics,
  },
  {
    index: "G03",
    title: "Facebook Profile Background & Banner",
    tech: ["Social Media", "Digital"],
    desc: "Custom Facebook profile backgrounds, cover photos, and banner graphics tailored for personal and business brands.",
    image: facebookCoverGraphics,
  },
  {
    index: "G04",
    title: "Logo Design (Spark Print)",
    tech: ["Branding", "Logo Design"],
    desc: "Brand identity and logo creation for Spark Print.",
    image: logoGraphics,
  },
  {
    index: "G05",
    title: "Promotional Banner Design",
    tech: ["Print", "Advertising"],
    desc: "High-impact promotional and event display banner graphics.",
    image: bannerGraphics,
  },
  {
    index: "G06",
    title: "Box Packaging Design",
    tech: ["Packaging", "Print"],
    desc: "Custom product box packaging, structural dielines, and retail print branding layouts.",
    image: boxPackagingGraphics,
  },
  {
    index: "G07",
    title: "Mockup Design",
    tech: ["Presentation", "Digital"],
    desc: "High-quality digital mockups for branding, product packaging, and presentation layouts.",
    image: mockupGraphics,
  },
  {
    index: "G08",
    title: "Upwork Thumbnail Design",
    tech: ["Upwork", "Digital"],
    desc: "Eye-catching portfolio cover thumbnails and project previews engineered to boost profile views and proposal conversion on Upwork.",
    image: upworkThumbnailGraphics,
  },
  {
    index: "G09",
    title: "Logo & Brand Identity Design",
    tech: ["Branding", "Vector"],
    desc: "Custom logo marks, brand identity guidelines, and scalable vector typography.",
    image: logoDesignGraphics,
  },
];

// Certificates
export const certificates = [
  {
    title: "Website Completion Certificate",
    issuer: "Client / Organisation name",
    category: "website",
    date: "2023",
    desc: "Delivered a complete website from design through launch.",
    image: certWeb1,
    href: "", // optional verification link
  },
  {
    title: "Voluntary Actions Certificate",
    issuer: "Organisation name",
    category: "volunteer",
    date: "2022",
    desc: "Recognition for volunteer contribution.",
    image: certVolunteer,
    href: "",
  },
  {
    title: "Jeenie Course Certificate",
    issuer: "Jeenie",
    category: "course",
    date: "2026",
    desc: "Completed Jeenie's training course.",
    image: certJeenie,
    href: "",
  },

  {
    title: "CETW Training Certificate",
    issuer: "EDI-Ethiopia",
    category: "course",
    date: "2025",
    desc: "Course completion certificate.",
    image: certCetw,
    href: "",
  },
];

//Contact Footer Component Data
export const contactRows = [
  { label: "Email", value: "samimeskele@gmail.com", copy: true },
  { label: "Studio Email", value: "ceo@nextdev.digital", copy: true },
  {
    label: "Phone",
    value: "+251 900 963 482",
    copy: true,
    raw: "+251 900963482",
  },
  {
    label: "Phone (Alt)",
    value: "+251 713 084 550",
    copy: true,
    raw: "+251 713084550",
  },
];

export const downloads = [
  {
    label: "Development Portfolio",
    href: "/pdfs/Samson-Meskele-Dev-Portfolio.pdf",
  },
  {
    label: "Graphics Portfolio",
    href: "/pdfs/Samson-Meskele-Graphics-Portfolio.pdf",
  },
];

export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/samson-meskele",
    icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    label: "GitHub",
    href: "https://github.com/samsonmeskele",
    icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/samimeskele",
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "Facebook",
    href: "https://web.facebook.com/profile.php?id=100008784403449",
    icon: "M22.676 0h-21.352c-.732 0-1.324.592-1.324 1.324v21.352c0 .732.592 1.324 1.324 1.324h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.732 0 1.324-.592 1.324-1.324v-21.352c0-.732-.592-1.324-1.324-1.324z",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/SamiMeskele",
    icon: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/samsonm10",
    icon: "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z",
  },
  {
    label: "Contra",
    href: "https://contra.com/sami_meskele_zr8h2szm?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=sami_meskele_zr8h2szm",
    icon: "M8.53257 4.1249C7.3761 5.8885 5.86224 7.39707 4.09025 8.54825C2.83892 9.4038 1.46713 10.0996 0.00488281 10.6031V11.0068H11.0004V0.0055542H10.6134C10.1069 1.47971 9.40224 2.86386 8.53213 4.1249H8.53257ZM12.9974 0.0055542V11.054H23.9942V10.6503C22.5324 10.1468 21.1615 9.45101 19.9089 8.59546C18.1386 7.44428 16.6234 5.93571 15.467 4.17211C14.5876 2.89783 13.8772 1.4978 13.3694 0.0055542H12.9974ZM23.9942 12.946H12.9974V23.9945H13.3694C13.8772 22.5022 14.5872 21.1022 15.467 19.8279C16.6234 18.0643 18.1391 16.5557 19.9089 15.4046C21.1615 14.5486 22.5324 13.8532 23.9942 13.3497V12.946ZM11.0008 23.9945V12.9932H0.00532404V13.3969C1.46713 13.9004 2.83936 14.5962 4.09069 15.4518C5.86224 16.6029 7.3761 18.112 8.53301 19.8751C9.40312 21.1362 10.1073 22.5199 10.6143 23.994H11.0013L11.0008 23.9945Z",
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/",
    icon: "M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.288zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z",
  },
];
