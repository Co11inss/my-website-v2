import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Github } from 'lucide-react';
import Section from './ui/Section';
import Card from './ui/Card';
import { projects } from '../data/projects';

// Repo-backed projects use GitHub's live preview card. Those cards are
// rate-limited (HTTP 429) when several are requested at once, and projects
// without a public repo have no card at all, so both cases fall back to a
// titled placeholder rather than a broken image.
const ProjectImage: React.FC<{ src?: string; title: string }> = ({ src, title }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500/20 to-primary-900/40 dark:from-primary-800/30 dark:to-dark-900">
        <Code2 size={28} className="mr-2 text-primary-700 dark:text-primary-400" />
        <span className="text-lg font-bold text-dark-800 dark:text-white">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
    />
  );
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.featured);

  return (
    <Section
      id="projects"
      title="My Projects"
      subtitle="A selection of what I've been building, straight from my GitHub."
      className="bg-dark-50 dark:bg-dark-800/30"
    >
      <div className="mb-8 flex justify-center md:justify-start">
        <div className="inline-flex p-1 bg-white dark:bg-dark-800 rounded-lg shadow-sm">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              filter === 'all'
                ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-800 dark:text-primary-300'
                : 'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white'
            }`}
          >
            All Projects
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              filter === 'featured'
                ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-800 dark:text-primary-300'
                : 'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white'
            }`}
          >
            Featured
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col">
              <div className="relative h-48 w-full overflow-hidden">
                <ProjectImage src={project.image} title={project.title} />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-dark-100 dark:bg-dark-700 text-dark-700 dark:text-dark-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-500"
                    >
                      <Github size={18} className="mr-1" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-500"
                    >
                      <ExternalLink size={18} className="mr-1" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;