import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import {
  X,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  Award,
  GraduationCap,
  Briefcase,
  Code,
  Check,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { normalizeExternalUrl, formatDisplayUrl, normalizeAssetUrl } from '../utils/urlHelpers';

export const ResumeModal = ({ isOpen, onClose }) => {
  const { lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const info = portfolioData?.personalInfo || {};
  const about = portfolioData?.about || {};
  const education = portfolioData?.education || {};
  const skills = portfolioData?.techStackCategorized || [];
  const projects = portfolioData?.projects || [];
  const certificates = portfolioData?.realCertificates || [];
  const softSkills = portfolioData?.softSkills || [];

  const fullName = (info.name || 'OSAMA MOHAMED ZAITOUN').toUpperCase();
  const title = info.title || 'Full-Stack Web Developer | Software Engineer';
  const email = (info.email || '').trim();
  const phone = (info.phone || '').trim();
  const portfolioUrl = normalizeExternalUrl(info.portfolioUrl);
  const linkedinUrl = normalizeExternalUrl(info.linkedin);
  const githubUrl = normalizeExternalUrl(info.github);
  const resumeUrl = normalizeAssetUrl(info.resumePdfUrl, '/resume.pdf');
  const isExternalResume = /^https?:\/\//i.test(resumeUrl);

  const summary = [about.paragraph1En, about.paragraph2En].filter(Boolean).join(' ') || info.subtitle || '';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999999,
        background: 'rgba(5, 8, 15, 0.94)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        dir="ltr"
        className="glass-card resume-modal-card"
        style={{
          width: '100%',
          maxWidth: '920px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '36px',
          position: 'relative',
          border: '1px solid var(--border-highlight)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.7)',
          background: '#0a0d16',
          color: '#f8fafc',
          textAlign: 'left',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href={resumeUrl}
              download={!isExternalResume ? 'Osama_Mohamed_Zaitoun_CV.pdf' : undefined}
              target={isExternalResume ? '_blank' : undefined}
              rel={isExternalResume ? 'noopener noreferrer' : undefined}
              className="btn-primary"
              style={{ fontSize: '0.85rem', padding: '8px 18px' }}
            >
              <Download size={15} />
              <span>{isAr ? 'تحميل السيرة الذاتية PDF' : 'Download PDF'}</span>
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{
                fontSize: '0.85rem',
                padding: '8px 16px',
                color: '#e2e8f0',
                borderColor: 'rgba(255,255,255,0.18)',
              }}
            >
              <ExternalLink size={15} />
              <span>{isAr ? 'فتح في تبويب جديد' : 'Open PDF'}</span>
            </a>
          </div>

          <button
            onClick={onClose}
            aria-label="Close resume preview"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#ffffff',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Header Title Section */}
        <div style={{ textAlign: 'center', marginBottom: '26px' }}>
          <h1 style={{ fontSize: '2.1rem', fontWeight: 900, letterSpacing: '0.5px', color: '#ffffff', marginBottom: '6px' }}>
            {fullName}
          </h1>
          <p style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.05rem', marginBottom: '12px' }}>
            {title}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
              color: '#cbd5e1',
              fontSize: '0.86rem',
            }}
          >
            {phone && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Phone size={14} color="#38bdf8" /> {phone}
              </span>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#cbd5e1', textDecoration: 'none' }}
              >
                <Mail size={14} color="#38bdf8" /> {email}
              </a>
            )}
            {portfolioUrl && (
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#38bdf8', textDecoration: 'none' }}
              >
                <Globe size={14} color="#38bdf8" /> {formatDisplayUrl(portfolioUrl)}
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#38bdf8', textDecoration: 'none' }}
              >
                <LinkedinIcon size={14} color="#38bdf8" /> {formatDisplayUrl(linkedinUrl)}
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#38bdf8', textDecoration: 'none' }}
              >
                <GithubIcon size={14} color="#38bdf8" /> {formatDisplayUrl(githubUrl)}
              </a>
            )}
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.1)', margin: '20px 0' }} />

        {/* 1. Professional Summary */}
        {summary && (
          <section style={{ marginBottom: '26px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 }}>
              PROFESSIONAL SUMMARY
            </h3>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, fontSize: '0.93rem' }}>
              {summary}
            </p>
          </section>
        )}

        {/* 2. Education */}
        {(education.university || education.degree) && (
          <section style={{ marginBottom: '26px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <GraduationCap size={19} />
              <span>EDUCATION</span>
            </h3>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px 20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>
                  {education.university}
                </span>
                <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '0.9rem' }}>
                  {education.expectedGraduation}
                </span>
              </div>
              {education.degree && (
                <div style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '4px', fontStyle: 'italic' }}>
                  {education.degree}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. Technical Skills (Live from DB) */}
        {skills.length > 0 && (
          <section style={{ marginBottom: '26px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={19} />
              <span>TECHNICAL SKILLS</span>
            </h3>
            <div className="resume-skills-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 20px', fontSize: '0.9rem' }}>
              {skills.map((cat, idx) => (
                <div key={idx}>
                  <span style={{ color: '#ffffff', fontWeight: 700 }}>{cat.categoryEn || cat.categoryAr}: </span>
                  <span style={{ color: '#cbd5e1' }}>
                    {Array.isArray(cat.items) ? cat.items.filter(Boolean).join(', ') : cat.items}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Professional Projects (Live from DB) */}
        {projects.length > 0 && (
          <section style={{ marginBottom: '26px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Briefcase size={19} />
              <span>PROFESSIONAL PROJECTS</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {projects.map((proj, idx) => {
                const demoHref = normalizeExternalUrl(proj.demoUrl);
                const bullets = Array.isArray(proj.caseStudy?.featuresEn) && proj.caseStudy.featuresEn.length > 0
                  ? proj.caseStudy.featuresEn
                  : (proj.caseStudy?.overviewEn ? [proj.caseStudy.overviewEn] : []);

                return (
                  <div
                    key={proj.id || idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      padding: '18px 20px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
                        {idx + 1}. {proj.titleEn || proj.titleAr}
                      </span>
                      {demoHref && (
                        <a
                          href={demoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#38bdf8', fontSize: '0.86rem', fontWeight: 600, textDecoration: 'none' }}
                        >
                          {formatDisplayUrl(demoHref)}
                        </a>
                      )}
                    </div>
                    {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                      <div style={{ fontSize: '0.85rem', color: '#818cf8', marginBottom: '8px', fontWeight: 600 }}>
                        Technologies: {proj.tech.filter(Boolean).join(', ')}
                      </div>
                    )}
                    {bullets.length > 0 && (
                      <ul style={{ paddingLeft: '18px', margin: 0, color: '#cbd5e1', fontSize: '0.89rem', lineHeight: 1.65 }}>
                        {bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ marginBottom: '3px' }}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 5. Official Certifications (Live from DB) */}
        {certificates.length > 0 && (
          <section style={{ marginBottom: '26px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={19} />
              <span>CERTIFICATIONS</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              {certificates.map((cert, idx) => (
                <div
                  key={cert.id || idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  <div>
                    <strong style={{ color: '#ffffff', fontSize: '0.98rem' }}>{cert.titleEn || cert.titleAr}</strong>
                    <div style={{ color: '#cbd5e1', fontSize: '0.85rem', marginTop: '2px' }}>{cert.issuer}</div>
                  </div>
                  {cert.date && (
                    <span style={{ color: '#34d399', fontWeight: 700, fontSize: '0.88rem' }}>{cert.date}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Soft Skills */}
        {softSkills.length > 0 && (
          <section style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.02rem', color: '#38bdf8', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 }}>
              SOFT SKILLS
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {softSkills.map((skill, i) => (
                <span
                  key={i}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.85rem',
                    color: '#ffffff',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Check size={14} color="#38bdf8" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Close Button */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{
              padding: '10px 28px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#e2e8f0',
              borderColor: 'rgba(255,255,255,0.18)',
            }}
          >
            {isAr ? 'إغلاق السيرة الذاتية' : 'Close Resume'}
          </button>
        </div>

        <style>{`
          @media (max-width: 680px) {
            .resume-modal-card {
              padding: 22px 18px !important;
            }
            .resume-skills-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
};
