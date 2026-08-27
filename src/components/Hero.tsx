import React from 'react';
import { useCallback, useEffect, useState } from "react";
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Download } from 'lucide-react';
import Button from './ui/Button';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadBasic } from "@tsparticles/basic"; // if you are going to use `loadFull`, install the "tsparticles" package too.
import { useTheme } from '../contexts/ThemeContext';

const Hero: React.FC = () => {

  const { theme } = useTheme();
  const [ init, setInit ] = useState(false);

    // this should be run only once per application lifetime
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            // you can initiate the tsParticles instance (engine) here, adding custom shapes or presets
            // this loads the tsparticles package bundle, it's the easiest method for getting everything ready
            // starting from v2 you can add only the features you need reducing the bundle size
            //await loadAll(engine);
            //await loadFull(engine);
            await loadBasic(engine);
            //await loadBasic(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = async (container: any): Promise<void> => {
        console.log(container);
    };
  
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-white dark:bg-dark-900 py-20 px-4">
       {/* Particles background */}
    {init && (
      <Particles
        className="absolute inset-0 z-0 "
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={{
          fullScreen: { enable: false},
          
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: { enable: true, mode: "push" },
              onHover: { enable: true, mode: "repulse" },
              resize: { enable: true },
            },
            modes: {
              push: { quantity: 4 },
              repulse: { distance: 200, duration: 0.4 },
            },
          },
          particles: {
            color: { value: theme === "dark" ? "#ffffff" : "#0d47a1" },
            links: {
              color: theme === "dark" ? "#ffffff" : "#0d47a1" ,
              distance: 150,
              enable: true,
              opacity: 0.5,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: { default: "bounce" },
              random: false,
              speed: 6,
              straight: false,
            },
            number: {
              density: { enable: true, width: 800 },
              value: 80,
            },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
          },
          detectRetina: true,
        }}
      />
    )}
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 dark:bg-primary-900/20 rounded-full blur-3xl"></div>
        {<div className="absolute top-1/2 -left-40 w-96 h-96 bg-secondary-200/30 dark:bg-secondary-900/20 rounded-full blur-3xl"></div>}

        
      </div>

      <div className="max-w-7xl mx-auto w-full z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
           

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
                Software Developer @ bet365
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-dark-900 dark:text-white leading-tight">
                <span className="block">Hi, I'm Collins Aniro</span>
                {/* <span className="block text-primary-600 dark:text-primary-500">Transforming ideas into reality</span> */}
              </h1>
              <p className="text-lg md:text-xl text-dark-600 dark:text-dark-200 max-w-xl mx-auto md:mx-0">
                Go engineer specialising in high-performance distributed systems
                and real-time pricing engines.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-3 sm:space-y-0 sm:space-x-4 mb-8 md:mb-0"
            >
              <a
                href="https://github.com/Co11inss"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={18} />}
                  iconPosition="right"
                >
                  View My Work
                </Button>
              </a>
              <a
                href="/Collins Aniro CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  icon={<FileText size={18} />}
                  iconPosition="left"
                >
                  My CV
                </Button>
              </a>
            </motion.div>

            {/* Code block - shown on mobile below buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="block md:hidden relative"
            >
              <div className="relative rounded-lg overflow-hidden bg-dark-100/10 dark:bg-dark-800/50 border border-dark-200/50 dark:border-dark-700/50 p-2 shadow-xl">
                <div className="flex items-center px-4 py-3 border-b border-dark-200/50 dark:border-dark-700/50">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="mx-auto font-mono text-sm text-dark-500 dark:text-dark-300">
                    portfolio.tsx
                  </div>
                </div>
                <div className="font-mono text-xs p-4 text-dark-800 dark:text-dark-100 bg-white dark:bg-dark-800">
                  <div className="grid gap-1">
                    <div><span className="text-primary-600 dark:text-primary-400">const</span> <span className="text-secondary-600 dark:text-secondary-400">developer</span> = {`{`}</div>
                    <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">name:</span> <span className="text-accent-600 dark:text-accent-400">'Collins Aniro'</span>,</div>
                    <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">title:</span> <span className="text-accent-600 dark:text-accent-400">'Software Engineer'</span>,</div>
                    <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">skills:</span> [<span className="text-accent-600 dark:text-accent-400">'Golang'</span>, <span className="text-accent-600 dark:text-accent-400">'TypeScript'</span>, <span className="text-accent-600 dark:text-accent-400">'React Native'</span>, ...],</div>
                    <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">passion:</span> <span className="text-accent-600 dark:text-accent-400">'Building creative applications'</span></div>
                    <div>{`}`};</div>
                    <div className="mt-2"><span className="text-primary-600 dark:text-primary-400">function</span> <span className="text-secondary-600 dark:text-secondary-400">contact</span>() {`{`}</div>
                    <div className="pl-4"><span className="text-primary-600 dark:text-primary-400">return</span> <span className="text-accent-600 dark:text-accent-400">'Let\'s work together!'</span>;</div>
                    <div>{`}`}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>          {/* Code block - shown on desktop on the right side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="hidden md:block relative"
          >
            <div className="relative rounded-lg overflow-hidden bg-dark-100/10 dark:bg-dark-800/50 border border-dark-200/50 dark:border-dark-700/50 p-2 shadow-xl">
              <div className="flex items-center px-4 py-3 border-b border-dark-200/50 dark:border-dark-700/50">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="mx-auto font-mono text-sm text-dark-500 dark:text-dark-300">
                  portfolio.tsx
                </div>
              </div>
              <div className="font-mono text-sm p-4 text-dark-800 dark:text-dark-100 bg-white dark:bg-dark-800">
                <div className="grid gap-1">
                  <div><span className="text-primary-600 dark:text-primary-400">const</span> <span className="text-secondary-600 dark:text-secondary-400">developer</span> = {`{`}</div>
                  <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">name:</span> <span className="text-accent-600 dark:text-accent-400">'Collins Aniro'</span>,</div>
                  <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">title:</span> <span className="text-accent-600 dark:text-accent-400">'Software Engineer'</span>,</div>
                  <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">skills:</span> [<span className="text-accent-600 dark:text-accent-400">'Golang'</span>, <span className="text-accent-600 dark:text-accent-400">'TypeScript'</span>, <span className="text-accent-600 dark:text-accent-400">'React Native'</span>, ...],</div>
                  <div className="pl-4"><span className="text-dark-500 dark:text-dark-300">passion:</span> <span className="text-accent-600 dark:text-accent-400">'Building creative applications'</span></div>
                  <div>{`}`};</div>
                  <div className="mt-2"><span className="text-primary-600 dark:text-primary-400">function</span> <span className="text-secondary-600 dark:text-secondary-400">contact</span>() {`{`}</div>
                  <div className="pl-4"><span className="text-primary-600 dark:text-primary-400">return</span> <span className="text-accent-600 dark:text-accent-400">'Let\'s work together!'</span>;</div>
                  <div>{`}`}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-dark-500 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-500 transition-colors"
      >
        <span className="text-sm mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </a>
    </section>
  );
};

export default Hero;