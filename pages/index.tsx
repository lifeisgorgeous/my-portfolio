import dynamic from 'next/dynamic';
import SEO from '../components/SEO';

const Navbar = dynamic(() => import('../components/Navbar'));
const Hero = dynamic(() => import('../components/Hero'));
const ImpactMetrics = dynamic(() => import('../components/ImpactMetrics'));
const About = dynamic(() => import('../components/About'));
const HowIWork = dynamic(() => import('../components/HowIWork'));
const Experience = dynamic(() => import('../components/Experience'));
const CaseStudies = dynamic(() => import('../components/CaseStudies'));
const Skills = dynamic(() => import('../components/Skills'));
const Certifications = dynamic(() => import('../components/Certifications'));
const CurrentlyExploring = dynamic(
  () => import('../components/CurrentlyExploring')
);
const WritingInsights = dynamic(() => import('../components/WritingInsights'));
const Personality = dynamic(() => import('../components/Personality'));
const ContactCTA = dynamic(() => import('../components/ContactCTA'));
const Footer = dynamic(() => import('../components/Footer'));

export default function Home() {
  return (
    <>
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <ImpactMetrics />
        <About />
        <HowIWork />
        <Experience />
        <Skills />
        <Certifications />
        <CurrentlyExploring />
        <WritingInsights />
        <Personality />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {},
  };
}
