import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { BookOpen, Clock, ArrowRight, X } from 'lucide-react';

export const Articles = () => {
  const { t, lang } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="articles" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("blog.title")}</h2>
        <p>{t("blog.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
        }}
      >
        {portfolioData.articles.map((art) => {
          const title = lang === 'ar' ? art.titleAr : art.titleEn;
          const summary = lang === 'ar' ? art.summaryAr : art.summaryEn;

          return (
            <div
              key={art.id}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: 'var(--text-muted)',
                    fontSize: '0.82rem',
                    marginBottom: '14px',
                  }}
                >
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{art.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {art.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', lineHeight: 1.4 }}>
                  {title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                    marginBottom: '20px',
                  }}
                >
                  {summary}
                </p>
              </div>

              <button
                onClick={() => setSelectedArticle(art)}
                className="btn-secondary"
                style={{
                  justifyContent: 'center',
                  fontSize: '0.88rem',
                  padding: '10px',
                }}
              >
                <span>{t("blog.readArticle")}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 2000,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '800px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '40px',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: lang === 'ar' ? 'auto' : '20px',
                left: lang === 'ar' ? '20px' : 'auto',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                padding: '8px',
                borderRadius: '50%',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <span style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.85rem' }}>
              Technical Note • {selectedArticle.date}
            </span>

            <h1 style={{ fontSize: '1.8rem', margin: '10px 0 20px 0' }}>
              {lang === 'ar' ? selectedArticle.titleAr : selectedArticle.titleEn}
            </h1>

            <div
              style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                fontSize: '1rem',
                whiteSpace: 'pre-line',
              }}
            >
              {lang === 'ar' ? selectedArticle.contentAr : selectedArticle.contentEn}
            </div>

            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <button onClick={() => setSelectedArticle(null)} className="btn-secondary">
                {t("blog.backToBlog")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
