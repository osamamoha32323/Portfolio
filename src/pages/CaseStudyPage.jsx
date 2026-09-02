import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon } from '../components/SocialIcons';
import {
  ArrowLeft, ArrowRight, ExternalLink, Layers, AlertCircle, UserCheck, Cpu,
  Database, Network, Zap, ShieldCheck, BookOpen, Globe, CheckCircle2,
  ChevronLeft, ChevronRight, Image as ImageIcon, Award, Sparkles
} from 'lucide-react';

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
  const project = (portfolioData?.projects || []).find((p) => p.slug === slug || p.id === slug) || portfolioData?.projects?.[0];

  if (!project) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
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

  // Multi-image gallery list
  const allImages = (Array.isArray(project.images) && project.images.length > 0)
    ? project.images
    : (project.image ? [project.image] : []);

  const features = isAr ? (cs.featuresAr || cs.featuresEn || []) : (cs.featuresEn || cs.featuresAr || []);
  const results = isAr ? (cs.resultsAr || cs.resultsEn || []) : (cs.resultsEn || cs.resultsAr || []);

  const currentImage = allImages[activeImgIndex] || project.image;

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingTop: '30px',
        paddingBottom: '80px',
      }}
    >
      {/* Top Header Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(10, 13, 20, 0.92)',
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
            <span>{lang === 'en' ? 'العربية 🇸🇦' : 'English 🇬🇧'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="section-container" style={{ paddingTop: 0 }}>
        {/* Case Study Header Card */}
        <div
          className="glass-card"
          style={{
            padding: '40px',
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

          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.25 }}>
            {title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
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

            {project.tech && project.tech.map((tItem, i) => (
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
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '12px 24px' }}>
                <span>{t("projects.liveDemo")}</span>
                <ExternalLink size={18} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '12px 24px' }}>
                <GithubIcon size={18} />
                <span>{t("projects.github")}</span>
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
                <span>{isAr ? 'معرض صور وسكرين شوتس المشروع' : 'Project Screenshots & Image Gallery'}</span>
              </h3>
              {allImages.length > 1 && (
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  {isAr ? `صورة ${activeImgIndex + 1} من ${allImages.length}` : `Image ${activeImgIndex + 1} of ${allImages.length}`}
                </span>
              )}
            </div>

            {/* Main Featured Image Container */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxHeight: '480px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-highlight)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                background: '#090d16',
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

              {/* Prev / Next Arrows for Gallery */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                    style={{
                      position: 'absolute',
                      left: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(5, 7, 12, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      padding: '10px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(5, 7, 12, 0.75)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      padding: '10px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Row */}
            {allImages.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  marginTop: '16px',
                  overflowX: 'auto',
                  paddingBottom: '8px',
                }}
              >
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
                      transition: 'all 0.2s ease',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumb ${i + 1}`}
                      style={{
                        width: '100px',
                        height: '65px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Technical Breakdown Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* 1. Overview */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--accent-cyan)' }}>
              <Layers size={22} />
              <span>{t("caseStudy.overview")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              {isAr ? cs.overviewAr : cs.overviewEn}
            </p>
          </div>

          {/* 2. Problem Statement */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: '#f59e0b' }}>
              <AlertCircle size={22} />
              <span>{t("caseStudy.problem")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              {isAr ? cs.problemAr : cs.problemEn}
            </p>
          </div>

          {/* 3. Role & Contribution */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--accent-violet)' }}>
              <UserCheck size={22} />
              <span>{t("caseStudy.role")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, fontWeight: 600 }}>
              {isAr ? (cs.roleAr || cs.roleEn) : (cs.roleEn || cs.roleAr)}
            </p>
          </div>

          {/* Key System Features (If present) */}
          {features && features.length > 0 && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '18px', color: 'var(--accent-cyan)' }}>
                <Sparkles size={22} />
                <span>{isAr ? 'المميزات الرئيسية للنظام' : 'Key System Features'}</span>
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {features.map((feat, i) => (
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                <Cpu size={20} />
                <span>{t("caseStudy.architecture")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr ? (cs.architectureAr || cs.architectureEn) : (cs.architectureEn || cs.architectureAr)}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-violet)' }}>
                <Layers size={20} />
                <span>{t("caseStudy.techStack")}</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(cs.techStack || project.tech || []).map((techItem, i) => (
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#10b981' }}>
                <Database size={20} />
                <span>{t("caseStudy.database")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.databaseDesignAr || cs.databaseDesignEn || 'تصميم قاعدة بيانات PostgreSQL محسنة مع نموذج العلاقات والفهارس وحماية الاستعلامات.')
                  : (cs.databaseDesignEn || 'Designed a normalized PostgreSQL database with Prisma ORM, relational models, optimized indexing, and secure query handling.')}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#3b82f6' }}>
                <Network size={20} />
                <span>{t("caseStudy.api")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.apiStructureAr || cs.apiStructureEn || 'تطوير واجهات برمجة التطبيقات RESTful APIs مع مصادقة JWT، التحقق من البيانات، والتحكم بالصلاحيات.')
                  : (cs.apiStructureEn || 'Developed RESTful APIs with JWT authentication, input validation, role-based authorization, and optimized CRUD operations.')}
              </p>
            </div>
          </div>

          {/* 6. Performance & Security Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                <Zap size={20} />
                <span>{t("caseStudy.performance")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.performanceAr || cs.performanceEn || 'تحسين تسليم الصور والاستجابة عبر تسريع استعلامات قاعدة البيانات وتقليل زمن استجابة الـ APIs.')
                  : (cs.performanceEn || 'Optimized image delivery using lazy loading and compression while reducing API response times through database indexing and query optimization.')}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '12px', color: '#ec4899' }}>
                <ShieldCheck size={20} />
                <span>{t("caseStudy.security")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                {isAr
                  ? (cs.securityAr || cs.securityEn || 'تطبيق مصادقة JWT، تشفير كلمة المرور بـ bcrypt، معالجة المدخلات، ترويسات Helmet الأمنية، وتقييد المعدل وفق ممارسات OWASP.')
                  : (cs.securityEn || 'Implemented JWT authentication, password hashing with bcrypt, input sanitization, Helmet security headers, rate limiting, CORS policies, and OWASP Top 10 best practices.')}
              </p>
            </div>
          </div>

          {/* Measurable Results (If present) */}
          {results && results.length > 0 && (
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '18px', color: 'var(--accent-green)' }}>
                <Award size={22} />
                <span>{isAr ? 'النتائج والمكاسب المتحققة' : 'Measurable Results & Impact'}</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {results.map((res, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle2 size={16} color="var(--accent-green)" />
                    <span style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Lessons Learned */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.3rem', marginBottom: '14px', color: 'var(--text-primary)' }}>
              <BookOpen size={22} color="var(--accent-violet)" />
              <span>{t("caseStudy.lessons")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              {isAr
                ? (cs.lessonsLearnedAr || cs.lessonsLearnedEn || 'بناء المشاريع الإنتاجية يعزز الخبرة في رفع السيرفرات، تحسين قواعد البيانات العلاقاتية، المعمارية القابلة للتوسع، والتطوير الآمن.')
                : (cs.lessonsLearnedEn || 'Building production projects improved my experience in production deployment, relational database optimization, scalable architecture, and secure backend development.')}
            </p>
          </div>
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
    </div>
  );
};
