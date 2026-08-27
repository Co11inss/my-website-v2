import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: <Github size={18} />, href: 'https://github.com/Co11inss', label: 'GitHub' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/collins-aniro-667050223/', label: 'LinkedIn' },
    { icon: <Mail size={18} />, href: 'mailto:collinsaniro@gmail.com', label: 'Email' },
  ];

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-dark-100 dark:border-dark-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a 
              href="#" 
              className="text-2xl font-bold text-primary-600 dark:text-primary-500 flex items-center mb-4"
            >
              <span className="font-mono mr-1">&lt;</span>
              <span>CA</span>
              <span className="font-mono ml-1">/&gt;</span>
            </a>
            <p className="text-dark-600 dark:text-dark-300 mb-4 max-w-xs">
              Building exceptional digital experiences with clean, efficient, and maintainable code.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-500 transition-colors"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-500 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-2">
              <li className="text-dark-600 dark:text-dark-300">
                Manchester, UK
              </li>
              <li>
                <a
                  href="mailto:john.doe@example.com"
                  className="text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-500 transition-colors"
                >
                  collinsaniro@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-dark-100 dark:border-dark-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Collins Aniro. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;