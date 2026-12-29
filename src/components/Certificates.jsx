import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ShieldCheck, Eye, X } from 'lucide-react';
import { normalizeAssetUrl } from '../utils/urlHelpers';

export const Certificates = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const [selectedCertImage, setSelectedCertImage] = useState(null);

  // Lock body scroll & support Escape key when modal is open
  useEffect(() => {
    if (!selectedCertImage) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedCertImage(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedCertImage]);

  const certificates = portfolioData?.realCertificates || [];

  const getFallbackImage = (cert) => {
    if (cert?.id === 'aastmt-python') return '/images/cert-python-aastmt.png';
    return '/images/cert-cisco-networking.png';
  };

  return (
    <section id="certificates" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t('certificates.title')}</h2>
        <p>{t('certificates.subtitle')}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px',
        }}
      >
        {certificates.map((cert, idx) => {
          const title = lang === 'ar' ? (cert.titleAr || cert.titleEn) : (cert.titleEn || cert.titleAr);
          const fallbackImg = getFallbackImage(cert);
          const certImg = normalizeAssetUrl(cert.image, fallbackImg);

          return (
            <div key={cert.id || idx} className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              {/* Certificate Image Thumbnail */}
              <div
                style={{
                  height: '220px',
                  width: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px',
                }}
                onClick={() => setSelectedCertImage(cert)}
              >
                <img
                  src={certImg}
                  alt={title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackImg;
                  }}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                >
                  <span
                    className="btn-primary"
                    style={{ padding: '8px 16px', fontSize: '0.82rem' }}
                  >
                    <Eye size={16} />
                    <span>{t('certificates.viewCredential')}</span>
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div style={{ padding: '24px' }}>
                <div
                  style={{
                    color: 'var(--accent-cyan)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    marginBottom: '4px',
                  }}
                >
                  {cert.issuer}
                </div>

                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{title}</h3>

                <div
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.82rem',
                    marginBottom: '16px',
                  }}
                >
                  {cert.date && (
                    <span>{t('certificates.dateLabel')}: {cert.date}</span>
                  )}
                  {cert.date && cert.credentialId && <span> | </span>}
                  {cert.credentialId && (
                    <span>{t('certificates.idLabel')}: {cert.credentialId}</span>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.85rem',
                      color: 'var(--accent-green)',
                      fontWeight: 600,
                    }}
                  >
                    <ShieldCheck size={16} />
                    <span>{t('certificates.officialCredential')}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Image Modal Preview Rendered at Body via Portal */}
      {selectedCertImage && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99999999,
            background: 'rgba(3, 5, 10, 0.96)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setSelectedCertImage(null)}
        >
          {/* Top Floating Control Bar */}
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: lang === 'ar' ? 'auto' : '24px',
              left: lang === 'ar' ? '24px' : 'auto',
              zIndex: 100000000,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <button
              onClick={() => setSelectedCertImage(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'rgba(239, 68, 68, 0.95)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                padding: '10px 20px',
                borderRadius: '999px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.9rem',
                boxShadow: '0 8px 25px rgba(239, 68, 68, 0.5)',
                transition: 'all 0.2s ease',
              }}
            >
              <X size={20} />
              <span>{lang === 'ar' ? 'إغلاق المعاينة' : 'Close Preview'}</span>
            </button>
          </div>

          {/* Centered Image Viewport */}
          <div
            style={{
              position: 'relative',
              maxWidth: '92vw',
              maxHeight: '84vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={normalizeAssetUrl(selectedCertImage.image, getFallbackImage(selectedCertImage))}
              alt={selectedCertImage.titleEn || selectedCertImage.titleAr}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getFallbackImage(selectedCertImage);
              }}
              style={{
                maxWidth: '92vw',
                maxHeight: '84vh',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 30px 70px rgba(0, 0, 0, 0.95), 0 0 50px rgba(56, 189, 248, 0.25)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};
