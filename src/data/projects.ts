export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'e-commerce-platform',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform built with React, Node.js, and MongoDB. Features include product management, shopping cart, user authentication, and payment processing.',
    image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'Node.js', 'MongoDB', 'Redux', 'Stripe'],
    link: 'https://example.com/ecommerce',
    github: 'https://github.com/johndoe/ecommerce',
    featured: true,
  },
  {
    id: 'task-management-app',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.',
    image: 'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    link: 'https://example.com/taskapp',
    github: 'https://github.com/johndoe/taskapp',
    featured: true,
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    description: 'An interactive finance dashboard that visualizes personal finances and provides insights through charts and analytics.',
    image: 'https://images.pexels.com/photos/7567460/pexels-photo-7567460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    link: 'https://example.com/finance',
    github: 'https://github.com/johndoe/finance',
    featured: true,
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description: 'A conversational AI chatbot powered by machine learning that provides customer support and information retrieval.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Python', 'TensorFlow', 'React', 'Flask'],
    link: 'https://example.com/chatbot',
    github: 'https://github.com/johndoe/chatbot',
    featured: false,
  },
  {
    id: 'fitness-tracker',
    title: 'Fitness Tracker',
    description: 'A mobile app for tracking workouts, nutrition, and health metrics with personalized recommendations.',
    image: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React Native', 'GraphQL', 'Node.js', 'MongoDB'],
    link: 'https://example.com/fitness',
    github: 'https://github.com/johndoe/fitness',
    featured: false,
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description: 'A weather application that provides real-time weather data and forecasts based on user location.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['JavaScript', 'React', 'OpenWeather API', 'CSS'],
    link: 'https://example.com/weather',
    github: 'https://github.com/johndoe/weather',
    featured: false,
  },
];