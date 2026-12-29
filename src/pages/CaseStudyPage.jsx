import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon } from '../components/SocialIcons';
import {
  ArrowLeft, ArrowRight, ExternalLink, Layers, AlertCircle, UserCheck, Cpu,
  Database, Network, Zap, ShieldCheck, BookOpen, Globe, CheckCircle2,
  ChevronLeft, ChevronRight, Image as ImageIcon, Award, Sparkles, Lightbulb, Wrench
} from 'lucide-react';
import { normalizeExternalUrl } from '../utils/urlHelpers';

export const CaseStudyPage = ({ slug, onBack }) => {
  const { t, lang, toggleLanguage } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Scroll to top when page loads or slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImgIndex(0);
  }, [slug]);

  // Find project by slug or fallback to first project
  const project =
    (portfolioData?.projects || []).find((p) => p.slug === slug || p.id === slug) ||
    portfolioData?.projects?.[0];

  if (!project) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h2>{isAr ? 'لم يتم العثور على دراسة الحالة' : 'Project Case Study Not Found'}</h2>
          <button onClick={onBack} className="btn-primary" style={{ marginTop: '20px' }}>
            {isAr ? '← العودة للموقع الرئيسي' : '← Back to Portfolio'}
          </button>
        </div>
      </div>
    );
  }

  const cs = project.caseStudy || {};
  const title = isAr ? (project.titleAr || project.titleEn) : (project.titleEn || project.titleAr);
  const tag = isAr ? (project.tagAr || project.tagEn) : (project.tagEn || project.tagAr);
  const demoHref = normalizeExternalUrl(project.demoUrl);
  const githubHref = normalizeExternalUrl(project.githubUrl);

  // Multi-image gallery list
  const allImages =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images.filter(Boolean)
      : project.image
      ? [project.image]
      : [];

  const features = isAr ? (cs.featuresAr || cs.featuresEn || []) : (cs.featuresEn || cs.featuresAr || []);
  const results = isAr ? (cs.resultsAr || cs.resultsEn || []) : (cs.resultsEn || cs.resultsAr || []);
  const solutionText = isAr ? (cs.solutionAr || cs.solutionEn) : (cs.solutionEn || cs.solutionAr);
  const challengesText = isAr ? (cs.challengesAr || cs.challengesEn) : (cs.challengesEn || cs.challengesAr);

  const currentImage = allImages[activeImgIndex] || project.image;

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingBottom: '80px',
      }}
    >
      {/* Top Header Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--bg-card)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '16px 24px',
          marginBottom: '40px',
        }}
      >
        <div
          className="section-container"
          style={{
            paddingTop: 0,
            paddingBottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <button
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--accent-cyan)',
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              padding: '8px 18px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
            }}
          >
            {isAr ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
            <span>{isAr ? 'العودة للموقع الرئيسي' : 'Back to Portfolio'}</span>
          </button>

          <button
            onClick={toggleLanguage}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-primary)',
              fontSize: '0.85rem',
              fontWeight: 700,
              padding: '7px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-glass)',
              border: '1px solid var(--accent-cyan)',
              cursor: 'pointer',
            }}
          >
            <Globe size={18} color="var(--accent-cyan)" />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="section-container" style={{ paddingTop: 0 }}>
        {/* Case Study Header Card */}
        <div
          className="glass-card"
          style={{
            padding: '36px',
            marginBottom: '32px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              color: 'var(--accent-cyan)',
              fontWeight: 700,
              fontSize: '0.84rem',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              marginBottom: '12px',
            }}
          >
            {isAr ? 'دراسة حالة هندسية شاملة (Full Case Study)' : 'Detailed Technical Case Study'}
          </span>

          <h1 style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.4rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.25 }}>
            {title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {tag && (
              <span
                style={{
                  background: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid var(--accent-cyan)',
                  color: 'var(--accent-cyan)',
                  padding: '4px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                }}
              >
                {tag}
              </span>
            )}

            {(project.tech || []).filter(Boolean).map((tItem, i) => (
              <span
                key={i}
                style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                {tItem}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {demoHref && (
              <a href={demoHref} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '12px 24px' }}>
                <span>{t('projects.liveDemo')}</span>
                <ExternalLink size={18} />
              </a>
            )}
            {githubHref && (
              <a href={githubHref} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '12px 24px' }}>
                <GithubIcon size={18} />
                <span>{t('projects.github')}</span>
              </a>
            )}
          </div>
        </div>

        {/* Multi-Image Gallery & Screenshot Carousel */}
        {allImages.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ImageIcon size={20} color="var(--accent-cyan)" />
                <span>{isAr ? 'معرض صور المشروع' : 'Project Screenshots & Gallery'}</span>
              </h3>
              {allImages.length > 1 && (
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  {isAr ? `صورة ${activeImgIndex + 1} من ${allImages.length}` : `Image ${activeImgIndex + 1} of ${allImages.length}`}
                </span>
              )}
            </div>

            <div
              style={{
                position: 'relative',
                width: '100%',
                maxHeight: '480px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-highlight)',
                boxShadow: 'var(--shadow-lg)',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={currentImage}
                alt={`${title} Screenshot ${activeImgIndex + 1}`}
                style={{
                  width: '100%',
                  maxHeight: '480px',
                  objectFit: 'contain',
                  display: 'block',
                  transition: 'opacity 0.3s ease',
                }}
              />

              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                    aria-label="Previous screenshot"
                    style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(5, 7, 12, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid var(--border-color)',
                      color: '#ffffff',
                      padding: '10px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                    aria-label="Next screenshot"
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(5, 7, 12, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid var(--border-color)',
                      color: '#ffffff',
                      padding: '10px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {allImages.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
                {allImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImgIndex(i)}
                    style={{
                      padding: 0,
                      border: activeImgIndex === i ? '2px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      background: 'none',
                      opacity: activeImgIndex === i ? 1 : 0.6,
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${i + 1}`}
                      style={{ width: '100px', height: '65px', objectFit: 'cover', display: 'block' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Technical Breakdown Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* 1. Overview */}
          {(cs.overviewEn || cs.overviewAr) && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--accent-cyan)' }}>
                <Layers size={22} />
                <span>{t('caseStudy.overview')}</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.8 }}>
                {isAr ? (cs.overviewAr || cs.overviewEn) : (cs.overviewEn || cs.overviewAr)}
              </p>
            </div>
          )}

          {/* 2. Problem Statement & Solution */}
          <div className="cs-two-col">
            {(cs.problemEn || cs.problemAr) && (
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.22rem', marginBottom: '12px', color: '#f59e0b' }}>
                  <AlertCircle size={22} />
                  <span>{t('caseStudy.problem')}</span>
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.75 }}>
                  {isAr ? (cs.problemAr || cs.problemEn) : (cs.problemEn || cs.problemAr)}
                </p>
              </div>
            )}

            {solutionText && (
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.22rem', marginBottom: '12px', color: 'var(--accent-green)' }}>
                  <Lightbulb size={22} />
                  <span>{t('caseStudy.solution')}</span>
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.75 }}>
                  {solutionText}
                </p>
              </div>
            )}
          </div>

          {/* 3. Role & Contribution */}
          {(cs.roleEn || cs.roleAr) && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--accent-violet)' }}>
                <UserCheck size={22} />
                <span>{t('caseStudy.role')}</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, fontWeight: 600 }}>
                {isAr ? (cs.roleAr || cs.roleEn) : (cs.roleEn || cs.roleAr)}
              </p>
            </div>
          )}

          {/* Key System Features */}
          {features.length > 0 && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '18px', color: 'var(--accent-cyan)' }}>
                <Sparkles size={22} />
                <span>{t('caseStudy.features')}</span>
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                {features.filter(Boolean).map((feat, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      padding: '14px',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Architecture & Tech Stack Grid */}
          <div className="cs-two-col">
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                <Cpu size={20} />
                <span>{t('caseStudy.architecture')}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr ? (cs.architectureAr || cs.architectureEn) : (cs.architectureEn || cs.architectureAr)}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-violet)' }}>
                <Layers size={20} />
                <span>{t('caseStudy.techStack')}</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(cs.techStack || project.tech || []).filter(Boolean).map((techItem, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                    }}
                  >
                    {techItem}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Database & API Architecture Grid */}
          <div className="cs-two-col">
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#10b981' }}>
                <Database size={20} />
                <span>{t('caseStudy.database')}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.databaseDesignAr || cs.databaseDesignEn)
                  : (cs.databaseDesignEn || cs.databaseDesignAr)}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#3b82f6' }}>
                <Network size={20} />
                <span>{t('caseStudy.api')}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.apiStructureAr || cs.apiStructureEn)
                  : (cs.apiStructureEn || cs.apiStructureAr)}
              </p>
            </div>
          </div>

          {/* 6. Performance & Security Grid */}
          <div className="cs-two-col">
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                <Zap size={20} />
                <span>{t('caseStudy.performance')}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.performanceAr || cs.performanceEn)
                  : (cs.performanceEn || cs.performanceAr)}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#ec4899' }}>
                <ShieldCheck size={20} />
                <span>{t('caseStudy.security')}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.securityAr || cs.securityEn)
                  : (cs.securityEn || cs.securityAr)}
              </p>
            </div>
          </div>

          {/* Challenges */}
          {challengesText && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.25rem', marginBottom: '12px', color: '#f59e0b' }}>
                <Wrench size={20} />
                <span>{t('caseStudy.challenges')}</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.75 }}>
                {challengesText}
              </p>
            </div>
          )}

          {/* Measurable Results */}
          {results.length > 0 && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '18px', color: 'var(--accent-green)' }}>
                <Award size={22} />
                <span>{t('caseStudy.results')}</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {results.filter(Boolean).map((res, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle2 size={16} color="var(--accent-green)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Lessons Learned */}
          {(cs.lessonsLearnedEn || cs.lessonsLearnedAr) && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--text-primary)' }}>
                <BookOpen size={22} color="var(--accent-violet)" />
                <span>{t('caseStudy.lessons')}</span>
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.8 }}>
                {isAr
                  ? (cs.lessonsLearnedAr || cs.lessonsLearnedEn)
                  : (cs.lessonsLearnedEn || cs.lessonsLearnedAr)}
              </p>
            </div>
          )}
        </div>

        {/* Footer Navigation Back Button */}
        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <button
            onClick={onBack}
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '1.05rem' }}
          >
            {isAr ? '← العودة للموقع الرئيسي' : '← Back to Portfolio'}
          </button>
        </div>
      </main>

      <style>{`
        .cs-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 768px) {
          .cs-two-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
