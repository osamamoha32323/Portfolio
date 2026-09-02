import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { Layout, Server, Database, Shield, Wrench, Code2 } from 'lucide-react';

export const Skills = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState(0);

  const categoryIcons = [
    <Layout size={20} />,
    <Server size={20} />,
    <Database size={20} />,
    <Shield size={20} />,
    <Wrench size={20} />,
  ];

  const categories = portfolioData.techStackCategorized || portfolioData.skills || [];
  const currentCat = categories[activeCategory] || categories[0];

  return (
    <section id="skills" className="section-container">
      <div className="section-header">
        <h2>{t("skills.title")}</h2>
        <p>{t("skills.subtitle")}</p>
      </div>

      {/* Category Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '40px',
        }}
      >
        {categories.map((cat, idx) => {
          const categoryName = lang === 'ar' ? (cat.categoryAr || cat.categoryEn) : (cat.categoryEn || cat.categoryAr);
          const isActive = activeCategory === idx;

          return (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 22px',
                borderRadius: 'var(--radius-full)',
                border: isActive ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(56,189,248,0.15), rgba(129,140,248,0.15))'
                  : 'var(--bg-glass)',
                color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
              }}
            >
              {categoryIcons[idx] || <Code2 size={20} />}
              <span>{categoryName}</span>
            </button>
          );
        })}
      </div>

      {/* Active Skills Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
        }}
      >
        {(currentCat?.items || []).map((skill, idx) => {
          const skillName = typeof skill === 'string' ? skill : skill.name;
          const level = typeof skill === 'object' && skill.level ? skill.level : 90;

          return (
            <div key={idx} className="glass-card" style={{ padding: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{skillName}</h4>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--accent-cyan)',
                    background: 'var(--bg-glass)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  Verified
                </span>
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  height: '6px',
                  width: '100%',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${level}%`,
                    background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 0.8s ease',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
