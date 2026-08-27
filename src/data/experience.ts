export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-bet365',
    company: 'bet365',
    position: 'Software Developer',
    duration: 'Jul 2024 - Present',
    location: 'Manchester, UK',
    description:
      'Go engineer on high-performance distributed systems and real-time pricing engines, delivering latency-critical features across 10+ sports verticals and regulated markets.',
    highlights: [
      'Drove performance engineering across critical-path services (PriceCalc, Cashout, Load Balancer), leading Intel vs AMD infrastructure benchmarking and implementing cache warm-up strategies that measurably reduced cold-start latency for high-traffic sporting events including the Grand National.',
      'Core contributor to the BetBuilder Italy launch — a regulated market requiring specialised compliance — implementing CountryID parameterisation, player void handling, and placement versioning for audit compliance.',
      'Built Golf BetBuilder from the ground up: kernel implementation, UAT environment setup, and in-play integration with tournament-scale state management, creating reusable patterns adopted across other sports verticals.',
      'Architected internal developer tooling including the BetBuilder Console, Calc Retriever, and Load Test Tool, and enhanced Document Genie with improved market extraction and automated game state detection.',
      'Led the Go 1.25.3 to 1.26.1 migration across five sports verticals (Soccer, F1, Table Tennis, Baseball, Aussie Rules), ensuring zero regressions through exhaustive integration and performance testing.',
      'Built Splunk dashboards and alerting pipelines for the BetBuilder Load Balancer across 10+ sports and multiple regulated markets, resolving critical production incidents across pubsub, voids processing, and F1 simulation timing.',
    ],
    technologies: ['Golang', 'GCP', 'Splunk', 'Docker', 'Git', 'Jira'],
  },
  {
    id: 'exp-ibm',
    company: 'IBM',
    position: 'Software Developer Intern',
    duration: 'Jul 2022 - Sep 2023',
    location: 'Hursley, UK',
    description:
      'Worked in a global team on Operational Decision Manager (ODM) for z/OS, with a focus on test tooling and release quality.',
    highlights: [
      'Enhanced IBM ODM for z/OS by contributing to advanced Java testing frameworks, ensuring quality through functional, performance, and compatibility testing across multiple environments to resolve critical defects ahead of release.',
      'Delivered features in an Agile/Scrum environment using Git, Jira, and CI/CD pipelines, collaborating cross-functionally with QA and DevOps teams to align on acceptance criteria and ship reliable increments.',
      'Designed and developed a full-stack internal booking system (Node.js, React, SQL) used by the Hursley site team to manage room and resource reservations.',
    ],
    technologies: ['Java', 'z/OS', 'Node.js', 'React', 'SQL', 'Git', 'Jira'],
  },
  {
    id: 'exp-hursley-club',
    company: 'Hursley Sports and Social Club',
    position: 'Software Engineer Volunteer',
    duration: 'Aug 2022 - Jul 2023',
    location: 'Hursley, UK',
    description:
      'Built and maintained a web application to manage bookings and memberships for the club, alongside my internship at IBM.',
    highlights: [
      'Developed a web application to manage bookings and memberships for the club, covering the full flow from sign-up through to reservation.',
      'Implemented user authentication, booking management, and payment processing.',
      'Enhanced the user interface for better usability based on feedback from club members.',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'],
  },
];
