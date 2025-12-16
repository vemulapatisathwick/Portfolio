import { Code2, Globe, Layout, Brain, Server, Database, Terminal, Cpu } from "lucide-react";

import basketballImg from "@assets/stock_images/basketball_analytics_344ccaef.jpg";
import bloodImg from "@assets/stock_images/medical_blood_donati_7ff042dd.jpg";
import learningImg from "@assets/stock_images/ai_online_learning_p_30146bfd.jpg";
import potholeImg from "@assets/stock_images/road_pothole_detecti_52adae82.jpg";

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: Code2 },
      { name: "HTML/CSS", icon: Layout },
      { name: "JavaScript", icon: Globe },
    ],
  },
  {
    category: "AI & Data Science",
    items: [
      { name: "TensorFlow", icon: Brain },
      { name: "OpenCV", icon: Cpu },
      { name: "Pandas", icon: Database },
    ],
  },
  {
    category: "Tools & Frameworks",
    items: [
      { name: "Flask", icon: Server },
      { name: "GitHub", icon: Terminal },
      { name: "VS Code", icon: Code2 },
    ],
  },
];

export const experience = [
  {
    company: "Kriyaitor",
    role: "AI Engineer Intern",
    location: "Remote, USA",
    period: "Feb 2025 – Apr 2025",
    description: [
      "Engineered a real-time basketball analytics system using YOLOv8, DeepSORT, and OpenCV, improving tracking accuracy by 15%.",
      "Developed a scalable Flask backend to process annotated video data and interface with a Flutter frontend.",
      "Improved model accuracy by handling blocked views and different jersey colors, reducing wrong predictions by 20%."
    ]
  }
];

export const education = [
  {
    school: "Kalasalingam Academy of Research and Education",
    degree: "B.Tech in Computer Science",
    period: "2022 – 2026",
    score: "CGPA: 7.64/10.0"
  },
  {
    school: "S Krishna Chaitanya Junior College",
    degree: "Intermediate (PCM)",
    period: "2020 – 2022",
    score: "81%"
  },
  {
    school: "Sravanthi Vidyanikethan High School",
    degree: "SSC",
    period: "2019 – 2020",
    score: "80%"
  }
];

export const projects = [
  {
    id: 1,
    title: "Real-time Basketball Analytics",
    description: "Engineered a system using YOLOv8 and DeepSORT for player tracking and analytics, improving accuracy by 15% and handling occlusions effectively.",
    image: basketballImg,
    tags: ["YOLOv8", "OpenCV", "Flask", "DeepSORT"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Life Saver & Connect",
    description: "PHP-based web app for emergency blood donation requests. Connects patients with nearby donors based on blood group to save lives in critical situations.",
    image: bloodImg,
    tags: ["PHP", "Web Development", "MySQL"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Gen AI Learning Platform",
    description: "Educational platform with AI-generated quizzes. Built with Flask and SQLite, offering automated course processing and interactive assessments.",
    image: learningImg,
    tags: ["Python", "Flask", "SQLite", "Gen AI"],
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Pothole Detection System",
    description: "Road safety solution using YOLOv8 to detect potholes from images. Integrated SMTP-based email alerts for immediate reporting to authorities.",
    image: potholeImg,
    tags: ["Python", "YOLOv8", "OpenCV", "SMTP"],
    link: "#",
    github: "#",
  },
];

export const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: "Github" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { name: "Email", href: "mailto:sathwickvemulapati@gmail.com", icon: "Mail" },
];
