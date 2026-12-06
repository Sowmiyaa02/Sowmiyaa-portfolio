export interface SkillGroup {
  id: string;
  category: 'frontend' | 'backend' | 'marketing' | 'programming';
  title: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  brandSubtitle: string;
  imageSrc: string;
  imageFit: 'cover' | 'contain';
  url?: string;
  domainLabel: string;
  category: 'client' | 'platform' | 'creative';
  role: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface CoreServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface CreativeServiceItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  tools: string[];
}

export const PROFILE = {
  name: 'Sowmiyaa.E',
  fullName: 'Sowmiyaa E.',
  phone: '+91 9500282415',
  phoneHref: 'tel:+919500282415',
  email: 'eswomiyaa@gmail.com',
  instagramHandle: '@sowmiyaa__mithra',
  instagramUrl: 'https://instagram.com/sowmiyaa__mithra',
  portfolioUrl: 'https://sowmiyaa-portfolio.lovable.app',
  companyName: 'SoRa Innovative Solution',
  companyUrl: 'https://sorainnovativesolution.in',
  githubHandle: 'Sowmiyaa02',
  githubUrl: 'https://github.com/Sowmiyaa02',
  rolesLine:
    'MERN Stack · Web Developer · Digital Marketer · Co-Founder, SoRa Innovative Solution',
  heroSubtitle: 'MERN Stack · Web Developer · Digital Marketer',
  heroLead:
    'I build modern, responsive, and scalable web applications as a MERN Stack & Web Developer while driving measurable growth as a Digital Marketer. Graduate in Computer Science Engineering and Co-Founder of SoRa Innovative Solution.',
  aboutSummary:
    'I am Sowmiyaa E., a Computer Science Engineering graduate working across MERN Stack development, Web Development, and Digital Marketing. I specialize in creating responsive websites, user-friendly UI/UX interfaces, and AI-powered digital solutions.',
  aboutLeadership:
    'As Co-Founder of SoRa Innovative Solution, I combine MERN Stack engineering, modern Web Development, and full-funnel Digital Marketing—including SEO, Google & Meta Ads, branding, and content creation—to help businesses grow online.',
  careerObjective:
    'To grow as a MERN Stack Developer, Web Developer, and Digital Marketer by building innovative web applications and modern digital solutions while combining technical knowledge, creativity, and digital marketing skills.',
  photos: {
    heroPortrait: '/assets/aistudio/WhatsApp_Image_2026-07-15_at_11.59.11_PM_3023351e.jpeg',
    aboutPortrait: '/assets/aistudio/WhatsApp_Image_2026-07-15_at_11.59.11_PM__1__59303212.jpeg',
  },
  heroStats: [
    { value: '09+', label: 'Projects' },
    { value: 'MERN', label: 'Stack & Web Dev' },
    { value: '100%', label: 'Client Focus' },
  ],
  aboutStats: [
    { value: 'MERN', label: 'Stack Developer' },
    { value: 'Web Dev', label: 'Responsive UI' },
    { value: 'Digital', label: 'Marketer' },
  ],
};

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'website-dev',
    title: 'Website Development',
    description: 'Responsive business websites with modern UI built for credibility and speed.',
  },
  {
    id: 'frontend-dev',
    title: 'Front-End Development',
    description: 'Interactive interfaces using HTML, CSS, JavaScript, React.js, and Tailwind CSS.',
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Development',
    description: 'Complete web applications using Node.js, Express.js, PHP, MySQL, and MongoDB.',
  },
  {
    id: 'landing-design',
    title: 'UI/UX & Landing Design',
    description: 'High-converting user interfaces and prototypes crafted in Figma and Photoshop.',
  },
  {
    id: 'seo-ads',
    title: 'SEO, Google & Meta Ads',
    description: 'Search optimization and targeted paid campaigns focused on measurable leads.',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Web Design',
    description: 'Clean layouts optimized seamlessly across desktop, tablet, and mobile screens.',
  },
  {
    id: 'ai-solutions',
    title: 'AI-Powered Solutions',
    description: 'Modern digital workflows leveraging Google AI Studio and practical AI tooling.',
  },
  {
    id: 'branding-growth',
    title: 'Branding & Maintenance',
    description: 'Consistent visual identity, technical updates, and performance optimization.',
  },
];

