import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStackView } from './components/TechStackView';
import { Projects } from './components/Projects';
import { ProcessWorkflow } from './components/ProcessWorkflow';
import { Experience } from './components/Experience';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminPage } from './pages/AdminPage';
import { CaseStudyPage } from './pages/CaseStudyPage';

function App() {
  const [currentRoute, setCurrentRoute] = useState(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path === '/admin' || hash === '#admin') return { type: 'admin' };
    if (hash.startsWith('#/project/') || hash.startsWith('#/case-study/')) {
      const slug = hash.replace('#/project/', '').replace('#/case-study/', '');
      return { type: 'case-study', slug };
    }
    if (path.startsWith('/project/') || path.startsWith('/case-study/')) {
      const slug = path.replace('/project/', '').replace('/case-study/', '');
      return { type: 'case-study', slug };
    }
    return { type: 'main' };
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/admin' || hash === '#admin') {
        setCurrentRoute({ type: 'admin' });
      } else if (hash.startsWith('#/project/') || hash.startsWith('#/case-study/')) {
        const slug = hash.replace('#/project/', '').replace('#/case-study/', '');
        setCurrentRoute({ type: 'case-study', slug });
      } else if (path.startsWith('/project/') || path.startsWith('/case-study/')) {
        const slug = path.replace('/project/', '').replace('/case-study/', '');
        setCurrentRoute({ type: 'case-study', slug });
      } else {
        setCurrentRoute({ type: 'main' });
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioDataProvider>
          {currentRoute.type === 'admin' ? (
            <AdminPage />
          ) : currentRoute.type === 'case-study' ? (
            <CaseStudyPage
              slug={currentRoute.slug}
              onBack={() => {
                window.location.hash = '#projects';
              }}
            />
          ) : (
            <div className="app">
              {/* Background Glow Accent */}
              <div className="ambient-glow" />

              {/* Navigation Header */}
              <Navbar />

              {/* Page Content Sections */}
              <main>
                <Hero />
                <About />
                <TechStackView />
                <Projects />
                <ProcessWorkflow />
                <Experience />
                <Certificates />
                <Contact />
              </main>

              {/* Footer */}
              <Footer />
            </div>
          )}
        </PortfolioDataProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
