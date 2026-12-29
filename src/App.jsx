import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { ScrollProgress } from './components/ScrollProgress';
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

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((mod) => ({ default: mod.AdminPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage }))
);

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
        fontWeight: 600,
      }}
    >
      Loading...
    </div>
  );
}

function parseRoute() {
  const path = window.location.pathname;
  const hash = window.location.hash;
  if (path === '/admin' || path === '/admin/' || hash === '#admin') {
    return { type: 'admin' };
  }
  if (hash.startsWith('#/project/') || hash.startsWith('#/case-study/')) {
    const slug = hash.replace('#/project/', '').replace('#/case-study/', '');
    return { type: 'case-study', slug };
  }
  if (path.startsWith('/project/') || path.startsWith('/case-study/')) {
    const slug = path.replace('/project/', '').replace('/case-study/', '').replace(/\/+$/, '');
    return { type: 'case-study', slug };
  }
  return { type: 'main' };
}

function App() {
  const [currentRoute, setCurrentRoute] = useState(parseRoute);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentRoute(parseRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateHome = useCallback((sectionHash = '') => {
    const target = sectionHash ? `/${sectionHash}` : '/';
    window.history.pushState({}, '', target);
    setCurrentRoute({ type: 'main' });
    if (sectionHash) {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioDataProvider>
          {currentRoute.type === 'admin' ? (
            <Suspense fallback={<RouteFallback />}>
              <AdminPage onNavigateHome={() => navigateHome('')} />
            </Suspense>
          ) : currentRoute.type === 'case-study' ? (
            <Suspense fallback={<RouteFallback />}>
              <CaseStudyPage
                slug={currentRoute.slug}
                onBack={() => navigateHome('#projects')}
              />
            </Suspense>
          ) : (
            <div className="app">
              {/* Top Reading Progress Bar */}
              <ScrollProgress />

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
