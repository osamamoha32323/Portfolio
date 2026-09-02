import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ShieldCheck, Eye, X } from 'lucide-react';

export const Certificates = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const [selectedCertImage, setSelectedCertImage] = useState(null);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedCertImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCertImage]);

  return (
    <section id="certificates" className="section-container" style={{ paddingTop: '40px' }}>
      <div className="section-header">
        <h2>{t("certificates.title")}</h2>
        <p>{t("certificates.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '28px',
        }}
      >
        {portfolioData.realCertificates.map((cert) => {
          const title = lang === 'ar' ? cert.titleAr : cert.titleEn;

          return (
            <div key={cert.id} className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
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
                  src={cert.image || '/images/cert-cisco-networking.png'}
                  alt={title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=800&auto=format&fit=crop';
                  }}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.03)')}
                  onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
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
                    <span>{lang === 'ar' ? 'عرض الشهادة بالكامل' : 'View Full Certificate'}</span>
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
                  Date: {cert.date} | ID: {cert.credentialId}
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
                    <span>Official Credential</span>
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
            background: 'rgba(3, 5, 10, 0.98)',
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
              src={selectedCertImage.image || '/images/cert-cisco-networking.png'}
              alt={selectedCertImage.titleEn}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=800&auto=format&fit=crop';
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
