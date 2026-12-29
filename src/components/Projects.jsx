import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon } from './SocialIcons';
import { ExternalLink, Star } from 'lucide-react';
import { normalizeExternalUrl, normalizeAssetUrl } from '../utils/urlHelpers';

const FALLBACK_PROJECT_IMG =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop';

export const Projects = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const projects = portfolioData?.projects || [];

  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <h2>{t('projects.title')}</h2>
        <p>{t('projects.subtitle')}</p>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
        }}
      >
        {projects.map((project) => {
          const title = lang === 'ar' ? (project.titleAr || project.titleEn) : (project.titleEn || project.titleAr);
          const tag = lang === 'ar' ? (project.tagAr || project.tagEn) : (project.tagEn || project.tagAr);
          const demoHref = normalizeExternalUrl(project.demoUrl);
          const githubHref = normalizeExternalUrl(project.githubUrl);
          const coverImg = normalizeAssetUrl(project.image, FALLBACK_PROJECT_IMG);
          const techList = Array.isArray(project.tech) ? project.tech.filter(Boolean) : [];
          const slug = project.slug || project.id;

          return (
            <div
              key={project.id || slug}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                padding: 0,
              }}
            >
              {/* Cover Image Container */}
              <div
                style={{
                  position: 'relative',
                  height: '215px',
                  width: '100%',
                  overflow: 'hidden',
                  background: 'var(--bg-secondary)',
                }}
              >
                <img
                  src={coverImg}
                  alt={title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_PROJECT_IMG;
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {tag && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: lang === 'ar' ? 'auto' : '16px',
                      left: lang === 'ar' ? '16px' : 'auto',
                      background: 'rgba(10, 13, 20, 0.85)',
                      backdropFilter: 'blur(8px)',
                      color: 'var(--accent-cyan)',
                      border: '1px solid var(--border-color)',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    {tag}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1,
                }}
              >
                <h3
                  style={{
                    fontSize: '1.35rem',
                    marginBottom: '12px',
                    lineHeight: 1.35,
                  }}
                >
                  {title}
                </h3>

                {/* Tech Pills */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '24px',
                  }}
                >
                  {techList.map((tItem, i) => (
                    <span
                      key={i}
                      style={{
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        fontWeight: 500,
                      }}
                    >
                      {tItem}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <a
                    href={`#/project/${slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.hash = `#/project/${slug}`;
                    }}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      fontSize: '0.92rem',
                      padding: '12px',
                      textDecoration: 'none',
                    }}
                  >
                    <Star size={16} fill="currentColor" />
                    <span>{t('projects.viewCaseStudy')}</span>
                  </a>

                  {(demoHref || githubHref) && (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {demoHref && (
                        <a
                          href={demoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{
                            flex: 1,
                            justifyContent: 'center',
                            fontSize: '0.85rem',
                            padding: '10px',
                          }}
                        >
                          <ExternalLink size={14} />
                          <span>{t('projects.liveDemo')}</span>
                        </a>
                      )}
                      {githubHref && (
                        <a
                          href={githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                          style={{
                            flex: 1,
                            justifyContent: 'center',
                            fontSize: '0.85rem',
                            padding: '10px',
                          }}
                        >
                          <GithubIcon size={14} />
                          <span>{t('projects.github')}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
