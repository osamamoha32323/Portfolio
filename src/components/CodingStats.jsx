import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GitCommit, GitPullRequest, Code2, ShieldAlert } from 'lucide-react';

export const CodingStats = () => {
  const { t } = useLanguage();

  const metrics = [
    { icon: <GitCommit size={24} color="var(--accent-cyan)" />, value: "480+", label: t("stats.commits") },
    { icon: <GitPullRequest size={24} color="var(--accent-violet)" />, value: "15+", label: t("stats.repos") },
    { icon: <Code2 size={24} color="var(--accent-green)" />, value: "320+", label: t("stats.contributions") },
    { icon: <ShieldAlert size={24} color="#f59e0b" />, value: "100%", label: "Security Compliant" },
  ];

  const languages = [
    { name: "JavaScript / React", percentage: 45, color: "#f7df1e" },
    { name: "Python / Automation", percentage: 30, color: "#3776ab" },
    { name: "Node.js & Express", percentage: 15, color: "#68a063" },
    { name: "PostgreSQL & SQL", percentage: 10, color: "#336791" },
  ];

  return (
    <section id="coding-stats" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("stats.title")}</h2>
        <p>{t("stats.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px',
        }}
        className="stats-grid"
      >
        {/* Metrics Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}
        >
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px 20px',
              }}
            >
              <div
                style={{
                  background: 'var(--bg-glass)',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                {m.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{m.value}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{m.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Languages Breakdown */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
            {t("stats.languages")}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {languages.map((lang, idx) => (
              <div key={idx}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                  }}
                >
                  <span>{lang.name}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{lang.percentage}%</span>
                </div>
                <div
                  style={{
                    height: '8px',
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
                      width: `${lang.percentage}%`,
                      backgroundColor: lang.color,
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 1s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 850px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
