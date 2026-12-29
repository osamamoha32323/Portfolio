import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Rocket, Code, Briefcase, Globe, Shield, GraduationCap } from 'lucide-react';

const MILESTONE_ICON_CONFIG = [
  { Icon: Code, color: 'var(--accent-cyan)' },
  { Icon: GraduationCap, color: 'var(--accent-violet)' },
  { Icon: Briefcase, color: 'var(--accent-green)' },
  { Icon: Globe, color: '#f59e0b' },
  { Icon: Rocket, color: '#ec4899' },
  { Icon: Shield, color: '#3b82f6' },
];

export const Experience = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const milestones = portfolioData?.experienceMilestones || [];

  return (
    <section id="experience" className="section-container">
      <div className="section-header">
        <h2>{t('experience.title')}</h2>
        <p>{t('experience.subtitle')}</p>
      </div>

      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '24px',
          }}
        >
          {milestones.map((milestone, idx) => {
            const title =
              lang === 'ar'
                ? (milestone.titleAr || milestone.titleEn)
                : (milestone.titleEn || milestone.titleAr);
            const desc =
              lang === 'ar'
                ? (milestone.descAr || milestone.descEn)
                : (milestone.descEn || milestone.descAr);
            const stepLabel = milestone.step || String(idx + 1).padStart(2, '0');
            const { Icon, color } = MILESTONE_ICON_CONFIG[idx % MILESTONE_ICON_CONFIG.length];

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
                      {stepLabel} • {milestone.period}
                    </span>

                    <div>
                      <Icon size={20} color={color} />
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', marginBottom: '10px' }}>
                    {title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      lineHeight: 1.65,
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
