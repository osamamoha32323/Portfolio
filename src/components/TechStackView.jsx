import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { CheckCircle2 } from 'lucide-react';

export const TechStackView = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="tech-stack-stats" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("techStack.title")}</h2>
        <p>{t("techStack.subtitle")}</p>
      </div>

      {/* Categorized Tech Stack Grid with Checkmarks */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        {portfolioData.techStackCategorized.map((cat, idx) => {
          const categoryName = lang === 'ar' ? cat.categoryAr : cat.categoryEn;

          return (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <h3
                style={{
                  fontSize: '1.25rem',
                  marginBottom: '16px',
                  color: 'var(--accent-cyan)',
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: '10px',
                }}
              >
                {categoryName}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: 'var(--text-primary)',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--accent-green)" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
