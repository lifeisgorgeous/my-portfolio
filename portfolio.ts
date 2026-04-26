import emoji from 'react-easy-emoji';
import {
  EducationType,
  ExperienceType,
  FeedbackType,
  ProjectType,
  SkillsSectionType,
  SkillBarsType,
  SEODataType,
  SocialLinksType,
  GreetingsType,
} from './types/sections';

export const greetings: GreetingsType = {
  name: 'Solaiman Hridoy',
  title: "Hi! I'm Solaiman",
  description:
      "I'm a data-driven Technical Product Manager at Bongo, with 4+ years of experience in data analytics and Technical Product Management. I bridge the gap between data and product — leading analytics for revenue performance, subscriber metrics, and stakeholder-facing dashboards while owning product planning, writing feature stories, and aligning with engineering, content, and business teams across Bongo's OTT, MCN and Studio ecosystem impacting millions of users.",
  resumeLink:
    'https://www.canva.com/design/DAExkMYMIDw/L0ryYqGCOjf0AAYrdh_0Gg/view?utm_content=DAExkMYMIDw&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink',
};

export const openSource = {
  githubUserName: 'solaimanhridoy',
};

export const contact = {};

export const socialLinks: SocialLinksType = {
  url: 'https://solaimanhridoy.com/',
  linkedin: 'https://www.linkedin.com/in/solaimanhridoy/',
  github: 'https://github.com/solaimanhridoy',
  instagram: 'https://www.instagram.com/solaiman_hridoy/',
  facebook: 'https://www.facebook.com/solaimanhrid0y',
  twitter: 'https://twitter.com/SolaimanHridoy1',
};

