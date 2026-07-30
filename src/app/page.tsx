import About from '@/components/About';
import BackToTop from '@/components/BackToTop';
import ChapterTint from '@/components/ChapterTint';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Feather from '@/components/Feather';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import Work from '@/components/Work';

export default function Home() {
  return (
    <>
      <ChapterTint />
      <Feather />
      <Nav />

      <main className="content">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>

      <BackToTop />
    </>
  );
}
