import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Intro from './components/Intro/Intro';
import LogoBar from './components/LogoBar/LogoBar';
import Projects from './components/Projects/Projects';
import StatsFacts from './components/Metrics/StatsFacts';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import PortfolioPage from './components/Projects/PortfolioPage';

function App() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const handleNavigateSection = (sectionId) => {
    setPortfolioOpen(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#FF4422] selection:text-white relative overflow-hidden">
      <Navbar onOpenWorkPage={() => setPortfolioOpen(true)} />
      <main>
        <Hero />
        <Intro />
        <LogoBar />
        <Projects onOpenWorkPage={() => setPortfolioOpen(true)} />
        <StatsFacts />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />

      {portfolioOpen && (
        <PortfolioPage
          onClose={() => setPortfolioOpen(false)}
          onNavigateSection={handleNavigateSection}
        />
      )}
    </div>
  );
}

export default App;
