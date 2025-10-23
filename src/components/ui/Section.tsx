import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = '' }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id={id}
      className={`py-16 md:py-24 px-4 md:px-8 ${className}`}
      ref={ref}
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={variants}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-dark-900 dark:text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-dark-500 dark:text-dark-200 max-w-3xl">
              {subtitle}
            </p>
          )}
          <div className="h-1 w-20 bg-primary-500 mt-4"></div>
        </div>

        {children}
      </motion.div>
    </section>
  );
};

export default Section;