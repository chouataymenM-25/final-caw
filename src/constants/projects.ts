import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 1,
    title: "To-Do List App",
    description: "A minimalist to-do list application with local storage support.",
    techStack: ["React", "TypeScript", "CSS Modules"],
    githubUrl: "https://github.com/aymen/todo-list",
    liveDemoUrl: "https://aymen-todo.netlify.app"
  },
  {
    id: 2,
    title: "Weather App",
    description: "Real-time weather application using OpenWeatherMap API.",
    techStack: ["React", "Axios", "API Integration"],
    githubUrl: "https://github.com/aymen/weather-app"
  },
  {
    id: 3,
    title: "Student Management System",
    description: "A dashboard for managing student records and performance.",
    techStack: ["React", "Node.js", "Express"],
    githubUrl: "https://github.com/aymen/student-system"
  }
];
