import {
  BriefcaseBusiness,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Home,
  Mail,
  ScrollText,
  UserRound,
  Wrench,
} from "lucide-react";

export const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "training", label: "Training", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "certificates", label: "Certificates", icon: ScrollText },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];

export const portfolio = {
  hero: {
    name: "Pawan Kumar",
    title: "Full Stack Developer (MERN)",
    tagline: "Building scalable web experiences.",
    subtext:
      "Focused on scalable MERN applications, strong problem solving, and product experiences that stay fast, secure, and reliable across devices.",
    resumeHref: "/Pawan.pdf",
  },
  about: {
    intro:
      "I enjoy building full-stack products that combine secure backend logic, practical frontend architecture, and a smooth user experience, while continuously improving how I design, build, and scale real-world applications.",
    details: [
      "Problem solving is a major part of my learning process, reflected in my 1786+ LeetCode contest rating and 600+ solved questions across coding platforms, helping me strengthen implementation speed, logic, and solution quality.",
    ],
    profiles: [
      {
        title: "GitHub",
        handle: "@pawan904",
        href: "https://github.com/pawan904",
        note: "Projects and code",
      },
      {
        title: "LeetCode",
        handle: "1430+ rating",
        href: "https://leetcode.com/u/pa-one45/",
        note: "Contest profile",
      },
      {
        title: "Problem Solved",
        handle: "270+ solved",
        href: "https://leetcode.com/u/pa-one45/",
        note: "Across platforms",
      },
    ],
  },
  education: [
    {
      title: "Bachelor of Technology in Computer Science and Engineering",
      meta: "Lovely Professional University, Phagwara, Punjab",
      detail: "CGPA 7.55 | Aug 2023 - Present",
    },
    {
      title: "Intermediate",
      meta: "Gorakhpur Public School, Gorakhpur, Uttar Pradesh",
      detail: "Percentage 74.2% | Apr 2021 - Jun 2022",
    },
    {
      title: "Matriculation",
      meta: "Gorakhpur Public School, Gorakhpur, Uttar Pradesh",
      detail: "Percentage 83.4% | Apr 2019 - Mar 2020",
    },
  ],
  projects: [
    {
      name: "Cohort – Virtual Study Room Platform",
      stack: ["MERN stack", "Tailwind CSS", "WebRTC", "Socket.io", "JWT", "Google OAuth"],
      description:
        "A full-stack e-learning platform with virtual study rooms supporting real-time collaboration using WebRTC and Socket.io.",
      github: "https://github.com/pawan904/Cohort",
    },
    {
      name: "Plagiarism Detection System",
      stack: ["React 19", "Vite", "JavaScript", "Web Workers", "Tailwind CSS"],
      description:
        "Browser-based plagiarism checker using Rabin-Karp, Winnowing, Web Workers, and Chart.js for responsive large-document analysis.",
      github: "https://github.com/pawan904/Plagiarism-Detection-System",
    },
    {
      name: "Hotel Management System",
      stack: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
      description:
        "A hotel booking and management platform built for reservations, room availability, customer records, and billing through an admin dashboard.",
      github: "https://github.com/pawan904/Hotal_Management_System",
    },
  ],
  skills: [
    {
      title: "Languages",
      items: ["C++", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "Frameworks",
      items: ["React.js", "Express.js", "Tailwind CSS"],
    },
    {
      title: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      title: "Tools & Platforms",
      items: ["Git", "GitHub", "Postman", "Jira"],
    },
    {
      title: "Core Concepts",
      items: ["Data Structures & Algorithms", "OOPs", "Computer Networks", "DBMS"],
    },
    {
      title: "Soft Skills",
      items: ["Quick Learner", "Problem-Solving", "Teamwork"],
    },
  ],
  highlights: [
    {
      title: "IBM: Developing Back-End Applications with Node.js and Express",
      link: "https://www.coursera.org/account/accomplishments/verify/KBVI7G8CASQE"
    },
    {
      title: "Meta: React (Advanced)",
      link: "https://www.coursera.org/account/accomplishments/verify/DFPFEXH85YQ9"
    },
    {
      title: "Meta: Programming with JavaScript",
      link: "https://www.coursera.org/account/accomplishments/verify/KBVI7G8CASQE"
    },
    {
      title: "Codio: C++: Data Structures and Algorithms",
      link: "https://www.coursera.org/account/accomplishments/verify/XTO6TKK4OOOC"
    }
  ],
  Training: [
    {
      title: "Mastering C++: From OOP to Dynamic Programming ",
      meta: "10 June 2025 - 16 July 2025",
      detail:
        "Completed C++ training covering OOP, data structures, and dynamic programming, with hands-on projects and optimization techniques. Strengthened skills in problem-solving, debugging, and advanced concepts like STL, templates, and file handling.",
    },
  ],
  contact: {
    email: "pk8484584@gmail.com",
    linkedin: "https://www.linkedin.com/in/pawan904",
    github: "https://github.com/pawan904",
    phone: "+91-7355766183",
    leetcode: "https://leetcode.com/u/pa-one45/",
    gfg: "https://www.geeksforgeeks.org/profile/pawan04kumar",
    code360: "https://www.naukri.com/code360/profile/dyfidjfh",
    codolio: "https://codolio.com/profile/Pawan45",
    hackerrank: "https://www.hackerrank.com/profile/PA_ONE45",
    codechef: "https://www.codechef.com/users/pa_one45",
  },
  footer: {
    line: "Strong MERN projects. Clear engineering focus.",
    icon: BriefcaseBusiness,
  },
};
