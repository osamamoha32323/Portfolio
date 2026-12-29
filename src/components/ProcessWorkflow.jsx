import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { FileSearch, Compass, Code2, ShieldCheck, Rocket, Headphones } from 'lucide-react';

const STEP_ICON_CONFIG = [
  { Icon: FileSearch, color: 'var(--accent-cyan)' },
  { Icon: Compass, color: 'var(--accent-violet)' },
  { Icon: Code2, color: 'var(--accent-green)' },
  { Icon: ShieldCheck, color: '#f59e0b' },
  { Icon: Rocket, color: '#ec4899' },
  { Icon: Headphones, color: '#3b82f6' },
];

export const ProcessWorkflow = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const stepsList = portfolioData?.processSteps || [];

  return (
    <section id="process" className="section-container">
      <div className="section-header">
        <h2>{t('workflow.title')}</h2>
        <p>{t('workflow.subtitle')}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        {stepsList.map((step, idx) => {
          const stepTitle = isAr ? (step.titleAr || step.titleEn) : (step.titleEn || step.titleAr);
          const stepDesc = isAr ? (step.descAr || step.descEn) : (step.descEn || step.descAr);
          const { Icon, color } = STEP_ICON_CONFIG[idx % STEP_ICON_CONFIG.length];

          return (
            <div
              key={step.id || idx}
              className="glass-card"
              style={{
                padding: '28px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontSize: '1.15rem' }}>{stepTitle}</h3>
              </div>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.92rem',
                  lineHeight: 1.65,
                }}
              >
                {stepDesc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
