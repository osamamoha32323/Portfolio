import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { CheckCircle2 } from 'lucide-react';

export const TechStackView = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();

  const categories = portfolioData?.techStackCategorized || [];

  return (
    <section id="skills" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t('techStack.title')}</h2>
        <p>{t('techStack.subtitle')}</p>
      </div>

      {/* Categorized Tech Stack Grid with Checkmarks */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px',
        }}
      >
        {categories.map((cat, idx) => {
          const categoryName =
            lang === 'ar'
              ? (cat.categoryAr || cat.categoryEn)
              : (cat.categoryEn || cat.categoryAr);
          const items = (Array.isArray(cat.items) ? cat.items : []).filter(Boolean);

          return (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <h3
                style={{
                  fontSize: '1.2rem',
                  marginBottom: '16px',
                  color: 'var(--accent-cyan)',
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: '10px',
                }}
              >
                {categoryName}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' }}>
                {items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--accent-green)" style={{ flexShrink: 0 }} />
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
