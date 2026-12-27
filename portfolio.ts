import {
  GreetingsType,
  SEODataType,
  SocialLinksType,
  HeroDataType,
  ImpactMetricType,
  AboutDataType,
  JourneyMilestoneType,
  ProcessStepType,
  ExperienceType,
  CaseStudyType,
  SkillGroupType,
  CertificationType,
  ExploringItemType,
  ContactDataType,
  PersonalitySectionType,
  WritingCategoryType,
  ArticleType,
} from './types/sections';

// ═══════════════════════════════════════════════
// SITE CONFIG
// ═══════════════════════════════════════════════

export const greetings: GreetingsType = {
  name: 'Solaiman Hridoy',
  title: "Hi! I'm Solaiman",
  description:
    "I'm a data-driven Technical Product Manager at Bongo, with 4+ years of experience across data analytics and technical product management. I bridge the gap between data and product by leading analytics for revenue performance, subscriber metrics, and stakeholder dashboards, while owning product planning, writing feature stories, and collaborating with engineering, content, and business teams across Bongo's OTT, MCN, and Studio ecosystem to impact millions of users.",
  resumeLink:
    'https://www.canva.com/design/DAExkMYMIDw/L0ryYqGCOjf0AAYrdh_0Gg/view?utm_content=DAExkMYMIDw&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink',
};

export const socialLinks: SocialLinksType = {
  url: 'https://solaimanhridoy.com/',
  linkedin: 'https://www.linkedin.com/in/solaimanhridoy/',
  github: 'https://github.com/solaimanhridoy',
  instagram: 'https://www.instagram.com/solaiman_hridoy/',
  facebook: 'https://www.facebook.com/solaimanhrid0y',
  twitter: 'https://twitter.com/SolaimanHridoy1',
};

export const openSource = {
  githubUserName: 'solaimanhridoy',
};

// ═══════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════

export const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

// ═══════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════

export const heroData: HeroDataType = {
  eyebrow: 'TECHNICAL PRODUCT MANAGEMENT · DATA · AI',
  headline: 'I turn data and complex problems into better products.',
  subheadline:
    "I'm Solaiman Hridoy, a Technical Product Manager working at the intersection of product, data, technology, and AI to build systems and products that turn insights into measurable impact.",
  primaryCTA: { label: 'Explore My Work', href: '#case-studies' },
  secondaryCTA: {
    label: 'View Resume',
    href: 'https://www.canva.com/design/DAExkMYMIDw/L0ryYqGCOjf0AAYrdh_0Gg/view?utm_content=DAExkMYMIDw&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink',
  },
  credibilityLine: 'Product · Data · AI · OTT · Digital Media',
};

// ═══════════════════════════════════════════════
// IMPACT METRICS
// ═══════════════════════════════════════════════

export const impactMetrics: ImpactMetricType[] = [
  {
    value: '40',
    suffix: '%',
    label: 'Reduction in manual reporting operations',
  },
  {
    value: '35',
    suffix: '%',
    label: 'Improvement in team velocity',
  },
  {
    value: '25',
    suffix: '%',
    label: 'Faster feature-to-user alignment',
  },
  {
    value: 'Millions',
    suffix: '+',
    label: 'Users impacted across digital media ecosystems',
  },
];

// ═══════════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════════

