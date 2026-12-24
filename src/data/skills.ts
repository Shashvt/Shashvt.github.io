export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['Go', 'C++', 'Java', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['React 18', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Gin', 'GORM', 'Node.js', 'REST APIs'],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infra',
    items: ['AWS S3', 'Docker'],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: ['Git', 'GitHub', 'Linux', 'VS Code'],
  },
];
