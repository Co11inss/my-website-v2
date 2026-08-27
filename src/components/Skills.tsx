import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';

interface SkillGroup {
  title: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    items: [
      'Golang',
      'Python',
      'Java',
      'C++',
      'C',
      'TypeScript',
      'JavaScript',
      'MATLAB',
    ],
  },
  {
    title: 'Technologies & Tools',
    items: [
      'Google Cloud Platform',
      'Docker',
      'Splunk',
      'React.js',
      'React Native',
      'Git',
      'Jira',
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <Section
      id="skills"
      title="Skills & Expertise"
      subtitle="The languages and tools I work with day to day."
      className="bg-dark-50 dark:bg-dark-800/30"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + groupIndex * 0.15, duration: 0.5 }}
            className="p-6 bg-white dark:bg-dark-800 rounded-lg border border-dark-100 dark:border-dark-700 shadow-md"
          >
            <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.3 + groupIndex * 0.15 + index * 0.03,
                    duration: 0.3,
                  }}
                  className="px-3 py-1.5 bg-dark-50 dark:bg-dark-700 text-dark-700 dark:text-dark-200 rounded-md text-sm font-medium"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