export const aboutData: AboutDataType = {
  title: 'Product thinker. Data practitioner. Technical problem solver.',
  narrative: [
    'I started my career in Computer Science, writing code, building full-stack applications, and learning how software systems work from the inside. That technical background shaped how I think about products: structurally, realistically, and with a clear focus on what can actually be built.',
    'I then moved into data analytics at Bongo. Over three years, I focused on turning raw platform data into actionable insights by automating reporting pipelines, building dashboards for revenue and content performance, and working directly with leadership to translate numbers into business strategy across our OTT, MCN, and Studio ecosystems.',
    'That experience led naturally into product. Today, as a Technical Product Manager, I work where data meets product decisions. I write PRDs, facilitate sprint planning with engineering, drive cross-functional alignment, and make sure we are building the right things, not just building things right. Across every role, the goal has remained consistent: understand the problem clearly, ground the solution in data, and collaborate with teams to ship features that deliver real outcomes.',
  ],
  highlights: [
    {
      icon: '◆',
      title: 'Product & Data',
      desc: 'Bridging the gap between data insights and product decisions for millions of users',
    },
    {
      icon: '◆',
      title: 'Impact-Driven',
      desc: 'Optimizing platform features across OTT, MCN & Studio ecosystems at Bongo',
    },
    {
      icon: '◆',
      title: 'Cross-functional Leader',
      desc: 'Aligning engineering, content, and business teams around data-driven strategy',
    },
  ],
};

// ═══════════════════════════════════════════════
// JOURNEY
// ═══════════════════════════════════════════════

export const journeyMilestones: JourneyMilestoneType[] = [
  {
    year: '2021',
    title: 'CS Graduate & Full Stack Developer',
    description:
      'Graduated in Computer Science & Engineering from USTC. Built full-stack applications with Python, Django, Vue.js, and PostgreSQL at Rfera Technology.',
  },
  {
    year: '2022',
    title: 'Analytics Executive at Bongo',
    description:
      'Entered the world of data analytics. Automated reporting dashboards, analyzed cross-platform campaign data, and collaborated across teams.',
  },
  {
    year: '2023',
    title: 'Senior Analytics Executive',
    description:
      'Led analytics across revenue, content, and subscriber metrics. Automated pipelines with Python and R, cutting manual workload by 30%. Drove web analytics improvements.',
  },
  {
    year: '2025',
    title: 'Technical Product Manager',
    description:
      'Transitioned into product ownership. Leading product planning, engineering collaboration, sprint facilitation, and AI product strategy at Bongo.',
    isCurrent: true,
  },
  {
    year: '2026',
    title: 'Product, Data & AI',
    description:
      'Building at the intersection of product management, data analytics, and AI, with a focus on scalable systems and measurable outcomes.',
    isCurrent: true,
  },
];

// ═══════════════════════════════════════════════
// HOW I WORK
// ═══════════════════════════════════════════════

export const processSteps: ProcessStepType[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Business problem → user problem → data',
  },
  {
    number: '02',
    title: 'Frame',
    description: 'Hypotheses → requirements → success metrics',
  },
  {
    number: '03',
    title: 'Build',
    description: 'PRD → user stories → engineering collaboration',
  },
  {
    number: '04',
    title: 'Measure',
    description: 'Product analytics → KPIs → outcomes',
  },
  {
    number: '05',
    title: 'Iterate',
    description: 'Learn → prioritize → improve',
  },
];

// ═══════════════════════════════════════════════
// EXPERIENCE
// ═══════════════════════════════════════════════

