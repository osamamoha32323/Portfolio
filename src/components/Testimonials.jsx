import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Building2 } from 'lucide-react';

export const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("testimonials.title")}</h2>
        <p>{t("testimonials.subtitle")}</p>
      </div>

      <div
        className="glass-card"
        style={{
          maxWidth: '750px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '48px 32px',
          border: '1px solid var(--border-highlight)',
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
          }}
        >
          <Building2 size={28} color="var(--accent-cyan)" />
        </div>

        <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', color: 'var(--text-primary)' }}>
          {t("testimonials.partnershipText")}
        </h3>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            lineHeight: 1.7,
            maxWidth: '550px',
            margin: '0 auto 24px auto',
          }}
        >
          I work closely with business founders and project leads to deliver reliable web systems, custom automation tools, and secure web solutions.
        </p>

        <a
          href="#contact"
          className="btn-primary"
          style={{ padding: '12px 24px', fontSize: '0.92rem' }}
        >
          <Sparkles size={16} />
          <span>{t("contact.send")}</span>
        </a>
      </div>
    </section>
  );
};
