import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Mail, MessageCircle, Download } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        padding: '60px 24px 30px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '30px',
          textAlign: 'center',
        }}
      >
        {/* Brand */}
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
          <span className="gradient-text">{portfolioData.personalInfo.name}</span>
        </h2>

        <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', fontSize: '0.95rem' }}>
          {t("hero.tagline")}
        </p>

        {/* Social Icons */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <a
            href={portfolioData.personalInfo.github}
            target="_blank"
            rel="noreferrer"
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '12px',
              borderRadius: '50%',
              display: 'flex',
              transition: 'var(--transition-smooth)',
            }}
          >
            <GithubIcon size={20} />
          </a>

          <a
            href={portfolioData.personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '12px',
              borderRadius: '50%',
              display: 'flex',
              transition: 'var(--transition-smooth)',
            }}
          >
            <LinkedinIcon size={20} />
          </a>

          <a
            href={portfolioData.personalInfo.upwork}
            target="_blank"
            rel="noreferrer"
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '12px',
              borderRadius: '50%',
              display: 'flex',
              transition: 'var(--transition-smooth)',
            }}
          >
            <MessageCircle size={20} />
          </a>

          <a
            href={`mailto:${portfolioData.personalInfo.email}`}
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '12px',
              borderRadius: '50%',
              display: 'flex',
              transition: 'var(--transition-smooth)',
            }}
          >
            <Mail size={20} />
          </a>
        </div>

        <hr style={{ width: '100%', borderColor: 'var(--border-color)', margin: '10px 0' }} />

        {/* Copyright */}
        <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          © {new Date().getFullYear()} {portfolioData.personalInfo.name}. {t("footer.rights")} {t("footer.designedBy")}
        </div>
      </div>
    </footer>
  );
};
