import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Mail, MessageCircle, CheckCircle2, Phone, Send, Download, MapPin, AlertCircle, Briefcase, Globe } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { normalizeExternalUrl, formatDisplayUrl, normalizePhoneHref, normalizeAssetUrl } from '../utils/urlHelpers';

export const Contact = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', country: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const info = portfolioData?.personalInfo || {};
  const availability = isAr
    ? (info.availabilityAr || info.availability || t('contact.availableText'))
    : (info.availability || t('contact.availableText'));

  const resumeUrl = normalizeAssetUrl(info.resumePdfUrl, '/resume.pdf');
  const isExternalResume = /^https?:\/\//i.test(resumeUrl);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      country: formData.country.trim() || null,
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (!cleaned.name || !cleaned.email || !cleaned.phone || !cleaned.subject || !cleaned.message) {
      setStatus('error');
      setErrorMsg(isAr ? 'يرجى ملء جميع الحقول المطلوبة.' : 'Please fill in all required fields.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    try {
      const { error } = await supabase.from('contact_requests').insert([{
        ...cleaned,
        is_read: false,
      }]);
      if (error) throw error;
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', country: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err?.message || t('contact.errorFallback'));
    }
  };

  const email = (info.email || '').trim();
  const phone = (info.phone || '').trim();
  const linkedinUrl = normalizeExternalUrl(info.linkedin);
  const githubUrl = normalizeExternalUrl(info.github);
  const portfolioUrl = normalizeExternalUrl(info.portfolioUrl);
  const upworkUrl = normalizeExternalUrl(info.upwork);
  const whatsappUrl = normalizeExternalUrl(info.whatsapp);

  const socialLinks = [
    email && {
      key: 'email',
      icon: <Mail size={18} />,
      label: isAr ? 'البريد الإلكتروني' : 'Email',
      text: email,
      href: `mailto:${email}`,
      external: false,
    },
    phone && {
      key: 'phone',
      icon: <Phone size={18} />,
      label: isAr ? 'الهاتف' : 'Phone',
      text: phone,
      href: normalizePhoneHref(phone),
      external: false,
    },
    linkedinUrl && {
      key: 'linkedin',
      icon: <LinkedinIcon size={18} />,
      label: 'LinkedIn',
      text: formatDisplayUrl(linkedinUrl),
      href: linkedinUrl,
      external: true,
    },
    githubUrl && {
      key: 'github',
      icon: <GithubIcon size={18} />,
      label: 'GitHub',
      text: formatDisplayUrl(githubUrl),
      href: githubUrl,
      external: true,
    },
    portfolioUrl && {
      key: 'portfolio',
      icon: <Globe size={18} />,
      label: isAr ? 'الموقع' : 'Portfolio',
      text: formatDisplayUrl(portfolioUrl),
      href: portfolioUrl,
      external: true,
    },
    upworkUrl && {
      key: 'upwork',
      icon: <Briefcase size={18} />,
      label: 'Upwork',
      text: formatDisplayUrl(upworkUrl),
      href: upworkUrl,
      external: true,
    },
    whatsappUrl && {
      key: 'whatsapp',
      icon: <MessageCircle size={18} />,
      label: 'WhatsApp',
      text: formatDisplayUrl(whatsappUrl),
      href: whatsappUrl,
      external: true,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="section-container">
      <div className="section-header">
        <h2>{t('contact.title')}</h2>
        <p>{t('contact.subtitle')}</p>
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
              borderLeft: isAr ? 'none' : '4px solid #22c55e',
              borderRight: isAr ? '4px solid #22c55e' : 'none',
              padding: '24px',
            }}
          >
            <h4 style={{ fontSize: '1.05rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
              {t('contact.availabilityTitle')}
            </h4>
            <p style={{ color: 'var(--accent-green)', fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  boxShadow: '0 0 8px #22c55e',
                  flexShrink: 0,
                }}
              />
              <span>{availability}</span>
            </p>
          </div>

          {/* Direct Channels */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
              {t('contact.infoTitle')}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {socialLinks.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="contact-channel-link"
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
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <span style={{ wordBreak: 'break-word' }}>
                    <strong>{item.label}:</strong>{' '}
                    <span dir="ltr" style={{ unicodeBidi: 'embed' }}>{item.text}</span>
                  </span>
                </a>
              ))}
            </div>

            <div style={{ marginTop: '28px' }}>
              <a
                href={resumeUrl}
                download={!isExternalResume ? 'Osama_Mohamed_Zaitoun_CV.pdf' : undefined}
                target={isExternalResume ? '_blank' : undefined}
                rel={isExternalResume ? 'noopener noreferrer' : undefined}
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Download size={18} />
                <span>{t('hero.downloadCv')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="glass-card" style={{ padding: '36px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t('contact.name')}
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t('contact.namePlaceholder')}
                className="form-field"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="contact-two-col">
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  required
                  maxLength={150}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t('contact.emailPlaceholder')}
                  className="form-field"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                  <Phone size={14} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: '4px' }} />
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  required
                  maxLength={40}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t('contact.phonePlaceholder')}
                  className="form-field"
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                <MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: '4px' }} />
                {t('contact.country')}{' '}
                <span style={{ fontSize: '0.78rem', opacity: 0.7 }}>{t('contact.optional')}</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder={t('contact.countryPlaceholder')}
                className="form-field"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t('contact.subject')}
              </label>
              <input
                type="text"
                required
                maxLength={180}
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder={t('contact.subjectPlaceholder')}
                className="form-field"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
                {t('contact.message')}
              </label>
              <textarea
                rows={5}
                required
                maxLength={2500}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t('contact.messagePlaceholder')}
                className="form-field"
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary"
              style={{ justifyContent: 'center', fontSize: '1rem', padding: '14px', opacity: status === 'sending' ? 0.75 : 1 }}
            >
              {status === 'sending' ? (
                <span>{t('contact.sending')}</span>
              ) : (
                <>
                  <Send size={18} />
                  <span>{t('contact.send')}</span>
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
                  marginTop: '6px',
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                <span>{t('contact.success')}</span>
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
                  marginTop: '6px',
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        .contact-channel-link {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.92rem;
          font-weight: 500;
          padding: 8px;
          border-radius: var(--radius-sm);
          transition: var(--transition-smooth);
        }
        .contact-channel-link:hover {
          color: var(--accent-cyan);
          background: var(--bg-glass);
        }
        .form-field {
          width: 100%;
          padding: 14px 18px;
          border-radius: var(--radius-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          transition: var(--transition-smooth);
        }
        .form-field:focus {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }
        @media (max-width: 850px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .contact-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
