export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  link?: string;
  github?: string;
  featured: boolean;
}

const GITHUB_USER = 'Co11inss';

// GitHub renders a live preview card (name, description, language, stars) for
// every public repo at this URL, so project images stay in sync with the repo.
const repoImage = (repo: string) =>
  `https://opengraph.githubassets.com/1/${GITHUB_USER}/${repo}`;

const repoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

export const projects: Project[] = [
  {
    id: 'ai-forex-trading-bot',
    title: 'AI Forex Trading Bot',
    description:
      'An AI-powered forex trading system in Go, integrating real-time news ingestion, MetaTrader 5 price feeds, and the Claude API to generate structured trade signals. Built on a concurrent data pipeline with systematic risk controls including position sizing limits and daily drawdown kill switches.',
    tags: ['Go', 'MetaTrader 5', 'Claude API', 'Concurrency'],
    featured: true,
  },
  {
    id: 'distributed-message-queue',
    title: 'Distributed Message Queue',
    description:
      'A distributed message queue in Go supporting TCP, UDP, and HTTP transports, with producer\u2013consumer messaging, asynchronous delivery, and graceful shutdown handling under concurrent load.',
    tags: ['Go', 'TCP/UDP', 'HTTP', 'Distributed Systems'],
    featured: true,
  },
  {
    id: 'aistk-landing',
    title: 'AISTK',
    description:
      'Landing page for AISTK — a daily AI briefing for builders. No hype, just signal.',
    image: repoImage('aistk-landing'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://aistk.io',
    github: repoUrl('aistk-landing'),
    featured: true,
  },
  {
    id: 'fitpose',
    title: 'FitPose',
    description:
      "React Native mobile app that uses TensorFlow pose detection to track the user's movements and form during an exercise.",
    image: repoImage('FitPose'),
    tags: ['React Native', 'TypeScript', 'TensorFlow'],
    github: repoUrl('FitPose'),
    featured: true,
  },
  {
    id: 'bite-website',
    title: 'BITE',
    description:
      'Marketing website for Bite, my AI meal and calorie tracking app \u2014 built with Next.js and Tailwind CSS.',
    image: repoImage('bite-website'),
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    github: repoUrl('bite-website'),
    featured: true,
  },
  {
    id: 'my-website-v2',
    title: 'Portfolio v2',
    description:
      'This site — a personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.',
    image: repoImage('my-website-v2'),
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: repoUrl('my-website-v2'),
    featured: false,
  },
  {
    id: 'knowledge',
    title: 'Knowledge',
    description:
      'A collection of small programs demonstrating different programming techniques across C++, Java, and Python.',
    image: repoImage('Knowledge'),
    tags: ['C++', 'Java', 'Python'],
    github: repoUrl('Knowledge'),
    featured: false,
  },
  {
    id: 'reincarnated',
    title: 'Reincarnated',
    description:
      'A text-based adventure game written in C++.',
    image: repoImage('Reincarnated'),
    tags: ['C++'],
    github: repoUrl('Reincarnated'),
    featured: false,
  },
  {
    id: 'dots-and-boxes',
    title: 'Dots and Boxes',
    description:
      'A two-player Dots and Boxes game that uses keyboard input to let players choose where to place their line between the dots.',
    image: repoImage('Dots-and-Boxes'),
    tags: ['Python'],
    github: repoUrl('Dots-and-Boxes'),
    featured: false,
  },
  {
    id: 'my-website',
    title: 'Portfolio v1',
    description:
      'The first version of my personal website — the starting point that led to the redesign you are looking at now.',
    image: repoImage('my-website'),
    tags: ['React', 'TypeScript', 'CSS'],
    github: repoUrl('my-website'),
    featured: false,
  },
];
