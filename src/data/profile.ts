export const profile = {
  name: "Mohammed Althaf V A",
  shortName: "Althaf",
  role: "Software Developer",
  location: "Kochi, Kerala",
  email: "althaf.ava@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-althaf-va",
  github: "https://github.com/Althaf-VA",
  resume: "/resume.pdf",
  summary:
    "Software developer with 2+ years of experience building modern, scalable web applications. I work on responsive, data-driven products with React, Next.js, TypeScript, and REST APIs, and I build UI with Material UI and SCSS. The part I enjoy most is the logic underneath: tracing a flow, untangling a condition, and making the behavior hold together. I am a Salesforce Certified Platform Developer I, and I use AI-assisted tools such as Cursor to speed up development, debugging, and code quality.",
  focus: [
    "Product and vendor platforms",
    "Accessible, responsive interfaces",
    "AI-assisted development",
  ],
};

export const education = {
  degree: "B.Tech in Computer Science Engineering",
  minor: "Minor in Electronics and Communication Engineering",
  school: "Muthoot Institute of Technology and Science",
  university: "APJ Abdul Kalam Technological University",
  dates: "2019 – 2023",
  cgpa: "7.54",
};

export type Role = {
  title: string;
  company: string;
  dates: string;
  tech?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "Software Developer",
    company: "G10X Technologies",
    dates: "Mar 2024 – Present",
    tech: "React.js, TypeScript, Next.js, SCSS, Material UI, JavaScript, Rivets.js, Jest",
    points: [
      "Building a role-based product and vendor platform that supports end-to-end product onboarding for retail.",
      "Shipped reusable UI for vendor onboarding, product management, and document handling, and a centralized product repository that cuts inconsistencies across store and vendor systems.",
      "Integrating REST APIs and an internal component library into responsive, accessible screens with Material UI and SCSS, including validation and conditional forms.",
      "Added in-app vendor communication and decision tracking so product decisions stay visible through the lifecycle.",
      "Migrating a purchase-order shipment tracker from Rivets.js and CSS to React and SCSS in small steps, without breaking the live flow.",
      "Mapped shipment API data into filterable views, covered core behavior with Jest, and kept the UI consistent across browsers.",
      "Maintained store-ticket screens in a warehouse portal, with sorting, filtering, and live Rivets.js data binding.",
    ],
  },
  {
    title: "IT Audit",
    company: "Ernst & Young GDS",
    dates: "Jul 2023 – Sep 2023",
    tech: "MS Excel, IT auditing",
    points: [
      "Audited financial applications for US-based organizations and reviewed technology risk in their systems.",
      "Documented findings, collected evidence in the required formats, and coordinated calls with the onshore team.",
      "Handled several accounts at once against tight schedules.",
    ],
  },
];

export type SkillGroup = {
  name: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React.js", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Next.js", level: 84 },
      { name: "SCSS & CSS", level: 86 },
      { name: "Material UI", level: 82 },
      { name: "Rivets.js", level: 70 },
      { name: "jQuery", level: 64 },
    ],
  },
  {
    name: "APIs, data & languages",
    skills: [
      { name: "REST APIs", level: 86 },
      { name: "Jest", level: 74 },
      { name: "MySQL", level: 68 },
      { name: "Java", level: 64 },
      { name: "OOP", level: 78 },
      { name: "C / C++", level: 80 },
    ],
  },
  {
    name: "Platforms & AI tooling",
    skills: [
      { name: "Cursor & prompt engineering", level: 84 },
      { name: "Visual Studio Code", level: 80 },
      { name: "Salesforce", level: 74 },
    ],
  },
];

export type Project = {
  title: string;
  context: string;
  tech: string[];
  summary: string;
};

export const projects: Project[] = [
  {
    title: "Product Portal — Retail",
    context: "G10X · Current",
    tech: ["React", "TypeScript", "Next.js", "SCSS", "Material UI"],
    summary:
      "Role-based product and vendor management for onboarding. Reusable modules cover vendors, products, and documents, with a shared product repository, REST integration, and in-app communication.",
  },
  {
    title: "Purchase Order Shipment Tracker",
    context: "G10X",
    tech: ["React", "JavaScript", "Rivets.js", "Jest", "SCSS"],
    summary:
      "Look up a purchase order and see shipment status in real time. Includes filtering, a staged move from Rivets.js to React, and Jest coverage around the core flow.",
  },
  {
    title: "Store Ticket Management",
    context: "G10X · Warehouse portal",
    tech: ["Rivets.js", "JavaScript", "HTML", "SCSS"],
    summary:
      "Ticket views inside a warehouse dashboard: live data binding, sorting, and filtering so teams can find and track tickets raised from other systems.",
  },
  {
    title: "Missing Person Identification System",
    context: "Academic",
    tech: [],
    summary:
      "An automated system aimed at identifying missing-person cases.",
  },
  {
    title: "Activity Point Management System",
    context: "Academic",
    tech: [],
    summary:
      "Calculated student activity points against KTU regulations for the college.",
  },
  {
    title: "Reading Spectacles",
    context: "Academic",
    tech: ["Accessibility"],
    summary:
      "Spectacles and an earset that help blind readers hear printed books when braille editions are not available.",
  },
];

export const certifications = [
  "Salesforce Certified Platform Developer I (Jan 2025)",
  "Salesforce Certified AI Associate (Feb 2025)",
  "Business English Certificate Preliminary — Cambridge English Assessment",
];

export const recognitions = [
  "Pat on the Back, G10X — Apr 2025 and Nov 2025, for frontend delivery",
  "GATE 2023 qualifier",
  "Student coordinator, CSE — 2020–2021",
  "National Engineering Olympiad 5.0",
];
