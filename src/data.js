// All your content lives here. Search for TODO.
export const me = { name: 'Rathisri Sargurunathan', first: 'Rathisri', photo: 'me-banner.png', cardPhoto: 'me.jpg', email: 'rathi06sara20@gmail.com' /* TODO */ }
export const roles = ['Full-Stack Developer', 'Mobile App Builder', 'AI & ML Explorer', 'Japanese Learner 日本語']
export const nav = [['top', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects']]
export const story = [['Then', 'Started B.Tech IT at RMK in 2024, curious how apps get built.'], ['Now', 'Building full-stack, mobile and AI projects; interned at EPAM and ContentPro.'], ['Next', 'Going deeper into AI + IoT, and levelling up my Japanese.']]
export const facts = ['🇯🇵 NAT-TEST Q5', ' Tamil Nadu, India', ' AI curious']
export const skills = [['Languages', ['Java', 'Python', 'JavaScript']], ['Frontend & Mobile', ['HTML', 'CSS', 'React', 'Flutter']], ['Backend & Database', ['Node.js', 'MySQL', 'Supabase']], ['Tools', ['Git', 'GitHub', 'Figma']]]
export const learning = ['Japanese 日本語', 'AI / ML']
export const work = [
  { role: 'Full-Stack Web Development', org: 'ContentPro', when: 'Jun – Aug 2026', pts: ['Built responsive web application features with React.js, FastAPI and Supabase.', 'Contributed to API integration, testing and deployment.'] },
  { role: 'Data Analytics Internship', org: 'EPAM Systems', when: 'Jun – Jul 2025', pts: ['Worked on data preparation and exploratory analysis.', 'Explored data visualization and analytical workflows.'] }]
export const codingProfiles = [
  { name: 'LeetCode', username: 'Rathisri', href: 'https://leetcode.com/u/Rathisri/' },
  { name: 'HackerRank', username: 'rathi06sara20', href: 'https://www.hackerrank.com/profile/rathi06sara20' },
]
export const projects = [
  {
    t: 'AgroSense',
    s: 'IoT & AI-Driven Smart Farming System',
    category: 'Academic & Research',
    status: 'Capstone project · In development',
    c: '#7F6FC4',
    art: 'farming',
    highlights: [
      'Region-specific soil replication and vertical farming.',
      'ESP32-based IoT sensor integration.',
      'Soil monitoring using NPK, pH, moisture, humidity and temperature sensors.',
      'Flutter-based mobile application for monitoring and automation.',
      'Planned integration with ThingSpeak for data collection and crop recommendations.'
    ],
    k: ['Flutter', 'Dart', 'ESP32', 'IoT', 'ThingSpeak', 'AI/ML'],
    code: 'https://github.com/Rathisara/AgroSense',
    live: ''
  },
  {
    t: 'Yume Agam',
    s: 'Machine Learning Research Project 4',
    category: 'Academic & Research',
    status: 'Research in progress',
    c: '#9AA8E6',
    art: 'upcoming',
    highlights: [
      'Research-oriented ML project under a two-phase structure.',
      'Phase 1: Project development and implementation.',
      'Phase 2: Research paper preparation and writing.',
      'Studying existing research papers to identify approaches before receiving the final problem statement.'
    ],
    k: ['Machine Learning', 'Python (planned)'],
    code: '',
    live: ''
  },
  {
    t: 'ArchiMind AI',
    s: 'Agentic AI Software Engineering Workbench',
    category: 'Academic & Research',
    status: 'Proposed project',
    c: '#D9778F',
    art: 'agentic',
    highlights: [
      'AI-powered system intended to convert software ideas into requirements, architecture, DB schemas, APIs and roadmaps.',
      'Proposed local AI models, RAG, OCR, tool-using agents and code generation.',
      'Enterprise-oriented on-premise architecture with data privacy and human approval.'
    ],
    k: ['Agentic AI', 'LLMs', 'RAG', 'Python', 'Docker', 'OCR'],
    code: '',
    live: ''
  },
  {
    t: 'Restora',
    s: 'AI Sleep Wellness Platform',
    category: 'Mobile Application',
    status: 'Development project',
    c: '#B8A9E8',
    art: 'sleep',
    highlights: [
      'Sleep wellness platform designed to help users understand and improve their sleep habits.',
      'Flutter-based mobile application with a structured onboarding and sleep-goal flow.',
      'Backend architecture using Node.js, Express and Supabase.',
      'Focuses on wellness support rather than medical diagnosis.'
    ],
    k: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'Supabase'],
    code: 'https://github.com/Dhanesh45/restora',
    live: ''
  },
  {
    t: 'Habit Tracker',
    s: 'Personal Productivity Application',
    category: 'Mobile Application',
    status: 'Working prototype',
    c: '#8CC49B',
    art: 'habits',
    highlights: [
      'Built a Flutter application to manage daily habits with create, update and delete flows.',
      'Home, Statistics, Add and Profile navigation.',
      'Implemented theme switching and reactive UI updates after CRUD operations.',
      'Practised scalable application structure and state management.'
    ],
    k: ['Flutter', 'Dart', 'Riverpod', 'GoRouter'],
    code: 'https://github.com/Rathisara/habit_tracker',
    live: ''
  },
  {
    t: 'NexArc RISE',
    s: 'Organizational Website',
    category: 'Web Development',
    status: 'Development / deployment',
    c: '#A8C3A0',
    art: 'web',
    highlights: [
      'Developing a website for an organization operating in Japan and India.',
      'Research, higher education, Japanese language and employment sections.',
      'Designing responsive pages and research project presentations.',
      'Frontend/backend repository management and deployment planning.'
    ],
    k: ['Next.js', 'React', 'JS / TS', 'Node.js / Express', 'Vercel'],
    code: '',
    live: 'https://nexarcrise.com'
  },
  {
    t: 'Sri Gajendra Vilas',
    s: 'Business Website and Online Store',
    category: 'Web Development',
    status: 'Development / deployment',
    c: '#E9A77A',
    art: 'store',
    highlights: [
      'Developing a digital presence for a traditional sweets and savouries business.',
      'Building a customer-facing website with plans for an online store.',
      'Frontend deployment through Vercel and backend hosting through Render.'
    ],
    k: ['Web Development', 'Vercel', 'Render'],
    code: '',
    live: 'https://gajendravilas.com'
  },
  {
    t: 'ContentPro',
    s: 'Brand Management & Corporate Portfolio Platform',
    category: 'Web Development',
    status: 'Internship · Deployed',
    c: '#87B4C9',
    art: 'web',
    highlights: [
      'Full-Stack Architecture: Engineered and deployed a responsive brand management agency web platform with a React frontend, RESTful FastAPI backend, and Supabase database integration.',
      'Dynamic Content & Inquiry Management: Built modular backend API routers and relational schemas to support real-time portfolio showcasing, service management, and automated client lead capture.',
      'UI/UX & Performance Optimization: Designed a clean, high-converting user interface with responsive breakpoints, optimized asset loading, and seamless client-server state synchronization.'
    ],
    k: ['React', 'FastAPI', 'Supabase', 'CSS'],
    code: '',
    live: 'https://thecontentpro.in'
  }
]
export const links = { github: 'https://github.com/Rathisara', linkedin: 'http://www.linkedin.com/in/rathisri-sargurunathan-2018sara', place: 'Tamil Nadu, India' }
export const contactPlaceholders = {
  name: 'Your name',
  email: 'you@example.com',
  subject: 'What would you like to discuss?',
  message: 'Tell me a little about what you have in mind...',
}
export const templates = [
  ['Project collaboration', 'Hi Rathisri, I’m {name}. I loved your projects and have an idea I’d like to collaborate on. Could we set up a quick chat? Thanks!'],
  ['Just saying hi', 'Hi Rathisri, I’m {name}. I just wanted to say hi and tell you I enjoyed your portfolio. Have a great day!']]
