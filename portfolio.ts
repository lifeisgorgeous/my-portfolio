import {
  ArticleType,
  CareerDataType,
  CaseStudyType,
  CertificationType,
  ContactDataType,
  ExperienceType,
  GreetingsType,
  HeroDataType,
  IdMergeType,
  PersonalitySectionType,
  ProcessStepType,
  SEODataType,
  SkillGroupType,
  SocialLinksType,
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
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

// ═══════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════

export const heroData: HeroDataType = {
  headline: "I gave Bongo's shows one ID across OTT, YouTube and Facebook",
  intro:
    "I'm Solaiman Hridoy, Technical Product Manager at the streaming platform Bongo. Every platform numbered the same show differently, so nobody could trust a cross-platform report. I proposed one ID, designed the matching logic and got every stakeholder using it.",
  primaryCTA: {
    label: 'See how it worked',
    href: '#content-id-standardization',
  },
  secondaryCTA: {
    label: 'View resume',
    href: 'https://www.canva.com/design/DAExkMYMIDw/L0ryYqGCOjf0AAYrdh_0Gg/view?utm_content=DAExkMYMIDw&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink',
  },
};

// The hero picture. These IDs are made up to show the idea.
export const idMergeData: IdMergeType = {
  before: [
    { platform: 'OTT', id: 'BN-20417' },
    { platform: 'YouTube', id: 'xQ7_kd2Lw' },
    { platform: 'Facebook', id: '884013' },
  ],
  after: 'SHOW-0417',
  caption: 'Example IDs. The real matching reached 97% accuracy.',
};

// ═══════════════════════════════════════════════
// HOW I WORK
// ═══════════════════════════════════════════════

export const processSteps: ProcessStepType[] = [
  { title: 'Understand', description: 'Business problem, user problem, data' },
  { title: 'Frame', description: 'Hypotheses, requirements, success metrics' },
  { title: 'Build', description: 'PRD, user stories, work with engineering' },
  { title: 'Measure', description: 'Product analytics, KPIs, outcomes' },
  { title: 'Iterate', description: 'Learn, prioritize, improve' },
];

// ═══════════════════════════════════════════════
// CAREER
// ═══════════════════════════════════════════════

export const careerData: CareerDataType = {
  title: 'From writing code to deciding what gets built',
  intro: [
    'I graduated in Computer Science and Engineering from USTC in 2021 and started out building full-stack applications. Then I spent three years in analytics at Bongo, turning platform data into decisions with leadership.',
    'Today I write the PRDs, plan sprints with engineering and check the results against the data, for products used by millions of people.',
  ],
};

// start and end are 'YYYY-MM' and set where each role sits on the time grid.
// Leave end out for the current role.
export const experience: ExperienceType[] = [
  {
    role: 'Technical Product Manager',
    company: 'Bongo',
    date: 'May 2025 – Present',
    start: '2025-05',
    descBullets: [
      'Drove full automation of dashboards, cutting manual ops by 40% and ensuring 24/7 availability',
      'Proposed and led Content ID standardization across platforms, achieving 97% match accuracy and 100% stakeholder adoption',
      'Owned data-to-product handoff for Mojo features, directly improving feature-to-user alignment and delivery time by 25%',
      'Facilitated grooming and planning with engineering, product, and ops, improving team velocity by 35%',
      'Mentored junior analysts and bridged team gaps, raising output quality and onboarding speed by 50%',
    ],
  },
  {
    role: 'Senior Analytics Executive',
    company: 'Bongo',
    date: 'Feb 2023 – Apr 2025',
    start: '2023-02',
    end: '2025-04',
    descBullets: [
      'Automated monthly and weekly content reports and dashboards, reducing reporting time by 40% and saving the team 20 hours per week.',
      'Generated comprehensive reports summarizing campaign data and key insights using SQL query, leading to a 25% increase in campaign optimization efficiency and a 15% boost in client satisfaction.',
      'Utilized Python programming and R script for data automation, resulting in a 30% reduction in manual workload and increased report accuracy.',
      'Conducted in-depth web analytics and leveraged Google Analytics to drive a 15% increase in website traffic, leading to a 10% rise in online sales conversions.',
    ],
  },
  {
    role: 'Analytics Executive',
    company: 'Bongo',
    date: 'Feb 2022 – Jan 2023',
    start: '2022-02',
    end: '2023-01',
    descBullets: [
      'Automated monthly and weekly content reports and dashboards, streamlining reporting processes and saving the team valuable time.',
      'Generated comprehensive reports summarizing campaign data and key insights, enabling quick identification of improvement areas.',
      'Collaborated with cross-functional teams to collect, analyze, and interpret data from multiple platforms, resulting in actionable recommendations and improved campaign performance.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'Upskill',
    date: 'Dec 2021 – Jan 2022',
    start: '2021-12',
    end: '2022-01',
    descBullets: [
      'Conducted comprehensive analysis of EdTech project datasets, involving data collection, management, and cleanup, resulting in a 20% improvement in data accuracy.',
      'Leveraged statistical data analysis and data visualization to create insightful reports, enabling the core team to make data-driven decisions that contributed to a 10% increase in user engagement.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Rfera Technology',
    date: 'Mar 2021 – Jun 2021',
    start: '2021-03',
    end: '2021-06',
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
    id: 'content-id-standardization',
    title: 'Content ID standardization',
    summary:
      'The same show had a different ID on OTT, YouTube and Facebook. I designed one ID and the logic to match them.',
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
      'Achieved 97% match accuracy across platforms and 100% stakeholder adoption. Cross-platform analytics became reliable for the first time, enabling unified content performance reporting.',
    impactMetric: { value: '97%', label: 'match accuracy' },
    lessons: [
      'Data standardization is a product problem, not just a technical one. You need active buy-in from every team that touches the data.',
      'Starting with the highest-traffic content first builds momentum and demonstrates value quickly.',
    ],
  },
  {
    id: 'analytics-automation',
    title: 'Analytics reporting automation',
    summary:
      'Reporting took the team more than 20 hours a week. I automated the pipelines and dashboards end to end.',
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
    impactMetric: { value: '40%', label: 'less manual reporting' },
    lessons: [
      'Automation is most effective when you standardize the process before automating it.',
      'Stakeholder buy-in comes from showing time savings in the first week, not promising them.',
      'Self-serve dashboards reduce ad-hoc reporting requests significantly.',
    ],
  },
  {
    id: 'mojo-product',
    title: 'Mojo product delivery',
    summary:
      'Mojo features were shipping slower than they should. I owned the handoff from data to specs to engineering.',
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
    impactMetric: { value: '25%', label: 'faster delivery' },
    lessons: [
      'Clear acceptance criteria in user stories eliminates most back-and-forth during development.',
      'Data-backed prioritization makes stakeholder alignment faster because you argue with evidence, not opinions.',
      'Regular grooming sessions are the single highest-ROI process investment for product teams.',
    ],
  },
  {
    id: 'salahuddin-ayyubi',
    title: 'Salahuddin Ayyubi website',
    summary:
      'A promotional site was due before a press event. I took it from Figma to live with Claude Code.',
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
    impactMetric: { value: '~3 hrs', label: 'from design to live' },
    lessons: [
      'AI-assisted development is most powerful when the human brings clear product vision and design direction.',
      'Prompt engineering is a product skill: structuring effective prompts is essentially writing clear micro-specifications.',
    ],
  },
  {
    id: 'customer-segmentation',
    title: 'Customer segmentation',
    summary:
      'Content and marketing treated millions of viewers as one audience. I built segments both teams could act on.',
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
    impactMetric: { value: '3 platforms', label: 'in one framework' },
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
      'Product strategy',
      'PRDs and user stories',
      'Roadmapping',
      'Agile and Scrum',
      'Stakeholder management',
    ],
  },
  {
    category: 'Data',
    skills: [
      'SQL',
      'Python',
      'R',
      'BigQuery',
      'Looker Studio',
      'Tableau',
      'GA4',
    ],
  },
  {
    category: 'AI',
    skills: [
      'AI product strategy',
      'Prompt engineering',
      'AI-assisted development',
    ],
  },
  {
    category: 'Streaming',
    skills: [
      'Subscription products',
      'Content analytics',
      'Revenue analytics',
      'Audience analytics',
    ],
  },
  {
    category: 'Exploring now',
    skills: [
      'Data-driven personalization',
      'AI product management',
      'Building independent products',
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
// WRITING
// ═══════════════════════════════════════════════

// The Writing section stays hidden until this list has an article, e.g.
// { title: 'My first post', href: 'https://…', date: 'Jan 2027' }
export const articles: ArticleType[] = [];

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
      label: 'Email me',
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
