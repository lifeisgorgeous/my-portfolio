import Career from '../components/Career';
import CaseStudies from '../components/CaseStudies';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import HowIWork from '../components/HowIWork';
import Navbar from '../components/Navbar';
import SEO from '../components/SEO';
import Skills from '../components/Skills';
import WritingInsights from '../components/WritingInsights';

type HomeProps = {
  now: string;
};

export default function Home({ now }: HomeProps) {
  return (
    <>
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <Career now={now} />
        <HowIWork />
        <Skills />
        <WritingInsights />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: { now: new Date().toISOString().slice(0, 7) },
  };
}
