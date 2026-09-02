import React, { useState } from 'react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { useLanguage } from '../context/LanguageContext';
import { AdminControlContent } from '../components/AdminControlContent';
import { supabase } from '../lib/supabaseClient';
import {
  Lock,
  Unlock,
  Save,
  Globe,
  Loader2,
  LogOut
} from 'lucide-react';

export const AdminPage = () => {
  const { portfolioData, updateData, resetToDefault, exportDataJSON, dbConnected } = usePortfolioData();
  const { lang, toggleLanguage } = useLanguage();

  // Authentication State persisted in localStorage
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('osama_admin_auth') === 'true';
  });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Form State
  const [formData, setFormData] = useState(portfolioData);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Sync formData with portfolioData when fetched from Supabase
  React.useEffect(() => {
    if (portfolioData) {
      setFormData(portfolioData);
    }
  }, [portfolioData]);

  // Handle Login - verify against Supabase admin_credentials table
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError('');
    try {
      const { data, error } = await supabase
        .from('admin_credentials')
        .select('email, password')
        .eq('email', emailInput.trim().toLowerCase())
        .single();

      if (error || !data) {
        setAuthError('الإيميل غير موجود. تأكد من تنفيذ SQL المطلوب.');
      } else if (data.password !== passwordInput) {
        setAuthError('كلمة المرور غير صحيحة، حاول مرة أخرى.');
      } else {
        localStorage.setItem('osama_admin_auth', 'true');
        setIsAuthenticated(true);
        setFormData(portfolioData);
      }
    } catch (err) {
      setAuthError('حدث خطأ في الاتصال بقاعدة البيانات.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('osama_admin_auth');
    setIsAuthenticated(false);
  };

  // Handle Save (Async Supabase Sync)
  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveError('');
    try {
      await updateData(formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3500);
    } catch (err) {
      setSaveError(err.message || 'فشل الحفظ - تحقق من Supabase');
      setTimeout(() => setSaveError(''), 6000);
    } finally {
      setIsSaving(false);
    }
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
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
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
          background: 'var(--bg-card)',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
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

            {isAuthenticated && (
              <button
                onClick={handleLogout}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#ef4444',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                }}
                title={lang === 'ar' ? 'تسجيل الخروج' : 'Logout'}
              >
                <LogOut size={16} />
                <span>{lang === 'ar' ? 'خروج' : 'Logout'}</span>
              </button>
            )}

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
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                  {isAuthenticated ? (lang === 'ar' ? 'لوحة تحكم موقع أسامة محمد' : 'Portfolio Admin Control Center') : (lang === 'ar' ? 'مصادقة الأمان للمدير' : 'Admin Security Authentication')}
                </h3>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(34, 197, 94, 0.12)',
                    border: '1px solid rgba(34, 197, 94, 0.4)',
                    color: '#22c55e',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                  <span>{lang === 'ar' ? 'قاعدة بيانات Supabase ⚡' : 'Supabase DB Live ⚡'}</span>
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {isAuthenticated ? (lang === 'ar' ? 'إدارة وتعديل كافة أقسام الموقع مباشرة ومزامنتها مع الداتا بيز' : 'Edit & Manage All 7 Website Sections Live Synced with Database') : 'URL: http://localhost:5173/admin'}
              </p>
            </div>
          </div>
        </div>

        {/* Auth Screen if not authenticated */}
        {!isAuthenticated ? (
          <div style={{ padding: '60px 30px', textAlign: 'center', maxWidth: '420px', margin: 'auto' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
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
              <Lock size={34} />
            </div>

            <h4 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
              Admin Login
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Enter your admin email and password to access the control center.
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
                <p style={{
                  color: '#ef4444',
                  fontSize: '0.85rem',
                  marginTop: '4px',
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                }}>
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={isLoggingIn}
                style={{ width: '100%', justifyContent: 'center', marginTop: '8px', opacity: isLoggingIn ? 0.7 : 1 }}
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>جاري التحقق...</span>
                  </>
                ) : (
                  <>
                    <Unlock size={18} />
                    <span>Unlock Admin Dashboard</span>
                  </>
                )}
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
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-secondary)',
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Changes take effect live across all website pages instantly.
            </span>

            {saveError && (
              <span style={{
                color: '#ef4444',
                fontSize: '0.85rem',
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
              }}>
                {saveError}
              </span>
            )}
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

