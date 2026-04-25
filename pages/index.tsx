import dynamic from 'next/dynamic';
import Head from 'next/head';
import { seoData } from '../portfolio';

const Hero = dynamic(() => import('../components/Hero'));
const ModernSkills = dynamic(() => import('../components/ModernSkills'));
const ExperienceTL = dynamic(() => import('../components/ExperienceTL'));
const ModernProjects = dynamic(() => import('../components/ModernProjects'));
const ModernFooter = dynamic(() => import('../components/ModernFooter'));

export default function Home() {
  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords?.join(', ')} />
        <meta name="author" content={seoData.author} />
      </Head>
      <main className="portfolio-main">
        <Hero />
        <ModernSkills />
        <ExperienceTL />
        <ModernProjects />
        <ModernFooter />
      </main>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {},
  };
}