export const CREATIVE_SERVICES: CreativeServiceItem[] = [
  {
    id: 'content-creator',
    title: 'Content Creation & Video Editing',
    description:
      'Creating engaging digital content, promotional materials, video edits, and social media assets tailored for brands and businesses.',
    imageSrc: '/assets/lovable/service-content-CUKbKiOs.jpg',
    tools: ['Content Creation', 'Video Editing', 'Social Media Content', 'Visual Storytelling'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Paid Growth',
    description:
      'Providing digital marketing services to promote businesses, products, and services across search and social platforms.',
    imageSrc: '/assets/lovable/service-marketing-BiSeRNe3.jpg',
    tools: ['SEO', 'Google Ads', 'Meta Ads', 'Digital Campaigns'],
  },
  {
    id: 'graphic-design',
    title: 'UI/UX & Graphic Designing',
    description:
      'Crafting user interfaces, posters, promotional designs, social creatives, and cohesive brand materials.',
    imageSrc: '/assets/lovable/service-graphic-C-I-8Djz.jpg',
    tools: ['Figma', 'Canva', 'Photoshop', 'UI/UX Design'],
  },
  {
    id: 'social-branding',
    title: 'Social Media Branding',
    description:
      'Developing a consistent social media identity and visual presence for businesses through creative posts and brand strategy.',
    imageSrc: '/assets/lovable/service-branding-DN9GLpoU.jpg',
    tools: ['Brand Identity', 'Social Media Marketing', 'Visual Branding', 'Strategy'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sora-innovative-solution',
    index: '01',
    title: 'SoRa Innovative Solution – Business Website',
    brandSubtitle: 'Co-Founder & Developer · Digital Solutions Agency',
    imageSrc: '/assets/lovable/project-sora-B2BxBYnF.jpg',
    imageFit: 'cover',
    url: 'https://sorainnovativesolution.in',
    domainLabel: 'sorainnovativesolution.in',
    category: 'client',
    role: 'Co-Founder & Developer',
    tagline: 'Business website for web development, digital marketing, and branding solutions.',
    description:
      'Business website showcasing web development, digital marketing, branding, and digital services for growing businesses.',
    deliverables: [
      'Responsive agency architecture and service showcase',
      'Brand positioning, conversion funnels, and SEO structure',
      'Client consultation workflows and service discovery pages',
    ],
    stack: ['Web Development', 'UI/UX Design', 'Responsive Design', 'SEO', 'Branding'],
  },
  {
    id: 'skyfly-international',
    index: '02',
    title: 'Skyfly International Pvt. Ltd. – Company Website',
    brandSubtitle: 'Visa & Immigration Consultancy',
    imageSrc: '/assets/lovable/project-skyfly-CaNEpZcF.jpg',
    imageFit: 'cover',
    url: 'https://www.skyflyintl.com',
    domainLabel: 'skyflyintl.com',
    category: 'client',
    role: 'Web Developer',
    tagline: 'Visa and immigration website focused on Study, Work, and Tourist visas.',
    description:
      'Visa and immigration services website focused on Study Visa, Work Visa, Tourist Visa, and international consultation pathways.',
    deliverables: [
      'Structured visa & immigration service navigation',
      'Clear consultation and inquiry pathways for applicants',
      'High-contrast corporate visual presentation',
    ],
    stack: ['Web Development', 'UI/UX Design', 'Responsive Design', 'JavaScript', 'GitHub'],
  },
  {
    id: 'vy-enterprises',
    index: '03',
    title: 'VY Enterprises – Business Website',
    brandSubtitle: 'Eco-Friendly Disposable Products',
    imageSrc: '/assets/lovable/project-vy-CTZtZZ3j.jpg',
    imageFit: 'cover',
    url: 'https://www.vyenterprises.in',
    domainLabel: 'vyenterprises.in',
    category: 'client',
    role: 'Web Developer',
    tagline: 'Business website showcasing eco-friendly disposable products.',
    description:
      'Business website showcasing eco-friendly disposable products including plates, cups, and sustainable packaging lines.',
    deliverables: [
      'Product line showcasing sustainable materials and specifications',
      'Clean B2B inquiry flow and distributor contact structure',
      'Fast-loading mobile-first product browsing',
    ],
    stack: ['Web Development', 'UI Design', 'Responsive Design', 'Product Presentation'],
  },
  {
    id: 'pr-gnanaraja-export',
    index: '04',
    title: 'PR GNANARAJA EXPORT – Business Website',
    brandSubtitle: 'Coconut-Based Products & Global Export',
    imageSrc: '/assets/brands/prgnanaraja-logo.png',
    imageFit: 'contain',
    url: 'https://www.prgnanaraja.com',
    domainLabel: 'prgnanaraja.com',
    category: 'client',
    role: 'Web Developer',
    tagline: 'International export showcase for coconut-based products and production.',
    description:
      'Business website showcasing coconut-based products, production capacity, quality standards, and export services.',
    deliverables: [
      'Product catalog presentation for international B2B buyers',
      'Production workflow overview and export inquiry touchpoints',
      'Mobile-responsive layout optimized for global search visibility',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive Web', 'SEO'],
  },
  {
    id: 'blush-theory-art',
    index: '05',
    title: 'Blush Theory Art – Creative & Digital Gift Website',
    brandSubtitle: 'Personalized Art & Digital Gifting',
    imageSrc: '/assets/lovable/project-blush-MGSkc_bi.jpg',
    imageFit: 'cover',
    url: 'https://blush-theory-art-studio.lovable.app',
    domainLabel: 'blush-theory-art-studio.lovable.app',
    category: 'creative',
    role: 'Web Developer & Designer',
    tagline: 'Creative art and personalized digital gifting website.',
    description:
      'Creative art and personalized digital gifting website featuring custom paintings, photos, videos, and interactive gift experiences.',
    deliverables: [
      'Editorial art gallery and bespoke gifting showcase',
      'Custom visual identity and cohesive color direction',
      'Customer inquiry flow for personalized commissions',
    ],
    stack: ['Creative Web Design', 'UI/UX Design', 'Interactive Design', 'Digital Gifting'],
  },
  {
    id: 'skyfly-india',
    index: '06',
    title: 'Skyfly India – Visa & Immigration Website',
    brandSubtitle: 'International Opportunities & Advisory',
    imageSrc: '/assets/lovable/project-skyflyindia-Cuo_TF7R.jpg',
    imageFit: 'cover',
    url: 'https://india-skyfly-lovable.app',
    domainLabel: 'india-skyfly-lovable.app',
    category: 'client',
    role: 'Web Developer',
    tagline: 'Visa and immigration services portal for international opportunities.',
    description:
      'Visa and immigration services website focused on global study, travel, and overseas career opportunities.',
    deliverables: [
      'Streamlined destination overview and eligibility sections',
      'Applicant-focused UI/UX with responsive mobile layout',
      'Lead capture and direct consultation scheduling',
    ],
    stack: ['Web Development', 'UI/UX Design', 'Responsive Design', 'Tailwind CSS'],
  },
  {
    id: 'rathi-portfolio',
    index: '07',
    title: 'Rathi Portfolio – Personal Portfolio Website',
    brandSubtitle: 'Interactive Personal Brand Showcase',
    imageSrc: '/assets/lovable/project-portfolio-Bf2HyiU1.jpg',
    imageFit: 'cover',
    url: 'https://rathi-portfolio.lovable.app',
    domainLabel: 'rathi-portfolio.lovable.app',
    category: 'creative',
    role: 'Web Developer & UI Designer',
    tagline: 'Personalized portfolio website showcasing profile, projects, and skills.',
    description:
      'Personal portfolio website created to showcase individual profile, skills, projects, and direct recruiter contact.',
    deliverables: [
      'Custom typography and section pacing for personal branding',
      'Responsive project and biography layout',
      'Direct contact and social linking architecture',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Figma', 'Responsive Design'],
  },
  {
    id: 'car-navigation-platform',
    index: '08',
    title: 'Car Navigation Platform',
    brandSubtitle: 'Web-Based Navigation Project',
    imageSrc: '/assets/lovable/project-car-df0_X8lR.jpg',
    imageFit: 'cover',
    domainLabel: 'Web Navigation Application',
    category: 'platform',
    role: 'Full Stack Developer',
    tagline: 'Interactive web-based navigation and route assistance platform.',
    description:
      'Web-based navigation project built to deliver route exploration, structured interface controls, and driver-friendly clarity.',
    deliverables: [
      'Interactive web navigation interface and state controls',
      'Route planning UI components with high-contrast legibility',
      'Structured JavaScript application architecture',
    ],
    stack: ['JavaScript', 'React.js', 'HTML', 'CSS', 'UI/UX Design'],
  },
  {
    id: 'institute-advertisement-website',
    index: '09',
    title: 'Institute Advertisement Website',
    brandSubtitle: 'Educational Institute Promotional Site',
    imageSrc: '/assets/lovable/project-institute-LurjYtml.jpg',
    imageFit: 'cover',
    domainLabel: 'Educational Promo Website',
    category: 'creative',
    role: 'Web Developer & Digital Strategist',
    tagline: 'Promotional website built for educational admissions and outreach.',
    description:
      'Educational institute promotional website presenting academic programs, highlights, and student inquiry funnels.',
    deliverables: [
      'Program highlights and student admission conversion layout',
      'Campaign-ready landing pages aligned with Meta & Google Ads',
      'Responsive cross-device experience for prospective students',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap', 'SEO', 'Content Creation'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'frontend',
    title: 'Frontend Development',
    summary: 'Responsive layouts, component architecture, and accessible browser interfaces.',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    category: 'backend',
    title: 'Backend Development',
    summary: 'RESTful server architecture, routing, and server-rendered application logic.',
    items: ['Node.js', 'Express.js', 'PHP'],
  },
  {
    id: 'database',
    category: 'backend',
    title: 'Databases',
    summary: 'Structured relational schemas and flexible document data modeling.',
    items: ['MySQL', 'MongoDB'],
  },
  {
    id: 'programming',
    category: 'programming',
    title: 'Programming Languages',
    summary: 'Core algorithmic problem solving and object-oriented fundamentals.',
    items: ['Python Basics', 'Java Basics', 'C', 'C++'],
  },
  {
    id: 'design',
    category: 'frontend',
    title: 'UI/UX & Design',
    summary: 'Wireframing, brand systems, visual assets, and intuitive user journeys.',
    items: ['UI/UX Design', 'Figma', 'Canva', 'Photoshop'],
  },
  {
    id: 'marketing',
    category: 'marketing',
    title: 'Digital Marketing',
    summary: 'Search visibility, paid acquisition campaigns, and multimedia storytelling.',
    items: [
      'SEO',
      'Google Ads',
      'Meta Ads',
      'Social Media Marketing',
      'Content Creation',
      'Branding',
      'Video Editing',
    ],
  },
  {
    id: 'tools',
    category: 'programming',
    title: 'Tools, Cloud & AI',
    summary: 'Version control, cloud deployment pipelines, and AI-assisted development.',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Docker',
      'Vercel',
      'Netlify',
      'AWS Basics',
      'Google AI Studio',
      'AI Tools',
    ],
  },
];
