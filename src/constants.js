// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import Maharaja_college from './assets/education_logo/Maharaja_college.png';
import NITA from './assets/education_logo/NITA.png';
import GJAV from './assets/education_logo/gjav.jpg';

// Project Section Logo's
import Togethr from './assets/work_logo/togethr.png';
import EMS from './assets/work_logo/EMS.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'JavaScript', logo: javascriptLogo },
     
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Fullstack Developer",
      company: "Webverse Digital",
      date: "April 2024 - Present",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Fullstack Engineer",
      company: "Agumentik Group of Companies",
      date: "July 2023 - March 2024",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Frontend Intern",
      company: "Newton School",
      date: "September 2021 - August 2022",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
      ],
    },
  ];
  
  export const education = [
    {
      id: 1,
      img: NITA,
      school: "Nationla Institute of Technology Agartala",
      date: "Nov 2022 - May 2026",
      grade: "7.79",
      desc: "I’m currently pursuing a Bachelor of Technology (B.Tech) in Electronics and Communication Engineering from the National Institute of Technology (NIT) Agartala. During my academic journey, I’ve developed a strong foundation in both hardware and software domains. From studying core electronics subjects to exploring areas like Data Structures, Algorithms, and Web Development, I’ve gained hands-on experience in building efficient and scalable systems. My coursework and projects have helped me bridge the gap between theoretical knowledge and real-world applications, enhancing my problem-solving and technical skills.",
      degree: "Bachelor of Technology - B-TECH(ELECTRONICS AND COMMUNICATION ENGINEERING)",
    },
    {
      id: 2,
      img: Maharaja_college,
      school: "Maharaja College Arrah",
      date: "Apr 2020 - March 2022",
      grade: "80.60%",
      desc: "I completed my class 12 education from Maharaja College, Arrah, under the State board(Bihar Board), where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "Bihar Boards(XII)",
    },
    {
      id: 3,
      img: GJAV,
      school: "Gyan Jyoti Awasiya Vidyalaya",
      date: "Apr 2019 - March 2020",
      grade: "90.60%",
      desc: "I completed my class 10 education from Gyan Jyoti Awasiya Vidyalaya, Arrah, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Togethr",
      description:
        "A full-stack real-time communication platform built with the MERN stack and Stream SDK, featuring secure JWT authentication, responsive UI with 32 themes, Zustand state management, and integrated chat and video calling.",
      image: Togethr,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","React JS", "Node.js", "MongoDB", "Express","Stream SDK"],
      github: "https://github.com/HarshitSingh1015/Togethr1",
      webapp: "https://togethr1.onrender.com",
    },
    {
      id: 1,
      title: "Employee Management System",
      description:
        "A responsive React front-end app for managing employee data, featuring Context API for state management, local storage for data persistence, and a modern Tailwind CSS-based UI.",
      image: EMS,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/HarshitSingh1015/EMS",
      webapp: "https://github.com/HarshitSingh1015/EMS",
    },
   
  ];  