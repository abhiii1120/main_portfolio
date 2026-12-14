export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
  },
];

export const myProjects = [
  {
    title: 'Auren - AI Web App Builder & Cloud IDE',
    desc: 'Built a microservices platform where an AI agent (LangChain, Gemini) creates and edits Next.js apps from natural-language prompts.',
    subdesc:
      'Provisioned an isolated Kubernetes pod per project with a browser code editor, live preview, and AWS S3 file sync. Added Redis-based cleanup of idle pods and RabbitMQ messaging between services; deployed on AWS EKS and CloudFront.',
    href: 'https://github.com',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 3,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Cove - Full-Stack AI Chat Assistant',
    desc: 'Built an AI chat app with streaming responses (SSE), live web search (Tavily), long-term user memory, and document RAG for PDF and text uploads with cited answers.',
    subdesc:
      'Added text-to-image, image-to-image, and PDF generation with downloads, secured with Google OAuth, JWT refresh-token rotation, and rate limiting. Deployed on AWS using ECS, ECR, and CloudFront.',
    href: 'https://github.com',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 3,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.0225 : isMobile ? 0.025 : 0.035,
    deskPosition: isMobile ? [0.175, -1.75, -1.5] : [0.35, -2.75, -1.5],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [8, -5, 0] : [2.1, -1.1, 2.5],
    reactLogoPosition: isSmall ? [5, 4, 0] : isMobile ? [1.3, 4, 0] : isTablet ? [5, 4, 0] : [2.1, 1.1, 2.5],
    ringPosition: isSmall ? [-2.5, 2.5, 0] : isMobile ? [-3.5, 2.5, 0] : isTablet ? [-6, 4, -2] : [-9.5, 5.5, -5.9],
    targetPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-9.5, -6.3, -5.9],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Comflex Tech, Thane',
    pos: 'Software Developer',
    duration: 'Apr 2025 - Mar 2026',
    title:
      'Designed UI/UX in Figma for 2 web platforms (including a building management system for a Singapore-based client) and built 20+ components in React across 3 company projects. Designed and developed the frontend for an import-export management portal featuring 6-7 multi-step forms (20 to 90 fields each).',
    icon: '/assets/react.svg',
    animation: 'idle',
  },
  {
    id: 2,
    name: 'Comflex Tech, Thane',
    pos: 'Internship Trainee',
    duration: 'Apr 2024 - Jun 2024',
    title:
      'Developed a Python application for bidirectional JSON-Excel conversion to streamline data workflows, created a responsive doctor website UI with modern component architecture, and designed a dynamic website using HTML and Tailwind CSS.',
    icon: '/assets/tailwindcss.png',
    animation: 'idle',
  },
  {
    id: 3,
    name: 'Pillai College, Panvel',
    pos: 'B.Sc. in Computer Science (CGPA: 9.07/10)',
    duration: '2022 - 2025',
    title:
      'Completed Bachelor of Science in Computer Science with a 9.07/10 CGPA, alongside certifications in React.js Development (Udemy) and Web Development + DSA (Sheryians Coding School, 200+ LeetCode problems).',
    icon: '/assets/figma.svg',
    animation: 'idle',
  },
];