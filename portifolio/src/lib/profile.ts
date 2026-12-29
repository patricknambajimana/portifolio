// Everything on the public page that is not stored in the database.
export const profile = {
  name: "Patrick Nambajimana",
  role: "Computer Science and IT professional in Kigali, Rwanda",
  intro:
    "I study in the Computer Science department at the University of Rwanda. My work covers software engineering, mobile development, databases, DevOps, networking, data analysis, machine learning and IoT.",
  availability: "Open to roles in software engineering, mobile development, database administration, DevOps and other areas of IT.",
  languages: "Kinyarwanda (native), English (professional working proficiency)",
  email: "patricknambajimana6@gmail.com",
  phone: "+250 781 138 331",
  whatsapp: "https://wa.me/250781138331",
  github: "https://github.com/patricknambajimana",
  linkedin: "https://www.linkedin.com/in/patricknambajimana",
  cv: "/cv",
};

export const internship = {
  title: "Industrial Attachment, IT Office",
  place: "Rwanda Inspectorate, Competition and Consumer Protection Authority (RICA)",
  dates: "September to November 2026",
  work: [
    {
      name: "Fingerprint attendance tracking",
      text: "Built a system that tracks staff attendance from fingerprint records, with React, Flask and MongoDB.",
      url: "https://rica-attendance-fe.vercel.app/",
    },
    {
      name: "Smart Meeting Attendance",
      text: "Built and deployed a system where people check in to meetings with a QR code.",
      url: "https://rica-meeting-e188.vercel.app/",
    },
    { name: "Data collection forms", text: "Created digital data collection forms in KoboToolbox.", url: null },
  ],
};

export const education = {
  title: "Bachelor of Science in Computer Science",
  place: "University of Rwanda, College of Science and Technology",
  dates: "2023 to 2027 (expected)",
  coursework:
    "Software engineering, computer networks, operating systems, databases, data structures and algorithms, artificial intelligence, embedded systems, mobile applications, data mining and information security.",
};

export const skills = [
  { area: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  { area: "Web", items: ["React", "Next.js", "Redux", "HTML5", "CSS3", "Flask", "Django", "Node.js", "Express", "REST APIs"] },
  { area: "Mobile", items: ["React Native", "Flutter", "Kotlin"] },
  { area: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"] },
  { area: "Data and ML", items: ["Pandas", "NumPy", "Scikit-learn", "Jupyter", "ETL", "Power BI"] },
  { area: "IoT", items: ["Arduino", "Raspberry Pi", "Sensor integration"] },
  { area: "Security", items: ["Information security", "Access control", "Network fundamentals"] },
  { area: "Tools", items: ["Git", "GitHub", "Linux/Ubuntu", "Postman", "OpenAPI", "KoboToolbox"] },
];

/** Put the file in public/certificates and set `file` to show a "View certificate" link. */
export const certificates: { title: string; issuer: string; date: string; file?: string }[] = [
  { title: "HCIA-Datacom V1.0 Course", issuer: "Huawei ICT Academy", date: "November 2026" },
  { title: "Data Science Lab", issuer: "WorldQuant University", date: "October 2026" },
  {
    title: "AI and Machine Learning, Beginner and Intermediate",
    issuer: "Digital Talent Program, Ministry of ICT and Innovation and IHS",
    date: "July 2026",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "December 2025",
    file: "/certificates/networking-basics.pdf",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "November 2025",
    file: "/certificates/introduction-to-cybersecurity.pdf",
  },
  {
    title: "Code2Connect Fellowship in React.js (3 months)",
    issuer: "Solvit Africa",
    date: "2025",
    file: "/certificates/code2connect-react.jpeg",
  },
];
