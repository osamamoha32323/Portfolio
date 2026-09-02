import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Calendar, Rocket, Code, Briefcase, Globe, Shield } from 'lucide-react';

export const Experience = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const milestoneIcons = [
    <Code size={20} color="var(--accent-cyan)" />,
    <Rocket size={20} color="var(--accent-violet)" />,
    <Briefcase size={20} color="var(--accent-green)" />,
    <Globe size={20} color="#f59e0b" />,
    <Rocket size={20} color="#ec4899" />,
    <Shield size={20} color="#3b82f6" />,
  ];

  return (
    <section id="experience" className="section-container">
      <div className="section-header">
        <h2>{t("experience.title")}</h2>
        <p>{t("experience.subtitle")}</p>
      </div>

      <div
        style={{
          maxWidth: '850px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Timeline Grid Flow */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
          }}
        >
          {portfolioData.experienceMilestones.map((milestone, idx) => {
            const title = lang === 'ar' ? milestone.titleAr : milestone.titleEn;
            const desc = lang === 'ar' ? milestone.descAr : milestone.descEn;

            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: '3px solid var(--accent-cyan)',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '14px',
                    }}
                  >
                    <span
                      style={{
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      {milestone.step} • {milestone.period}
                    </span>

                    <div>{milestoneIcons[idx]}</div>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                    {title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