export const experience: ExperienceType[] = [
  {
    role: 'Technical Product Manager',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'May 2025 – Present',
    desc: 'Product Management · Technical Strategy · Cross-functional Leadership · OTT Platform · AI Product Strategy · Agile · Scrum',
    isFeatured: true,
    descBullets: [
      'Drove full automation of dashboards, cutting manual ops by 40% and ensuring 24/7 availability',
      'Proposed and led Content ID standardization across platforms, achieving 85% match accuracy and 100% stakeholder adoption',
      'Owned data-to-product handoff for Mojo features, directly improving feature-to-user alignment and delivery time by 25%',
      'Facilitated grooming and planning with engineering, product, and ops, improving team velocity by 35%',
      'Mentored junior analysts and bridged team gaps, raising output quality and onboarding speed by 50%',
      'Successfully transitioned into product ownership through applied AI product strategy and execution',
    ],
  },
  {
    role: 'Senior Analytics Executive',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'Feb 2023 – Apr 2025',
    desc: 'Data Analytics · SQL · Python · R · Dashboards · Google Analytics · Looker Studio · Tableau · Web Analytics',
    descBullets: [
      'Automated monthly and weekly content reports and dashboards, reducing reporting time by 40% and saving the team 20 hours per week.',
      'Generated comprehensive reports summarizing campaign data and key insights using SQL query, leading to a 25% increase in campaign optimization efficiency and a 15% boost in client satisfaction.',
      'Utilized Python programming and R script for data automation, resulting in a 30% reduction in manual workload and increased report accuracy.',
      'Conducted in-depth web analytics and leveraged Google Analytics to drive a 15% increase in website traffic, leading to a 10% rise in online sales conversions.',
    ],
  },
  {
    role: 'Analytics Executive',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'Feb 2022 – Jan 2023',
    desc: 'SQL · Google Data Studio · Data Collection · Data Analysis · Campaign Analytics · Cross-functional Collaboration',
    descBullets: [
      'Automated monthly and weekly content reports and dashboards, streamlining reporting processes and saving the team valuable time.',
      'Generated comprehensive reports summarizing campaign data and key insights, enabling quick identification of improvement areas.',
      'Collaborated with cross-functional teams to collect, analyze, and interpret data from multiple platforms, resulting in actionable recommendations and improved campaign performance.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'Upskill',
    companyLogo: '/img/icons/common/upskill.jpeg',
    date: 'Dec 2021 – Jan 2022',
    desc: 'Data Analysis · Data Visualization · Google Analytics · Microsoft Excel · Google Sheets · Tableau',
    descBullets: [
      'Conducted comprehensive analysis of EdTech project datasets, involving data collection, management, and cleanup, resulting in a 20% improvement in data accuracy.',
      'Leveraged statistical data analysis and data visualization to create insightful reports, enabling the core team to make data-driven decisions that contributed to a 10% increase in user engagement.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Rfera Technology',
    companyLogo: '/img/icons/common/rfera.jpeg',
    date: 'Mar 2021 – Jun 2021',
    desc: 'Python · Django · Vue.js · PostgreSQL · REST APIs · IoT · Postman',
    descBullets: [
      'Writing the source code and documentation for an IOT-based project using Python, Django, and Vue.js.',
      'Testing API with Postman',
      "Aligning with the company's core values and other disciplines by teamwork.",
    ],
  },
];

// ═══════════════════════════════════════════════
// CASE STUDIES
// ═══════════════════════════════════════════════

export const caseStudies: CaseStudyType[] = [
  {
    id: 'analytics-automation',
    number: '01',
    title: 'Analytics Reporting Automation',
    category: 'Data · Automation · Product Operations',
    problem:
      'Monthly and weekly reporting at Bongo required significant manual effort. Pulling data from multiple platforms, formatting dashboards, and distributing reports consumed 20+ hours per week across the analytics team.',
    context:
      'As the platform scaled across OTT, MCN, and Studio ecosystems, the volume of stakeholder-facing reports grew faster than the team. Manual processes became a bottleneck for timely decision-making.',
    role: 'Led the automation initiative end-to-end: identified bottlenecks, designed automation workflows, wrote Python and R scripts for data pipelines, and built self-updating dashboards in Looker Studio.',
    approach: [
      'Audited existing reporting workflows to identify repetitive manual tasks',
      'Designed automated data pipelines using Python and R',
      'Built self-refreshing dashboards in Looker Studio connected to live data sources',
      'Created standardized report templates to ensure consistency',
      'Rolled out automation incrementally, training team members on the new system',
    ],
    tools: [
      'Python',
      'R',
      'SQL',
      'Looker Studio',
      'Google Sheets API',
      'PostgreSQL',
    ],
    outcome:
      'Reduced manual reporting effort by 40%, saving the team approximately 20 hours per week. Dashboards became available 24/7 with real-time data, enabling faster stakeholder decisions.',
    impactMetric: {
      value: '40%',
      label: 'Reduction in manual reporting effort',
    },
    lessons: [
      'Automation is most effective when you standardize the process before automating it.',
      'Stakeholder buy-in comes from showing time savings in the first week, not promising them.',
      'Self-serve dashboards reduce ad-hoc reporting requests significantly.',
    ],
  },
  {
    id: 'content-id-standardization',
    number: '02',
    title: 'Content ID Standardization',
    category: 'Data Product · Platform · Standardization',
    problem:
      "Content across Bongo's platforms (OTT, YouTube, Facebook) lacked a unified identification system. The same piece of content had different IDs on different platforms, making cross-platform analytics unreliable.",
    context:
      'Without standardized Content IDs, teams could not accurately track content performance across platforms, leading to fragmented insights and conflicting reports to stakeholders.',
    role: 'Proposed the Content ID standardization project, designed the matching logic, coordinated with engineering and content teams, and drove 100% stakeholder adoption.',
    approach: [
      'Mapped content catalogues across all platforms to identify naming inconsistencies',
      'Designed a standardized Content ID schema that could work across OTT, YouTube, and Facebook',
      'Built matching algorithms to reconcile existing content with the new ID system',
      'Worked with engineering to integrate the standard into platform databases',
      'Presented the system to stakeholders and iterated based on feedback',
    ],
    tools: ['SQL', 'Python', 'PostgreSQL', 'Looker Studio', 'Google Sheets'],
    outcome:
      'Achieved 85% match accuracy across platforms and 100% stakeholder adoption. Cross-platform analytics became reliable for the first time, enabling unified content performance reporting.',
    impactMetric: { value: '85%', label: 'Match accuracy, 100% adoption' },
    lessons: [
      'Data standardization is a product problem, not just a technical one. You need active buy-in from every team that touches the data.',
      'Starting with the highest-traffic content first builds momentum and demonstrates value quickly.',
    ],
  },
  {
    id: 'mojo-product',
    number: '03',
    title: 'Mojo Product Work',
    category: 'Product Management · OTT · Data',
    problem:
      'Mojo features at Bongo needed a structured product development process to translate business requirements into clear technical specifications, ensuring smooth handoff between data insights, product requirements, and engineering execution.',
    context:
      'As Bongo expanded its product portfolio, the gap between what stakeholders wanted and what engineering built was growing. Feature delivery was slower than needed, and alignment across teams was inconsistent.',
    role: 'Owned the data-to-product handoff for Mojo features. Wrote PRDs, defined user stories, facilitated grooming sessions, and worked directly with engineering to ensure accurate implementation.',
    approach: [
      'Gathered requirements from stakeholders and translated business needs into product specifications',
      'Wrote detailed PRDs and user stories with clear acceptance criteria',
      'Facilitated grooming and sprint planning sessions with engineering and QA',
      'Created data-backed prioritization frameworks for feature decisions',
      'Monitored feature rollout metrics to validate product decisions',
    ],
    tools: [
      'Jira',
      'Confluence',
      'SQL',
      'Looker Studio',
      'Google Analytics 4',
      'Figma',
    ],
    outcome:
      'Improved feature-to-user alignment and delivery time by 25%. Team velocity increased by 35% through structured grooming and planning processes.',
    impactMetric: { value: '25%', label: 'Faster feature delivery' },
    lessons: [
      'Clear acceptance criteria in user stories eliminates most back-and-forth during development.',
      'Data-backed prioritization makes stakeholder alignment faster because you argue with evidence, not opinions.',
      'Regular grooming sessions are the single highest-ROI process investment for product teams.',
    ],
  },
  {
    id: 'salahuddin-ayyubi',
    number: '04',
    title: 'Salahuddin Ayyubi Website',
    category: 'AI-assisted Development · Product · Web',
    problem:
      'A promotional website was needed before a scheduled press/event deadline for the "Salahuddin Ayyubi" project. Traditional development timelines would not meet the deadline.',
    context:
      'The project required rapid execution, compressing a complete website design and development cycle into hours instead of days. This demanded a combination of product thinking, clear design direction, and effective use of modern AI tools.',
    role: 'Led the entire project from Figma design to deployment, using AI-assisted development with Claude Code and prompt engineering to achieve a full website build in approximately 3 hours.',
    approach: [
      'Created the visual design in Figma, establishing layout, typography, and brand identity',
      'Used Claude Code and structured prompt engineering to accelerate development',
      'Iteratively refined the output through targeted prompts and manual adjustments',
      'Tested across devices and browsers before deployment',
      'Deployed before the required press/event deadline',
    ],
    tools: [
      'Figma',
      'Claude Code',
      'Prompt Engineering',
      'HTML/CSS/JS',
      'Vercel',
    ],
    outcome:
      'Delivered a complete, responsive promotional website in approximately 3 hours, well before the event deadline, demonstrating the viability of AI-assisted product execution for rapid prototyping and deployment.',
    impactMetric: { value: '~3hrs', label: 'Design to deployment' },
    lessons: [
      'AI-assisted development is most powerful when the human brings clear product vision and design direction.',
      'Prompt engineering is a product skill: structuring effective prompts is essentially writing clear micro-specifications.',
    ],
  },
  {
    id: 'customer-segmentation',
    number: '05',
    title: 'Customer Segmentation & Analytics',
    category: 'Data Science · Customer Analytics',
    problem:
      'Understanding user behavior and creating meaningful audience segments was critical for content strategy and marketing decisions, but the team lacked a structured segmentation framework.',
    context:
      'With millions of users across digital media platforms, a one-size-fits-all approach to content and marketing was leaving value on the table. Different user segments had different content preferences and engagement patterns.',
    role: 'Designed and executed customer segmentation analysis using statistical methods and data visualization, translating complex datasets into actionable business segments.',
    approach: [
      'Collected and cleaned user behavior data from multiple platform sources',
      'Applied statistical analysis and segmentation methodologies',
      'Created cohort analyses across OTT, Facebook, and YouTube platforms',
      'Built visualization dashboards to make segments interpretable for non-technical stakeholders',
      'Presented findings with specific content and marketing recommendations for each segment',
    ],
    tools: [
      'Python',
      'R',
      'SQL',
      'Tableau',
      'Looker Studio',
      'Google Analytics',
    ],
    outcome:
      'Delivered actionable user segments that informed content strategy and marketing campaigns. Cohort analysis provided ongoing visibility into user retention and engagement patterns across platforms.',
    impactMetric: { value: 'Multi-platform', label: 'Segmentation framework' },
    lessons: [
      'The best segmentation is the one that non-technical stakeholders can actually use to make decisions.',
      'Visualizations that tell a story drive action; tables of numbers get ignored.',
    ],
  },
];

// ═══════════════════════════════════════════════
// SKILLS
// ═══════════════════════════════════════════════

export const skillGroups: SkillGroupType[] = [
  {
    category: 'Product',
    skills: [
      'Product Strategy',
      'Product Discovery',
      'PRD & User Stories',
      'Roadmapping',
      'Agile / Scrum',
      'Stakeholder Management',
      'Cross-functional Leadership',
    ],
  },
  {
    category: 'Data',
    skills: [
      'SQL',
      'Python',
      'R',
      'PostgreSQL',
      'BigQuery',
      'Tableau',
      'Looker Studio',
      'GA4',
      'Excel / Google Sheets',
    ],
  },
  {
    category: 'AI & Technology',
    skills: [
      'AI Product Strategy',
      'Prompt Engineering',
      'AI-assisted Development',
      'APIs',
      'GitHub',
      'Automation',
    ],
  },
  {
    category: 'Domain',
    skills: [
      'OTT',
      'Digital Media',
      'Subscription Products',
      'Content Analytics',
      'Revenue Analytics',
      'Audience Analytics',
    ],
  },
];

// ═══════════════════════════════════════════════
// CERTIFICATIONS
// ═══════════════════════════════════════════════

export const certifications: CertificationType[] = [
  {
    name: 'IBM AI Product Manager Specialization',
    issuer: 'Coursera',
    date: 'Aug 2025',
    credentialId: '1MFL3XM0DBNN',
    link: '',
  },
  {
    name: 'Product Management Essentials',
    issuer: 'Coursera',
    date: 'Aug 2025',
    credentialId: '',
    link: '',
  },
  {
    name: 'Product Management: An Introduction',
    issuer: 'IBM',
    date: 'Aug 2025',
    credentialId: 'NIK5DXXC55EE',
    link: '',
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    date: 'Dec 2021',
    credentialId: 'GDZJX37YJV5P',
    link: '',
  },
  {
    name: 'Problem Solving (Basic) Certificate',
    issuer: 'HackerRank',
    date: '',
    credentialId: '3c91b9e17b6b',
    link: '',
  },
  {
    name: 'ICPC Regional Dhaka Participant',
    issuer: 'ICPC',
    date: 'Nov 2018',
    credentialId: '4RZA66VGPVGT',
    link: '',
  },
];

// ═══════════════════════════════════════════════
// CURRENTLY EXPLORING
// ═══════════════════════════════════════════════

export const exploringItems: ExploringItemType[] = [
  { label: 'AI Product Management' },
  { label: 'AI-assisted product development' },
  { label: 'Product analytics' },
  { label: 'Data-driven personalization' },
  { label: 'OTT & digital media products' },
  { label: 'Analytics automation' },
  { label: 'Building independent products' },
];

// ═══════════════════════════════════════════════
// WRITING CATEGORIES
// ═══════════════════════════════════════════════

// The Writing section stays hidden until this list has an article, e.g.
// { title: 'My first post', href: 'https://…', date: 'Jan 2027' }
export const articles: ArticleType[] = [];

export const writingCategories: WritingCategoryType[] = [
  { label: 'Product Management' },
  { label: 'Data Analytics' },
  { label: 'AI' },
  { label: 'OTT / Digital Media' },
  { label: 'Career & Learning' },
];

// ═══════════════════════════════════════════════
// PERSONALITY
// ═══════════════════════════════════════════════

export const personalitySection: PersonalitySectionType = {
  title: 'Beyond the dashboard',
  text: 'I enjoy music, travel, movies, technology and exploring new ideas. I believe the best product thinking comes from staying curious about the world outside of work.',
};

// ═══════════════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════════════

export const contactData: ContactDataType = {
  headline: 'Have a problem worth solving?',
  supporting:
    "Whether you're building a product, working with complex data, or exploring what AI can make possible, I'd love to connect.",
  links: [
    {
      label: 'Email Me',
      href: 'mailto:solaimanhridoy@gmail.com',
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/solaimanhridoy/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/solaimanhridoy',
      icon: 'github',
    },
  ],
};

// ═══════════════════════════════════════════════
// SEO
// ═══════════════════════════════════════════════

export const seoData: SEODataType = {
  title: 'Solaiman Hridoy | Technical Product Manager × Data & AI',
  description:
    'Technical Product Manager at Bongo with 4+ years of experience in data analytics and product management. Specializing in OTT platform optimization, data-driven product strategy, AI product thinking, and cross-functional leadership.',
  author: 'Solaiman Hridoy',
  image: 'https://avatars3.githubusercontent.com/u/59178380?v=4',
  url: 'https://solaimanhridoy.com',
  keywords: [
    'Solaiman Hridoy',
    'Technical Product Manager',
    'Technical Product Manager Bangladesh',
    'Product Manager Data Analytics',
    'Data Product Manager',
    'AI Product Manager',
    'OTT Product Manager',
    'Bongo Product Manager',
    'Data Analytics',
    'Product Management',
  ],
};

// ═══════════════════════════════════════════════
// LEGACY EXPORTS (backward compatibility)
// ═══════════════════════════════════════════════

export const contact = {};
export const showContactUs: boolean = false;
