export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'BET365',
    position: 'Software Developer',
    duration: 'Jul 2024 - Present',
    description: 'Working as part of the Go Team in the Core Systems department. Responsible for developing and maintaining backend services such as Betbuilder and Media Archive. Focused on performance optimization and scalability.',
    technologies: ['Golang', 'GCP', 'Jenkins', 'Linux', 'Jira', 'Gitlab', 'Bash'],
  },
  {
    id: 'exp-2',
    company: 'IBM',
    position: 'Software Developer Intern',
    duration: 'Jul 2022 - Sep 2023',
    description: 'Worked collaboratively in a global team dedicated to improving the Operational Decision Manager (ODM) for z/OS. Contributed in the development of an advanced testing framework for assessing the product\'s installation on client systems.',
    technologies: ['Java', 'Git', 'Jira', 'MySQL', 'z/OS'],
  },
  {
    id: 'exp-3',
    company: 'HURSLEY SPORTS AND SOCIAL CLUB',
    position: 'Software Engineer Volunteer',
    duration: 'Aug 2022 - Jul 2023',
    description: 'Developed a web application to manage bookings and memberships for the club. Implemented features such as user authentication, booking management, and payment processing. Enhanced the user interface for better usability.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'],
  },
  
];