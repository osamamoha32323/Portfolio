import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ArrowRight, Download, CalendarCheck, MapPin, Sparkles } from 'lucide-react';
import { normalizeAssetUrl } from '../utils/urlHelpers';

export const Hero = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const isAr = lang === 'ar';
  const info = portfolioData?.personalInfo || {};

  const title = isAr ? (info.titleAr || t('hero.tagline')) : (info.title || t('hero.tagline'));
  const subtitle = isAr ? (info.subtitleAr || t('hero.subtitle')) : (info.subtitle || t('hero.subtitle'));
  const availability = isAr
    ? (info.availabilityAr || info.availability || t('hero.availability'))
    : (info.availability || t('hero.availability'));
  const location = isAr
    ? (info.locationAr || info.location || t('hero.location'))
    : (info.location || t('hero.location'));
  const brandName = isAr
    ? (info.brandNameAr || info.brandName || t('hero.name'))
    : (info.brandName || t('hero.name'));
  const heroTechHighlight =
    info.heroTechHighlight || 'React.js • Node.js • Express.js • PostgreSQL • Prisma • Docker • Python';

  const bannerUrl = normalizeAssetUrl(info.linkedinBanner, '/images/linkedin-banner.png');
  const suitUrl = normalizeAssetUrl(info.suitImage, '/images/osama-suit.png');
  const resumeUrl = normalizeAssetUrl(info.resumePdfUrl, '/resume.pdf');
  const isExternalResume = /^https?:\/\//i.test(resumeUrl);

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
            src={bannerUrl}
            alt={`${brandName} Cover Banner`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/linkedin-banner.png';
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
                src={suitUrl}
                alt={info.name || brandName}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/osama-suit.png';
                }}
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
              <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', fontWeight: 800 }}>
                {brandName}
              </h1>

              {/* Availability Badge */}
              {availability && (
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
              )}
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
                lineHeight: 1.65,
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
                gap: '16px',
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
                <Sparkles size={16} /> {heroTechHighlight}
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
                <span>{t('hero.ctaContact')}</span>
              </a>

              <a href="#projects" className="btn-secondary">
                <span>{t('hero.ctaProjects')}</span>
                <ArrowRight size={18} className="rtl-flip" />
              </a>

              <a
                href={resumeUrl}
                download={!isExternalResume ? 'Osama_Mohamed_Zaitoun_CV.pdf' : undefined}
                target={isExternalResume ? '_blank' : undefined}
                rel={isExternalResume ? 'noopener noreferrer' : undefined}
                className="hero-cv-link"
              >
                <Download size={18} />
                <span>{t('hero.downloadCv')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
