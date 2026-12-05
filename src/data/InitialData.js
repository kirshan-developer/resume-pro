export const initialData = {
  personal: {
    fullName: "Zainab Tariq",
    title: "Senior Frontend Engineer",
    email: "zainab.tariq@example.com",
    phone: "+92 300 9876543",
    location: "Karachi, Pakistan",
    website: "github.com/zainabtariq",
    summary:
      "Results-driven Frontend Engineer with 4+ years of experience building scalable, high-performance web applications using React, Next.js, and Tailwind CSS. Passionate about clean architecture, pixel-perfect UI, and seamless user experiences.",
  },
  skills: [
    "React.js",
    "Next.js",
    "JavaScript (ES6+)",
    "TypeScript",
    "Tailwind CSS",
    "Redux / Context API",
    "Git & GitHub",
    "REST APIs",
  ],
  experience: [
    {
      id: "exp-1",
      company: "TechFlow Systems",
      role: "Frontend Developer",
      duration: "Jan 2023 - Present",
      desc: "Architected modular React dashboards that improved page load speeds by 40%. Collaborated with UI/UX teams to build reusable component libraries.",
    },
    {
      id: "exp-2",
      company: "Digital Spark Agency",
      role: "Junior Web Developer",
      duration: "Jun 2021 - Dec 2022",
      desc: "Developed 15+ responsive client websites and e-commerce storefronts using modern JavaScript and CSS frameworks.",
    },
  ],
  education: [
    {
      id: "edu-1",
      institute: "NED University of Engineering & Technology",
      degree: "BS in Computer Science",
      year: "2017 - 2021",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Lightning Resume Builder",
      link: "resume-builder.vercel.app",
      desc: "A 100% free, privacy-first real-time CV generator with ATS and Creative templates.",
    },
  ],
};

// Naya item add karne ke liye clean blank objects
export const emptyExperience = {
  company: "",
  role: "",
  duration: "",
  desc: "",
};

export const emptyEducation = {
  institute: "",
  degree: "",
  year: "",
};

export const emptyProject = {
  name: "",
  link: "",
  desc: "",
};