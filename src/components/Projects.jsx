import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './SocialIcons';
import { ExternalLink, FileText, Star } from 'lucide-react';

export const Projects = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <h2>{t("projects.title")}</h2>
        <p>{t("projects.subtitle")}</p>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '32px',
        }}
      >
        {portfolioData.projects.map((project) => {
          const title = lang === 'ar' ? project.titleAr : project.titleEn;
          const tag = lang === 'ar' ? project.tagAr : project.tagEn;

          return (
            <div
              key={project.id}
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
                  height: '210px',
                  width: '100%',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={project.image}
                  alt={title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                />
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
                    lineHeight: 1.3,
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
                  {project.tech.map((tItem, i) => (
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
                    href={`#/project/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.hash = `#/project/${project.slug}`;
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
                    <span>{t("projects.viewCaseStudy")}</span>
                  </a>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          fontSize: '0.85rem',
                          padding: '10px',
                        }}
                      >
                        <ExternalLink size={14} />
                        <span>{t("projects.liveDemo")}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          fontSize: '0.85rem',
                          padding: '10px',
                        }}
                      >
                        <GithubIcon size={14} />
                        <span>{t("projects.github")}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recruiter Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
