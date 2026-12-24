export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  type: string;
  points: string[];
}

export const PROFILE = {
  name: 'SHASHVT',
  role: 'Software Developer | Full-Stack Development | Problem Solving',
  shortRole: 'FULL-STACK // CSE',
  tagline: 'BUILDING DIGITAL EXPERIENCES THAT WORK.',
  annotation: 'code meets creativity',
  location: 'Patiala, Punjab, India',
  email: 'shashvtsharma1516@gmail.com',
  github: 'https://github.com/Shashvt',
  githubUsername: 'Shashvt',
  linkedin: 'https://www.linkedin.com/in/shashvt/',
  leetcodeUrl: 'https://leetcode.com/u/Shashvt/',
  leetcodeUsername: 'Shashvt',
  availability: 'Open to opportunities',
  year: '2026',
  bio: [
    'Computer Science and Engineering student at Thapar Institute of Engineering and Technology, Patiala, focused on building reliable full-stack applications, backend services, and database observability tooling.',
    'My work spans Go, React, TypeScript, PostgreSQL, AWS S3, and Docker—paired with strong foundations in data structures, algorithms, and SQL problem solving.',
  ],
  education: [
    {
      institution: 'Thapar Institute of Engineering and Technology, Patiala',
      degree: 'B.Tech. in Computer Science and Engineering',
      period: 'Currently pursuing',
    },
    {
      institution: 'Seth Jai Parkash Polytechnic, Damla, Haryana',
      degree: 'Diploma in Computer Science and Engineering',
      period: '2022 – 2025',
      detail: 'CGPA: 9.3',
    },
    {
      institution: 'Springfields Public School, Yamunanagar, Haryana',
      degree: 'Class X',
      period: '2022',
    },
  ] as EducationItem[],
  experience: [
    {
      role: 'Software Engineering Job Simulation',
      org: 'JPMorgan Chase & Co.',
      type: 'Forage (virtual simulation)',
      points: [
        'Completed practical tasks in project setup, Kafka integration, H2 database integration, REST API integration, and REST controller design.',
      ],
    },
  ] as ExperienceItem[],
  achievements: [
    'Secured 3rd position in academic excellence across Haryana in the second year of the diploma.',
    'Solved 400+ CodeChef problems covering SQL and Data Structures and Algorithms.',
  ],
};
