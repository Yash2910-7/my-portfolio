export interface Project {
  title: string;
  description: string;
  github: string;
  demo?: string;
  technologies: string[];
  features: string[];
  image: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "Smart Spend AI",
    description: "An intelligent personal finance application for tracking, analyzing and understanding expenses with machine learning forecasting.",
    github: "https://github.com/Yash2910-7/expense-tracker",
    technologies: ["Python", "Flask", "PostgreSQL", "Pandas", "Scikit-learn"],
    features: [
      "Expense tracking",
      "Authentication",
      "Financial dashboard",
      "Spending analysis",
      "Machine learning forecasting",
      "Reports/export"
    ],
    image: "/smart-spend.png", // Will be replaced by real screenshot if provided
    featured: true,
  },
  {
    title: "Tic-Tac-Toe Game",
    description: "An interactive Tic-Tac-Toe game built with Python and NumPy, featuring programmatic game-state and win detection.",
    github: "https://github.com/Yash2910-7/Tic-Tac-Toe-Game",
    technologies: ["Python", "Streamlit", "NumPy"],
    features: [
      "Interactive Game Board",
      "Win Detection Algorithm",
      "Draw Detection",
      "Session State Management"
    ],
    image: "/tic-tac-toe.png",
    featured: false,
  },
  {
    title: "Python To-Do App",
    description: "A Python-based task management application designed to organize tasks and provide reminder functionality.",
    github: "https://github.com/Yash2910-7/Todo-app-Python",
    technologies: ["Python", "Flask", "HTML/CSS", "plyer"],
    features: [
      "Task Management",
      "JSON Storage",
      "Desktop Notifications",
      "Background Reminders"
    ],
    image: "/todo-app.png",
    featured: false,
  }
];
