import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Mail, MessageCircle, Briefcase } from 'lucide-react';
import { normalizeExternalUrl } from '../utils/urlHelpers';

export const Footer = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const info = portfolioData?.personalInfo || {};
  const displayName = info.name || 'Osama Mohamed Zaitoun';
  const brandName = isAr ? (info.brandNameAr || info.brandName || t('nav.brand')) : (info.brandName || t('nav.brand'));
  const tagline = isAr ? (info.titleAr || t('hero.tagline')) : (info.title || t('hero.tagline'));

  const githubUrl = normalizeExternalUrl(info.github);
  const linkedinUrl = normalizeExternalUrl(info.linkedin);
  const whatsappUrl = normalizeExternalUrl(info.whatsapp);
  const upworkUrl = normalizeExternalUrl(info.upwork);
  const email = (info.email || '').trim();

  const socialItems = [
    githubUrl && {
      key: 'github',
      href: githubUrl,
      label: 'GitHub',
      icon: <GithubIcon size={20} />,
      external: true,
    },
    linkedinUrl && {
      key: 'linkedin',
      href: linkedinUrl,
      label: 'LinkedIn',
      icon: <LinkedinIcon size={20} />,
      external: true,
    },
    whatsappUrl && {
      key: 'whatsapp',
      href: whatsappUrl,
      label: 'WhatsApp',
      icon: <MessageCircle size={20} />,
      external: true,
    },
    upworkUrl && {
      key: 'upwork',
      href: upworkUrl,
      label: 'Upwork',
      icon: <Briefcase size={20} />,
      external: true,
    },
    email && {
      key: 'email',
      href: `mailto:${email}`,
      label: 'Email',
      icon: <Mail size={20} />,
      external: false,
    },
  ].filter(Boolean);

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
          gap: '26px',
          textAlign: 'center',
        }}
      >
        {/* Brand */}
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
          <span className="gradient-text">{displayName}</span>
        </h2>

        <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: '0.95rem' }}>
          {tagline}
        </p>

        {/* Live Social Icons from Database */}
        {socialItems.length > 0 && (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {socialItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="footer-social-btn"
              >
                {item.icon}
              </a>
            ))}
          </div>
        )}

        <hr style={{ width: '100%', borderColor: 'var(--border-color)', margin: '10px 0' }} />

        {/* Copyright */}
        <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          © {new Date().getFullYear()} {displayName}. {t('footer.rights')} {t('footer.designedBy')} {brandName}.
        </div>
      </div>
    </footer>
  );
};
