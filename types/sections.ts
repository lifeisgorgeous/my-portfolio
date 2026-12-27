// ── SEO ──
export type SEODataType = {
  title: string;
  author?: string;
  description?: string;
  image?: string;
  url?: string;
  keywords: string[];
};

// ── Social Links ──
export type SocialLinksType = {
  [link: string]: string;
};

// ── Hero ──
export type GreetingsType = {
  name: string;
  title: string;
  description?: string;
  resumeLink?: string;
};

export type HeroDataType = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
  credibilityLine: string;
};

// ── Impact Metrics ──
export type ImpactMetricType = {
  value: string;
  suffix?: string;
  label: string;
};

// ── About ──
export type AboutDataType = {
  title: string;
  narrative: string[];
  highlights: {
    icon: string;
    title: string;
    desc: string;
  }[];
};

// ── Journey ──
export type JourneyMilestoneType = {
  year: string;
  title: string;
  description: string;
  isCurrent?: boolean;
};

// ── How I Work ──
export type ProcessStepType = {
  number: string;
  title: string;
  description: string;
};

// ── Experience ──
export type ExperienceType = {
  role: string;
  company: string;
  companyLogo: string;
  date: string;
  desc: string;
  descBullets?: string[];
  isFeatured?: boolean;
};

// ── Case Studies ──
export type CaseStudyType = {
  id: string;
  number: string;
  title: string;
  category: string;
  problem: string;
  context: string;
  role: string;
  approach: string[];
  tools: string[];
  outcome: string;
  impactMetric?: { value: string; label: string };
  lessons: string[];
};

// ── Skills ──
export type SkillGroupType = {
  category: string;
  skills: string[];
};

export type SkillBarsType = {
  Stack: string;
  progressPercentage: string;
};

// ── Skills Section (legacy support) ──
type SoftwareSkillType = {
  skillName: string;
  iconifyTag: string;
};

type SkillType = {
  title: string;
  lottieAnimationFile: string;
  skills: React.ReactNode[] | string[];
  softwareSkills: SoftwareSkillType[];
};

export type SkillsSectionType = {
  title: string;
  subTitle: string;
  data: SkillType[];
};

// ── Certifications ──
export type CertificationType = {
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  link: string;
};

// ── Education ──
export type EducationType = {
  schoolName: string;
  subHeader: string;
  duration: string;
  desc: string;
  grade?: string;
  descBullets?: string[];
};

// ── Projects (legacy) ──
export type ProjectType = {
  name: string;
  desc: string;
  github?: string;
  link?: string;
};

// ── Feedback (legacy) ──
export type FeedbackType = {
  name: string;
  feedback: string;
};

// ── Exploring ──
export type ExploringItemType = {
  label: string;
};

// ── Contact ──
export type ContactDataType = {
  headline: string;
  supporting: string;
  links: {
    label: string;
    href: string;
    icon: 'email' | 'linkedin' | 'github';
  }[];
};

// ── Personality ──
export type PersonalitySectionType = {
  title: string;
  text: string;
};

// ── Writing ──
export type WritingCategoryType = {
  label: string;
};

export type ArticleType = {
  title: string;
  href: string;
  date?: string;
};
