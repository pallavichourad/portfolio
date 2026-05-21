import { Project, Skill, Experience, Education, Certification, SocialLink, Achievement } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Quiz Application',
    description: 'Interactive web-based quiz platform with dynamic question rendering and real-time scoring system.',
    longDescription: 'Developed a comprehensive quiz application using vanilla JavaScript, HTML5, and CSS3. Implemented modular architecture with separate concerns for UI rendering, question management, and scoring logic. Features include dynamic question loading, timer functionality, immediate feedback on answers, and comprehensive score tracking with percentage calculations.',
    image: '/globe.svg',
    technologies: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'DOM Manipulation'],
    github: 'https://github.com/pallavichourad',
    live: '#',
    category: 'Web',
    featured: true,
    achievements: ['Modular JavaScript Architecture', 'Dynamic DOM Manipulation', 'Real-time Score Calculation', 'Responsive Design Implementation'],
  },
  {
    id: '2',
    title: 'Online Art Gallery Platform',
    description: 'Full-stack e-commerce platform for digital art marketplace with user authentication and artwork management.',
    longDescription: 'Architected and implemented a complete online art gallery system using PHP backend with MySQL database and Bootstrap-styled frontend. Features include secure user authentication, artwork upload system, category-based organization, shopping cart functionality, and admin dashboard for content management. Implemented RESTful API endpoints for seamless data flow between frontend and backend.',
    image: '/globe.svg',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/pallavichourad',
    live: '#',
    category: 'Web',
    featured: true,
    achievements: ['Full-Stack Architecture Design', 'Secure Authentication System', 'Database Schema Design', 'RESTful API Implementation'],
  },
];

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Full-Stack', proficiency: 92 },
  { name: 'Java', category: 'Full-Stack', proficiency: 90 },
  { name: 'OOP', category: 'Full-Stack', proficiency: 88 },
  { name: 'HTML', category: 'Full-Stack', proficiency: 94 },
  { name: 'CSS', category: 'Full-Stack', proficiency: 92 },
  { name: 'JavaScript', category: 'Full-Stack', proficiency: 90 },
  { name: 'Bootstrap', category: 'Full-Stack', proficiency: 88 },
  { name: 'Flask', category: 'Full-Stack', proficiency: 85 },
  { name: 'React.js', category: 'Full-Stack', proficiency: 82 },
  { name: 'MySQL', category: 'Full-Stack', proficiency: 90 },
  { name: 'DBMS', category: 'Full-Stack', proficiency: 88 },
  { name: 'XAMPP', category: 'Full-Stack', proficiency: 85 },
  { name: 'SDLC', category: 'Full-Stack', proficiency: 86 },
  { name: 'Scikit-learn', category: 'AI/ML', proficiency: 90 },
  { name: 'TensorFlow', category: 'AI/ML', proficiency: 88 },
  { name: 'PyTorch', category: 'AI/ML', proficiency: 84 },
  { name: 'NumPy', category: 'AI/ML', proficiency: 91 },
  { name: 'Pandas', category: 'AI/ML', proficiency: 92 },
  { name: 'Seaborn', category: 'AI/ML', proficiency: 86 },
  { name: 'Matplotlib', category: 'AI/ML', proficiency: 88 },
  { name: 'Google Colab', category: 'Tools', proficiency: 87 },
  { name: 'GitHub', category: 'Tools', proficiency: 89 },
  { name: 'Visual Studio', category: 'Tools', proficiency: 88 },
  { name: 'MS Office', category: 'Tools', proficiency: 85 },
  { name: 'AWS EC2', category: 'Cloud/DevOps', proficiency: 82 },
  { name: 'AWS S3', category: 'Cloud/DevOps', proficiency: 80 },
  { name: 'AWS IAM', category: 'Cloud/DevOps', proficiency: 78 },
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    title: 'Web Development Intern',
    company: 'Octanet Services Private Ltd',
    period: 'September 2024 – October 2024',
    description: 'Contributed to enterprise web application development, focusing on frontend optimization and backend integration. Collaborated with senior developers to implement responsive design patterns and improve application performance.',
    achievements: [
      'Implemented responsive web designs using HTML5, CSS3, and JavaScript frameworks',
      'Debugged and optimized frontend components for improved user experience',
      'Collaborated on backend API integration and database connectivity',
      'Applied software development best practices and version control workflows',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'STARVIC EDU TECH LLP',
    period: 'November 2024 – January 2025',
    description: 'Developed machine learning models for predictive analytics, implementing data preprocessing pipelines and model evaluation frameworks. Applied statistical analysis and visualization techniques to derive actionable insights from complex datasets.',
    achievements: [
      'Built regression models for predictive analytics using Scikit-learn and Python',
      'Implemented comprehensive data preprocessing and feature engineering pipelines',
      'Conducted statistical analysis and model performance evaluation',
      'Created data visualizations using Matplotlib and Seaborn for stakeholder presentations',
    ],
    technologies: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
];

export const EDUCATION: Education[] = [
  {
    id: '1',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'KLE Institute of Technology, Hubballi',
    year: '2023 - 2025',
    details: '8.49 CGPA',
    gpa: '8.49 CGPA',
  },
  {
    id: '2',
    degree: 'B.Sc (Physics, Mathematics & Computer Science)',
    institution: 'Vijayanagara College, Hospet',
    year: '2020 - 2023',
    details: '8.19 CGPA',
    gpa: '8.19 CGPA',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    title: 'Data Science',
    issuer: 'Starvic Edu Tech',
    date: '2025',
    credentialUrl: '',
  },
  {
    id: '2',
    title: 'Web Development',
    issuer: 'Octanet Services Pvt Ltd.',
    date: '2024',
    credentialUrl: '',
  },
  {
    id: '3',
    title: 'Distributed Systems',
    issuer: 'NPTEL',
    date: '2024',
    credentialUrl: '',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/pallavichourad', icon: 'github' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/pallavi-chourad', icon: 'linkedin' },
  { platform: 'Email', url: 'mailto:pallavichourad185@gmail.com', icon: 'mail' },
];

export const STATS = {
  projectsCompleted: 2,
  yearsExperience: 0,
  usersReached: 0,
  satisfactionRate: 0,
};

export const ACHIEVEMENTS: Achievement[] = [];

export const RESUME_URL = '/Pallavi_Resume.pdf';
