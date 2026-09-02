import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Mail, MessageCircle, CheckCircle2, Phone, CalendarCheck, Download, MapPin, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export const Contact = () => {
  const { t } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', country: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      const { error } = await supabase.from('contact_requests').insert([{
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        country: formData.country || null,
        subject: formData.subject,
        message: formData.message,
        is_read: false,
      }]);
      if (error) throw error;
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', country: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'حدث خطأ، حاول مرة أخرى');
    }
  };

  const socialLinks = [
    { icon: <Mail size={18} />, label: "Email", text: portfolioData.personalInfo.email, href: `mailto:${portfolioData.personalInfo.email}` },
    { icon: <Phone size={18} />, label: "Phone", text: portfolioData.personalInfo.phone, href: `tel:${portfolioData.personalInfo.phone}` },
    { icon: <LinkedinIcon size={18} />, label: "LinkedIn", text: "linkedin.com/in/osamamohamed", href: portfolioData.personalInfo.linkedin },
    { icon: <GithubIcon size={18} />, label: "GitHub", text: "github.com/osama-mohamed", href: portfolioData.personalInfo.github },
    { icon: <MessageCircle size={18} />, label: "Upwork", text: "upwork.com/freelancers/~osamamohamed", href: portfolioData.personalInfo.upwork },
    { icon: <MessageCircle size={18} />, label: "WhatsApp", text: "wa.me/201556701167", href: portfolioData.personalInfo.whatsapp },
  ];

  return (
    <section id="contact" className="section-container">
      <div className="section-header">
        <h2>{t("contact.title")}</h2>
        <p>{t("contact.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '40px',
        }}
        className="contact-grid"
      >
        {/* Info Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Availability Box */}
          <div
            className="glass-card"
            style={{
              borderLeft: '4px solid #22c55e',
              padding: '24px',
            }}
          >
            <h4 style={{ fontSize: '1.05rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
              {t("contact.availabilityTitle")}
            </h4>
            <p style={{ color: 'var(--accent-green)', fontWeight: 600, fontSize: '0.95rem' }}>
              {t("contact.availableText")}
            </p>
          </div>

          {/* Direct Channels */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
              {t("contact.infoTitle")}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {socialLinks.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'var(--transition-smooth)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <div
                    style={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      padding: '8px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </div>
                  <span><strong>{item.label}:</strong> {item.text}</span>
                </a>
              ))}
            </div>

            <div style={{ marginTop: '28px' }}>
              <a
                href={portfolioData?.personalInfo?.resumePdfUrl || "/resume.pdf"}
                download="Osama_Mohamed_Resume.pdf"
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Download size={18} />
                <span>{t("hero.downloadCv")}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Schedule a Meeting Form Column */}
        <div className="glass-card" style={{ padding: '36px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t("contact.name")}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. John Doe"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                  {t("contact.email")}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                  <Phone size={14} style={{ display: 'inline', marginLeft: '4px' }} />
                  {' '}{t("contact.phone") || 'رقم الهاتف'}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+20 1xx xxxx xxxx"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                <MapPin size={14} style={{ display: 'inline', marginLeft: '4px' }} />
                {' '}{t("contact.country") || 'الدولة / البلد'} <span style={{ fontSize: '0.78rem', opacity: 0.6 }}>(اختياري)</span>
              </label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="e.g. Egypt, Saudi Arabia, UAE..."
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t("contact.subject")}
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Full Stack Web App / Upwork Freelance Consultation"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t("contact.message")}
              </label>
              <textarea
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share project requirements, proposed meeting time, and scope..."
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary"
              style={{ justifyContent: 'center', fontSize: '1rem', padding: '14px' }}
            >
              {status === 'sending' ? (
                <span>{t("contact.sending")}</span>
              ) : (
                <>
                  <CalendarCheck size={18} />
                  <span>{t("contact.send")}</span>
                </>
              )}
            </button>

            {status === 'success' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--accent-green)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  marginTop: '10px',
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <CheckCircle2 size={18} />
                <span>{t("contact.success") || 'تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.'}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#ef4444',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  marginTop: '10px',
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <AlertCircle size={18} />
                <span>{errorMsg}</span>
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 850px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
