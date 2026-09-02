import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { ShieldCheck, Cloud, Lock, Server, Cpu, Terminal, Network } from 'lucide-react';

export const ContinuousLearning = () => {
  const { t, lang } = useLanguage();

  const icons = [
    <ShieldCheck size={22} color="var(--accent-cyan)" />,
    <Lock size={22} color="#ec4899" />,
    <ShieldCheck size={22} color="var(--accent-green)" />,
    <Cloud size={22} color="#3b82f6" />,
    <Terminal size={22} color="#f59e0b" />,
    <Cpu size={22} color="var(--accent-violet)" />,
    <Network size={22} color="#10b981" />,
  ];

  return (
    <section id="continuous-learning" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("learning.title")}</h2>
        <p>{t("learning.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
        }}
      >
        {portfolioData.continuousLearning.map((item, idx) => {
          const name = lang === 'ar' ? item.nameAr : item.nameEn;

          return (
            <div
              key={idx}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px',
              }}
            >
              <div
                style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  padding: '10px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                {icons[idx] || <ShieldCheck size={22} />}
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{name}</h4>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--accent-cyan)',
                    fontWeight: 500,
                  }}
                >
                  {item.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
