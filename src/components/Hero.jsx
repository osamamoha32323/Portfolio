import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ArrowRight, Download, CalendarCheck, MapPin, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const isAr = lang === 'ar';
  const title = isAr ? (portfolioData.personalInfo.titleAr || t("hero.tagline")) : (portfolioData.personalInfo.title || t("hero.tagline"));
  const subtitle = isAr ? (portfolioData.personalInfo.subtitleAr || t("hero.subtitle")) : (portfolioData.personalInfo.subtitle || t("hero.subtitle"));
  const availability = isAr ? (portfolioData.personalInfo.availabilityAr || t("hero.availability")) : (portfolioData.personalInfo.availability || t("hero.availability"));
  const location = isAr ? (portfolioData.personalInfo.locationAr || t("hero.location")) : (portfolioData.personalInfo.location || t("hero.location"));
  const brandName = isAr ? (portfolioData.personalInfo.brandNameAr || portfolioData.personalInfo.brandName || t("hero.name")) : (portfolioData.personalInfo.brandName || t("hero.name"));

  return (
    <section
      id="hero"
      style={{
        paddingTop: '85px',
        paddingBottom: '40px',
        position: 'relative',
      }}
    >
      <div className="section-container" style={{ padding: '0 24px' }}>
        {/* Cover Banner Container */}
        <div
          style={{
            width: '100%',
            position: 'relative',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
            border: '1px solid var(--border-highlight)',
            background: '#0a0d14',
          }}
        >
          <img
            src={portfolioData.personalInfo?.linkedinBanner || '/images/linkedin-banner.png'}
            alt="Osama Mohamed Full Stack Web Developer & Cybersecurity Banner"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/linkedin-banner.png';
            }}
            style={{
              width: '100%',
              minHeight: '160px',
              maxHeight: '380px',
              display: 'block',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </div>

        {/* Profile Content with Overlapping Suit Photo */}
        <div style={{ position: 'relative', padding: '0 20px' }}>
          {/* Overlapping Suit Avatar */}
          <div
            style={{
              marginTop: '-55px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'flex-end',
            }}
          >
            <div
              style={{
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid var(--bg-primary)',
                boxShadow: '0 10px 25px rgba(0,0,0,0.7)',
                backgroundColor: 'var(--bg-secondary)',
                zIndex: 3,
                flexShrink: 0,
              }}
            >
              <img
                src={portfolioData.personalInfo.suitImage}
                alt={portfolioData.personalInfo.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
            </div>
          </div>

          {/* Profile Details */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '8px',
                flexWrap: 'wrap',
              }}
            >
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>
                {brandName}
              </h1>

              {/* Availability Badge */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  color: '#22c55e',
                  padding: '4px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#22c55e',
                    boxShadow: '0 0 8px #22c55e',
                  }}
                />
                <span>{availability}</span>
              </span>
            </div>

            {/* Headline Roles */}
            <p
              style={{
                fontSize: '1.2rem',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                marginBottom: '12px',
                lineHeight: 1.4,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              {title}
            </p>

            {/* Subtitle Statement */}
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                maxWidth: '850px',
                marginBottom: '24px',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              {subtitle}
            </p>

            {/* Meta Location & Tech stack */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '28px',
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} /> {location}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-violet)' }}>
                <Sparkles size={16} /> React • Node.js • Python • PostgreSQL • Security
              </span>
            </div>

            {/* Action CTAs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <a href="#contact" className="btn-primary">
                <CalendarCheck size={18} />
                <span>{t("hero.ctaContact")}</span>
              </a>

              <a href="#projects" className="btn-secondary">
                <span>{t("hero.ctaProjects")}</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={portfolioData?.personalInfo?.resumePdfUrl || "/resume.pdf"}
                download="Osama_Mohamed_Resume.pdf"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-full)',
                  transition: 'var(--transition-smooth)',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-cyan)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
              >
                <Download size={18} />
                <span>{t("hero.downloadCv")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
