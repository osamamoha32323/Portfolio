import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { FolderGit2, Award, Calendar, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const About = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const defaultStats = [
    {
      icon: <FolderGit2 size={26} color="var(--accent-cyan)" />,
      value: "3+",
      label: t("about.stats.projects"),
    },
    {
      icon: <Award size={26} color="var(--accent-violet)" />,
      value: "2+",
      label: t("about.stats.certificates"),
    },
    {
      icon: <Calendar size={26} color="var(--accent-green)" />,
      value: "4+",
      label: t("about.stats.tech"),
    },
    {
      icon: <HeartHandshake size={26} color="#ec4899" />,
      value: "100%",
      label: t("about.stats.commitment"),
    },
  ];

  const stats = (portfolioData.stats && portfolioData.stats.length > 0)
    ? portfolioData.stats.map((st, idx) => ({
        icon: defaultStats[idx % defaultStats.length]?.icon || <Award size={26} color="var(--accent-cyan)" />,
        value: st.value,
        label: isAr ? (st.labelAr || st.label?.ar || st.labelEn || st.label?.en) : (st.labelEn || st.label?.en || st.labelAr || st.label?.ar),
      }))
    : defaultStats;

  return (
    <section id="about" className="section-container">
      <div className="section-header">
        <h2>{t("about.title")}</h2>
        <p>{t("about.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'center',
        }}
        className="about-grid"
      >
        {/* Bio Narrative */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>
            Building <span className="gradient-text">Scalable & Secure</span> Web Applications
          </h3>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: '20px',
            }}
          >
            {t("about.paragraph1")}
          </p>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}
          >
            {t("about.paragraph2")}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
              <CheckCircle2 size={18} color="var(--accent-cyan)" />
              <span>Full Stack Development (React, Node.js, Express, PostgreSQL)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
              <CheckCircle2 size={18} color="var(--accent-cyan)" />
              <span>Python Automation & Intelligent Scraping Systems</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
              <CheckCircle2 size={18} color="var(--accent-cyan)" />
              <span>Cybersecurity Principles & OWASP Security Compliance</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                textAlign: 'center',
                padding: '30px 20px',
              }}
            >
              <div style={{ marginBottom: '12px' }}>{stat.icon}</div>
              <div
                style={{
                  fontSize: '2.4rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '4px',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
