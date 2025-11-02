export interface Project {
  id: string
  title: string
  description: string
  image?: string
  language: string
  difficulty: string
  categories: string[]
  estimatedTime: string
  rating: number
  githubLink?: string
  externalLink?: string
}

export const projects: Project[] = [
  {
    id: "todo-app-javascript",
    title: "Todo App",
    description: "A simple todo application built with JavaScript.",
    image: "/projects/todo-app.png",
    language: "javascript",
    difficulty: "beginner",
    categories: ["web"],
    estimatedTime: "4-8 hours",
    rating: 4.5,
    githubLink: "https://github.com/example/todo-app",
    externalLink: "https://example.com/todo-app",
  },
  {
    id: "ecommerce-store-react",
    title: "E-commerce Store",
    description: "A basic e-commerce store built with React.",
    image: "/projects/ecommerce-store.png",
    language: "javascript",
    difficulty: "intermediate",
    categories: ["web"],
    estimatedTime: "16-24 hours",
    rating: 4.2,
    githubLink: "https://github.com/example/ecommerce-store",
    externalLink: "https://example.com/ecommerce-store",
  },
  {
    id: "blog-app-nextjs",
    title: "Blog App",
    description: "A blog application built with Next.js.",
    image: "/projects/blog-app.png",
    language: "javascript",
    difficulty: "intermediate",
    categories: ["web"],
    estimatedTime: "24-32 hours",
    rating: 4.8,
    githubLink: "https://github.com/example/blog-app",
    externalLink: "https://example.com/blog-app",
  },
  {
    id: "data-analysis-python",
    title: "Data Analysis Project",
    description: "A data analysis project using Python and Pandas.",
    image: "/projects/data-analysis.png",
    language: "python",
    difficulty: "intermediate",
    categories: ["data"],
    estimatedTime: "12-16 hours",
    rating: 4.0,
  },
  {
    id: "machine-learning-model",
    title: "Machine Learning Model",
    description: "A machine learning model for image classification.",
    image: "/projects/machine-learning.png",
    language: "python",
    difficulty: "advanced",
    categories: ["ai"],
    estimatedTime: "32-40 hours",
    rating: 4.7,
  },
  {
    id: "game-development-unity",
    title: "Simple 2D Game",
    description: "A simple 2D game built with Unity and C#.",
    image: "/projects/game-development.png",
    language: "csharp",
    difficulty: "beginner",
    categories: ["game"],
    estimatedTime: "8-12 hours",
    rating: 4.3,
  },
  {
    id: "iot-project",
    title: "IoT Sensor Monitoring",
    description: "An IoT project for monitoring sensor data.",
    image: "/projects/iot.png",
    language: "c++",
    difficulty: "advanced",
    categories: ["iot"],
    estimatedTime: "40-48 hours",
    rating: 4.6,
  },
  {
    id: "blockchain-app",
    title: "Simple Blockchain",
    description: "A basic blockchain implementation in JavaScript.",
    image: "/projects/blockchain.png",
    language: "javascript",
    difficulty: "advanced",
    categories: ["blockchain"],
    estimatedTime: "32-40 hours",
    rating: 4.1,
  },
  {
    id: "automation-script",
    title: "Automation Script",
    description: "A Python script to automate tasks.",
    image: "/projects/automation.png",
    language: "python",
    difficulty: "intermediate",
    categories: ["automation"],
    estimatedTime: "8-12 hours",
    rating: 4.4,
  },
]
