import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    // Frontend
    { name: 'React', level: 95, category: 'frontend' },
    { name: 'TypeScript', level: 90, category: 'frontend' },
    { name: 'JavaScript', level: 95, category: 'frontend' },
    { name: 'HTML/CSS', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend' },
    { name: 'Redux', level: 80, category: 'frontend' },
    
    // Backend
    { name: 'Node.js', level: 85, category: 'backend' },
    { name: 'Express', level: 80, category: 'backend' },
    { name: 'GraphQL', level: 75, category: 'backend' },
    { name: 'MongoDB', level: 80, category: 'backend' },
    { name: 'PostgreSQL', level: 75, category: 'backend' },
    { name: 'RESTful APIs', level: 90, category: 'backend' },
    
    // Tools & DevOps
    { name: 'Git', level: 90, category: 'tools' },
    { name: 'Docker', level: 75, category: 'tools' },
    { name: 'AWS', level: 70, category: 'tools' },
    { name: 'CI/CD', level: 80, category: 'tools' },
    { name: 'Jest', level: 85, category: 'tools' },
    { name: 'Webpack', level: 75, category: 'tools' },
    
    // Other
    { name: 'UI/UX Design', level: 70, category: 'other' },
    { name: 'Agile/Scrum', level: 85, category: 'other' },
    { name: 'Technical Writing', level: 80, category: 'other' },
    { name: 'Problem Solving', level: 95, category: 'other' },
  ];

  // Group skills by category
  const categories = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    tools: 'Tools & DevOps',
    other: 'Other Skills',
  };

  const groupedSkills = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <Section
      id="skills"
      title="Skills & Expertise"
      subtitle="A comprehensive overview of my technical skills and proficiency levels."
      className="bg-dark-50 dark:bg-dark-800/30"
    >
      

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-16 p-6 bg-white dark:bg-dark-800 rounded-lg border border-dark-100 dark:border-dark-700 shadow-md"
      >
        <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-4">
          Technologies & Tools I Work With
        </h3>
        <div className="flex flex-wrap gap-3">
          {[
            'React', 'TypeScript', 'Node.js',  
            'MongoDB', 'PostgreSQL', 'Tailwind CSS', 
            'HTML5', 'CSS3', , 'Git', 'GitHub', 'Docker', 'AWS', 
             'Testing Library', 'Webpack', 'Vite', 'Figma', 
            'REST APIs', 'Next.js', 'React Native', 'Capacitor'
          ].map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.02, duration: 0.3 }}
              className="px-3 py-1.5 bg-dark-50 dark:bg-dark-700 text-dark-700 dark:text-dark-200 rounded-md text-sm font-medium"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};

export default Skills;