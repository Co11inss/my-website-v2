import React from 'react';
import { motion } from 'framer-motion';
import { Code, Briefcase, GraduationCap, Map } from 'lucide-react';
import Section from './ui/Section';

const About: React.FC = () => {
  const stats = [
    { icon: <Code size={24} />, value: '2+', label: 'Years at bet365' },
    { icon: <Briefcase size={24} />, value: '10+', label: 'Sports Verticals Shipped' },
    { icon: <GraduationCap size={24} />, value: 'BSc', label: 'Computer Science and Mathematics' },
    { icon: <Map size={24} />, value: 'Manchester, UK', label: 'Based In' },
  ];

  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Learn more about my background, experience, and what drives me as a software engineer."
    >
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg text-dark-700 dark:text-dark-200 mb-4">
                I'm a Go engineer at bet365 in Manchester, specialising in
                high-performance distributed systems and real-time pricing
                engines. I have a track record of delivering latency-critical
                features at scale across 10+ sports verticals and regulated
                markets.
              </p>

              <p className="text-lg text-dark-700 dark:text-dark-200 mb-4">
                Day to day that means performance engineering on critical-path
                services, building sports verticals like Golf BetBuilder from
                the ground up, and leading migrations across multiple verticals
                without regressions. I care about the unglamorous parts:
                benchmarking, load testing, and the observability that catches
                problems before users do.
              </p>

              <p className="text-lg text-dark-700 dark:text-dark-200">
                Before bet365 I interned at IBM in Hursley, working on
                Operational Decision Manager for z/OS, and I graduated from
                Nottingham Trent University in 2024 with a BSc in Computer
                Science and Mathematics. Outside of work I build in Go and
                React Native — trading systems, message queues, and mobile apps.
              </p>
            </div>
          </motion.div>
        </div>
        
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow-md border border-dark-100 dark:border-dark-700"
              >
                <div className="text-primary-600 dark:text-primary-500 mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-dark-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-dark-500 dark:text-dark-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 bg-primary-50 dark:bg-dark-800 p-6 rounded-lg border border-primary-100 dark:border-dark-700"
          >
            <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-2">
              Let's Connect
            </h3>
            <p className="text-dark-600 dark:text-dark-300 mb-4">
              I'm always happy to talk about distributed systems, Go, or
              interesting engineering problems. Feel free to reach out.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center text-primary-600 dark:text-primary-500 font-medium hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
            >
              Get In Touch
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default About;