export const skillsSection: SkillsSectionType = {
  title: 'What I do',
  subTitle: 'Technical Product Manager & Data Analytics Leader',
  data: [
    {
      title: 'Product & Analytics',
      lottieAnimationFile: '/lottie/skills/cloudinfra.json',
      skills: [
        emoji(
          '⚡ Owning product planning, writing feature stories & aligning cross-functional teams'
        ),
        emoji('⚡ Building dashboards & data stories for revenue, retention & subscriber metrics'),
        emoji('⚡ Driving automation of reporting pipelines, cutting manual ops by 40%'),
        emoji('⚡ Leading cohort analysis & segmentation across OTT, Facebook & YouTube platforms'),
        emoji('⚡ Facilitating grooming, sprint planning & stakeholder communication'),
      ],
      softwareSkills: [
        {
          skillName: 'Python',
          iconifyTag: 'logos:python',
        },
        {
          skillName: 'R',
          iconifyTag: 'vscode-icons:file-type-r',
        },
        {
          skillName: 'SQL / PostgreSQL',
          iconifyTag: 'vscode-icons:file-type-pgsql',
        },
        {
          skillName: 'Looker Studio',
          iconifyTag: 'logos:google-data-studio',
        },
        {
          skillName: 'Tableau',
          iconifyTag: 'logos:tableau-icon',
        },
        {
          skillName: 'Google Analytics 4',
          iconifyTag: 'logos:google-analytics',
        },
        {
          skillName: 'Excel / Sheets',
          iconifyTag: 'vscode-icons:file-type-excel2',
        },
        {
          skillName: 'Jira',
          iconifyTag: 'logos:jira',
        },
        {
          skillName: 'GitHub',
          iconifyTag: 'akar-icons:github-fill',
        },
        {
          skillName: 'Canva',
          iconifyTag: 'devicon:canva',
        },
        {
          skillName: 'Presentation',
          iconifyTag: 'vscode-icons:file-type-powerpoint',
        },
        {
          skillName: 'Statistics',
          iconifyTag: 'noto-v1:input-numbers',
        },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  {
    Stack: 'Product Management & Strategy',
    progressPercentage: '85',
  },
  {
    Stack: 'Data Analytics & Visualization',
    progressPercentage: '95',
  },
  {
    Stack: 'Automation & Programming',
    progressPercentage: '80',
  },
  {
    Stack: 'Cross-functional Leadership',
    progressPercentage: '90',
  },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: 'University of Science and Technology Chittagong',
    subHeader: 'Bachelor of Science in Computer Science and Engineering',
    duration: 'Jan 2017 - November 2021',
    desc: 'Competitive Programming Contestant and Participated in the research works.',
    grade: 'Grade B+',
    descBullets: [
      'Inter-University Programming Contestant',
      'ICPC Regional Dhaka Participant (USTC_BLACK), 2018',
      'Runner-Up Team (USTC_BLACK), Intra-Faculty Programming Contest, 2018',
      'Asst. Media & Communication Secretary, Executive Member, Graphics Designer at FSET Research Club, USTC, 2018-2020',
    ],
  },
];

export const experience: ExperienceType[] = [
  {
    role: 'Technical Product Manager',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'May 2025 – Present',
    desc: 'Product Management · Technical Strategy · Cross-functional Leadership · OTT Platform · AI Product Strategy · Agile · Scrum',
    descBullets: [
      "Drove full automation of dashboards, cutting manual ops by 40% and ensuring 24/7 availability",
      "Proposed and led Content ID standardization across platforms, achieving 85% match accuracy and 100% stakeholder adoption",
      "Owned data-to-product handoff for Mojo features, directly improving feature-to-user alignment and delivery time by 25%",
      "Facilitated grooming and planning with engineering, product, and ops, improving team velocity by 35%",
      "Mentored junior analysts and bridged team gaps, raising output quality and onboarding speed by 50%",
      "Successfully transitioned into product ownership through applied AI product strategy and execution",
    ],
  },
  {
    role: 'Senior Analytics Executive',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'Feb 2023 – Apr 2025',
    desc: 'Data Analytics · SQL · Python · R · Dashboards · Google Analytics · Looker Studio · Tableau · Web Analytics',
    descBullets: [
      "Automated monthly and weekly content reports and dashboards, reducing reporting time by 50% and saving the team 20 hours per week.",
      "Generated comprehensive reports summarizing campaign data and key insights using SQL query, leading to a 25% increase in campaign optimization efficiency and a 15% boost in client satisfaction.",
      "Utilized Python programming and R script for data automation, resulting in a 30% reduction in manual workload and increased report accuracy.",
      "Conducted in-depth web analytics and leveraged Google Analytics to drive a 15% increase in website traffic, leading to a 10% rise in online sales conversions.",
    ],
  },
  {
    role: 'Analytics Executive',
    company: 'Bongo (Stellar Digital Limited)',
    companyLogo: '/img/icons/common/bongo.png',
    date: 'Feb 2022 – Jan 2023',
    desc: 'SQL · Google Data Studio · Data Collection · Data Analysis · Campaign Analytics · Cross-functional Collaboration',
    descBullets: [
      "Automated monthly and weekly content reports and dashboards, streamlining reporting processes and saving the team valuable time.",
      "Generated comprehensive reports summarizing campaign data and key insights, enabling quick identification of improvement areas.",
      "Collaborated with cross-functional teams to collect, analyze, and interpret data from multiple platforms, resulting in actionable recommendations and improved campaign performance.",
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
      "Writing the source code and documentation for an IOT-based project using Python, Django, and Vue.js.",
      "Testing API with Postman",
      "Aligning with the company's core values and other disciplines by teamwork.",
    ],
  },
];

export const certifications = [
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

export const projects: ProjectType[] = [
  {
    name: 'Covid 19 Data Exploration',
    desc: 'Analysis of Covid-19',
    github: 'https://github.com/solaimanhridoy/covid-19-data-exploration',
  },
  {
    name: 'CO2 Emission By Country',
    desc: 'Visulaizations of CO2 Emission By Country',
    link: 'https://public.tableau.com/shared/MNQP4MHDZ?:display_count=n&:origin=viz_share_link',
  },
  {
    name: 'Cyclistic Bike Share',
    desc: 'Google Data Anlytics Specialities Hands On Porject',
    github: 'https://github.com/solaimanhridoy/cyclistic-bike-share/blob/master/cyclistic-bike-share.ipynb',
  },
];

export const feedbacks: FeedbackType[] = [
  {
    name: '',
    feedback:
      '',
  },
];

// option to hide or show the ContactUs component
export const showContactUs: boolean = false;

// See object prototype on /types/section.ts page
export const seoData: SEODataType = {
  title: 'Solaiman Hridoy | Technical Product Manager',
  description:
    'Technical Product Manager at Bongo with 4+ years in data analytics and product management. Specializing in OTT platform optimization, data-driven product strategy, and cross-functional leadership.',
  author: 'Solaiman Hridoy',
  image: 'https://avatars3.githubusercontent.com/u/59178380?v=4',
  url: 'https://solaimanhridoy.com',
  keywords: [
    'Solaiman',
    'Solaiman Hridoy',
    'Portfolio',
    'Technical Product Manager',
    'Data Analytics',
    'Bongo',
    'OTT Platform',
    'Product Management',
  ],
};
