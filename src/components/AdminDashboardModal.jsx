import React, { useState } from 'react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { useLanguage } from '../context/LanguageContext';
import { AdminControlContent } from './AdminControlContent';
import {
  X,
  Lock,
  Unlock,
  Save,
  Globe
} from 'lucide-react';

export const AdminDashboardModal = ({ isOpen, onClose }) => {
  const { portfolioData, updateData, resetToDefault, exportDataJSON } = usePortfolioData();
  const { lang, toggleLanguage } = useLanguage();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Form State
  const [formData, setFormData] = useState(portfolioData);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  // Handle Login Unlock
  const handleLogin = (e) => {
    e.preventDefault();
    if (
      emailInput.trim().toLowerCase() === 'osama.mohamedr3d33@gmail.com' &&
      passwordInput === 'Qq102030@'
    ) {
      setIsAuthenticated(true);
      setAuthError(false);
      setFormData(portfolioData);
    } else {
      setAuthError(true);
    }
  };

  // Handle Save (Async Supabase Sync)
  const handleSaveAll = async () => {
    setIsSaving(true);
    await updateData(formData);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  // Helper for image file to Base64
  const handleImageUpload = (fieldPath, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      updateNestedState(fieldPath, base64String);
    };
    reader.readAsDataURL(file);
  };

  // Update nested property in state
  const updateNestedState = (path, value) => {
    const keys = path.split('.');
    setFormData((prev) => {
      const newObj = JSON.parse(JSON.stringify(prev));
      let current = newObj;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newObj;
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(10, 13, 20, 0.88)',
        backdropFilter: 'blur(16px)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '1280px',
          height: '90vh',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
          border: '1px solid var(--border-highlight)',
          boxShadow: 'var(--shadow-lg)',
          background: 'var(--bg-primary)',
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-secondary)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                color: '#fff',
                display: 'flex',
              }}
            >
              {isAuthenticated ? <Unlock size={20} /> : <Lock size={20} />}
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                {isAuthenticated ? 'Portfolio Admin Control Center' : 'Admin Security Authentication'}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {isAuthenticated
                  ? 'Live Edit & Manage All 7 Portfolio Sections'
                  : 'Enter Admin Credentials to Edit Portfolio Content'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={toggleLanguage}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                fontWeight: 700,
                padding: '7px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--accent-cyan)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
              }}
            >
              <Globe size={18} color="var(--accent-cyan)" />
              <span>{lang === 'en' ? 'العربية 🇸🇦' : 'English 🇬🇧'}</span>
            </button>

            <button
              onClick={onClose}
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Auth Screen if not authenticated */}
        {!isAuthenticated ? (
          <div style={{ padding: '60px 30px', textAlign: 'center', maxWidth: '420px', margin: '0 auto' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(56, 189, 248, 0.1)',
                color: 'var(--accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px auto',
                border: '1px solid var(--border-highlight)',
              }}
            >
              <Lock size={32} />
            </div>

            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>
              Welcome Osama!
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Enter your email and password to unlock live content editing.
            </p>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter Admin Email..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: authError ? '1px solid #ef4444' : '1px solid var(--border-color)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ textAlign: 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter Admin Password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: authError ? '1px solid #ef4444' : '1px solid var(--border-color)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                  }}
                />
              </div>

              {authError && (
                <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '4px' }}>
                  Incorrect Email or Password. Please try again.
                </p>
              )}

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                <Unlock size={18} />
                <span>Unlock Control Center</span>
              </button>
            </form>
          </div>
        ) : (
          /* Main Dashboard Content - 7 Tabs */
          <AdminControlContent
            formData={formData}
            setFormData={setFormData}
            saveSuccess={saveSuccess}
            isSaving={isSaving}
            handleSaveAll={handleSaveAll}
            exportDataJSON={exportDataJSON}
            resetToDefault={resetToDefault}
            handleImageUpload={handleImageUpload}
            updateNestedState={updateNestedState}
          />
        )}

        {/* Footer Actions */}
        {isAuthenticated && (
          <div
            style={{
              padding: '14px 28px',
              borderTop: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Changes take effect live across all website pages instantly.
            </p>

            <button
              onClick={handleSaveAll}
              disabled={isSaving}
              className="btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))',
                color: '#fff',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: isSaving ? 'wait' : 'pointer',
                opacity: isSaving ? 0.7 : 1,
              }}
            >
              <Save size={18} />
              <span>{isSaving ? (lang === 'ar' ? 'جاري الحفظ والمزامنة مع Supabase...' : 'Saving to Supabase DB...') : (lang === 'ar' ? 'حفظ جميع التغييرات في الداتا بيز' : 'Save All Changes to Database')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
