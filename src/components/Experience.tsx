import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import Section from './ui/Section';
import { experiences } from '../data/experience';

const Experience: React.FC = () => {
  return (
    <Section
      id="experience"
      title="Work Experience"
      subtitle="My professional journey and the companies I've had the privilege to work with."
    >
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-700 transform md:-translate-x-1/2"></div>
        
        {/* Timeline items */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                index % 2 === 0 ? 'md:text-right' : ''
              }`}
            >
              {/* Dot on the timeline */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-600 dark:bg-primary-500 rounded-full transform -translate-y-1/2 md:-translate-x-1/2"></div>
              
              {/* Timeline content */}
              <div className={`ml-12 md:ml-0 ${
                index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'
              }`}>
                <div className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow-md border border-dark-100 dark:border-dark-700">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-dark-900 dark:text-white">
                      {exp.position}
                    </h3>
                    <div className="flex items-center text-primary-600 dark:text-primary-500">
                      <Briefcase size={16} className="mr-1" />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="font-medium text-dark-800 dark:text-dark-100">
                      {exp.company}
                    </div>
                    <div className={`flex items-center gap-3 text-dark-500 dark:text-dark-400 text-sm ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                      <span className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center">
                        <MapPin size={14} className="mr-1" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-dark-600 dark:text-dark-300 mb-4">
                    {exp.description}
                  </p>

                  {/* Bullets always read left-aligned, even in the right-aligned
                      column of the alternating timeline. */}
                  <ul className="text-left space-y-2 mb-4">
                    {exp.highlights.map(highlight => (
                      <li
                        key={highlight}
                        className="relative pl-5 text-sm text-dark-600 dark:text-dark-300 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary-500"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    {exp.technologies.map(tech => (
                      <span
                        key={tech}
                        className="inline-block px-2 py-0.5 text-xs font-medium rounded-md bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Empty column for alternating layout */}
              <div className={index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1'}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;