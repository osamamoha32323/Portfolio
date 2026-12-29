import React, { useState, useEffect, useRef } from 'react';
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
  LogOut,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

export const AdminPage = ({ onNavigateHome }) => {
  const {
    portfolioData,
    updateData,
    resetToDefault,
    exportDataJSON,
    importDataJSON,
    refreshFromDB,
    isLoading,
    dbConnected,
    dbError,
    lastSyncedAt,
  } = usePortfolioData();
  const { lang, toggleLanguage } = useLanguage();
  const isAr = lang === 'ar';

  // Authentication State persisted in localStorage
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('osama_admin_auth') === 'true';
  });
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Form State + Dirty Guard (prevents background DB refresh from overwriting unsaved edits)
  const [formData, setFormData] = useState(portfolioData);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const hasUnsavedRef = useRef(false);

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    hasUnsavedRef.current = hasUnsavedChanges;
  }, [hasUnsavedChanges]);

  // Sync formData from Supabase when initial load finishes or when user has no unsaved edits
  useEffect(() => {
    if (portfolioData && !hasUnsavedRef.current) {
      setFormData(portfolioData);
    }
  }, [portfolioData]);

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleFormDataChange = (updater) => {
    setHasUnsavedChanges(true);
    setFormData(updater);
  };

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
        .maybeSingle();

      if (error) {
        setAuthError(
          isAr
            ? 'تعذر الاتصال بجدول المصادقة في قاعدة البيانات.'
            : 'Unable to reach admin authentication table in Supabase.'
        );
      } else if (!data) {
        setAuthError(
          isAr
            ? 'البريد الإلكتروني غير مسجل في لوحة التحكم.'
            : 'Admin email not found.'
        );
      } else if (data.password !== passwordInput) {
        setAuthError(
          isAr
            ? 'كلمة المرور غير صحيحة، حاول مرة أخرى.'
            : 'Incorrect password. Please try again.'
        );
      } else {
        localStorage.setItem('osama_admin_auth', 'true');
        setIsAuthenticated(true);
        setFormData(portfolioData);
        setHasUnsavedChanges(false);
        setPasswordInput('');
      }
    } catch {
      setAuthError(
        isAr
          ? 'حدث خطأ في الاتصال بقاعدة البيانات.'
          : 'Database connection error while logging in.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('osama_admin_auth');
    setIsAuthenticated(false);
    setHasUnsavedChanges(false);
  };

  // Handle Save (Async Supabase Sync)
  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveError('');
    try {
      const savedData = await updateData(formData);
      if (savedData) {
        setFormData(savedData);
      }
      setHasUnsavedChanges(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      setSaveError(
        err?.message || (isAr ? 'فشل الحفظ - تحقق من Supabase' : 'Save failed — check Supabase connection')
      );
      setTimeout(() => setSaveError(''), 7000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRefreshFromDB = async () => {
    if (
      hasUnsavedChanges &&
      !window.confirm(
        isAr
          ? 'لديك تغييرات غير محفوظة. هل تريد تجاهلها وتحديث البيانات من قاعدة البيانات؟'
          : 'You have unsaved changes. Discard them and reload from Supabase DB?'
      )
    ) {
      return;
    }
    setIsRefreshing(true);
    hasUnsavedRef.current = false;
    setHasUnsavedChanges(false);
    await refreshFromDB();
    setIsRefreshing(false);
  };

  const handleResetToDefault = async () => {
    const confirmed = window.confirm(
      isAr
        ? 'هل أنت متأكد من استعادة البيانات الافتراضية المطابقة للـ CV الأصلي وحفظها في قاعدة البيانات؟'
        : 'Reset all portfolio content to the default CV data and save to Supabase DB?'
    );
    if (!confirmed) return;
    setIsSaving(true);
    setSaveError('');
    try {
      const resetData = await resetToDefault();
      if (resetData) setFormData(resetData);
      setHasUnsavedChanges(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      setSaveError(err?.message || (isAr ? 'فشل استعادة البيانات الافتراضية' : 'Failed to reset defaults'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleImportJSON = async (jsonObj) => {
    setIsSaving(true);
    setSaveError('');
    try {
      const savedData = await importDataJSON(jsonObj);
      if (savedData) setFormData(savedData);
      setHasUnsavedChanges(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      setSaveError(err?.message || (isAr ? 'ملف JSON غير صالح' : 'Invalid JSON backup file'));
    } finally {
      setIsSaving(false);
    }
  };

  // Helper for image file to Base64
  const handleImageUpload = (fieldPath, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updateNestedState(fieldPath, reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Update nested property in state
  const updateNestedState = (path, value) => {
    const keys = path.split('.');
    handleFormDataChange((prev) => {
      const newObj = JSON.parse(JSON.stringify(prev || {}));
      let current = newObj;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]] || typeof current[keys[i]] !== 'object') {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newObj;
    });
  };

  const formattedSyncTime = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleTimeString(isAr ? 'ar-EG' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '';

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="glass-card admin-shell"
        style={{
          width: '100%',
          maxWidth: '1320px',
          height: '92vh',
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
            padding: '16px 24px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            background: 'var(--bg-secondary)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  {isAuthenticated
                    ? (isAr ? 'لوحة تحكم موقع أسامة محمد' : 'Portfolio Admin Control Center')
                    : (isAr ? 'مصادقة الأمان للمدير' : 'Admin Security Authentication')}
                </h3>

                {/* Real DB Connection Status Badge */}
                {isLoading ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(56, 189, 248, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      color: 'var(--accent-cyan)',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    <Loader2 size={12} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>{isAr ? 'جاري الاتصال بـ Supabase...' : 'Connecting to Supabase...'}</span>
                  </span>
                ) : dbConnected ? (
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
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                    <span>
                      {isAr ? 'متصل بـ Supabase' : 'Supabase DB Live'}
                      {formattedSyncTime ? ` • ${formattedSyncTime}` : ''}
                    </span>
                  </span>
                ) : (
                  <span
                    title={dbError}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(239, 68, 68, 0.12)',
                      border: '1px solid rgba(239, 68, 68, 0.4)',
                      color: '#ef4444',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    <AlertTriangle size={12} />
                    <span>{isAr ? 'غير متصل بقاعدة البيانات' : 'DB Offline (Cache Mode)'}</span>
                  </span>
                )}
              </div>

              <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {isAuthenticated
                  ? (isAr
                      ? 'كل تعديل يتم حفظه هنا يتزامن مباشرة مع قاعدة البيانات ويظهر فوراً على الموقع الرئيسي'
                      : 'Every change saved here persists to Supabase DB and renders live across the entire portfolio')
                  : `${window.location.origin}/admin`}
              </p>
            </div>
          </div>

          {/* Right Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <a
              href="/"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--accent-cyan)',
                fontSize: '0.84rem',
                fontWeight: 700,
                padding: '7px 13px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={15} />
              <span>{isAr ? 'عرض الموقع' : 'View Portfolio'}</span>
            </a>

            {isAuthenticated && (
              <button
                type="button"
                onClick={handleRefreshFromDB}
                disabled={isRefreshing}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  padding: '7px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                }}
                title={isAr ? 'إعادة جلب البيانات من قاعدة البيانات' : 'Reload live data from Supabase DB'}
              >
                <RefreshCw size={15} style={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />
                <span>{isAr ? 'تحديث' : 'Sync DB'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleLanguage}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
                fontWeight: 700,
                padding: '7px 13px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--accent-cyan)',
                cursor: 'pointer',
              }}
            >
              <Globe size={16} color="var(--accent-cyan)" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#ef4444',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  padding: '7px 13px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  cursor: 'pointer',
                }}
                title={isAr ? 'تسجيل الخروج' : 'Logout'}
              >
                <LogOut size={15} />
                <span>{isAr ? 'خروج' : 'Logout'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Auth Screen if not authenticated */}
        {!isAuthenticated ? (
          <div style={{ padding: '50px 28px', textAlign: 'center', maxWidth: '420px', width: '100%', margin: 'auto' }}>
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
                margin: '0 auto 22px auto',
                border: '1px solid var(--border-highlight)',
              }}
            >
              <Lock size={32} />
            </div>

            <h4 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
              {isAr ? 'تسجيل دخول المدير' : 'Admin Login'}
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr
                ? 'أدخل البريد الإلكتروني وكلمة المرور للوصول إلى لوحة التحكم.'
                : 'Enter your admin email and password to access the control center.'}
            </p>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ textAlign: isAr ? 'right' : 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  autoComplete="username"
                  placeholder={isAr ? 'أدخل البريد الإلكتروني...' : 'Enter Admin Email...'}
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

              <div style={{ textAlign: isAr ? 'right' : 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder={isAr ? 'أدخل كلمة المرور...' : 'Enter Admin Password...'}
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
                <p
                  style={{
                    color: '#ef4444',
                    fontSize: '0.85rem',
                    marginTop: '4px',
                    background: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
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
                    <span>{isAr ? 'جاري التحقق...' : 'Verifying...'}</span>
                  </>
                ) : (
                  <>
                    <Unlock size={18} />
                    <span>{isAr ? 'فتح لوحة التحكم' : 'Unlock Admin Dashboard'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Main Dashboard Content */
          <AdminControlContent
            formData={formData}
            setFormData={handleFormDataChange}
            saveSuccess={saveSuccess}
            isSaving={isSaving}
            handleSaveAll={handleSaveAll}
            exportDataJSON={exportDataJSON}
            importDataJSON={handleImportJSON}
            resetToDefault={handleResetToDefault}
            handleImageUpload={handleImageUpload}
            updateNestedState={updateNestedState}
          />
        )}

        {/* Footer Save Bar */}
        {isAuthenticated && (
          <div
            style={{
              padding: '14px 24px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              background: 'var(--bg-secondary)',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem' }}>
              {hasUnsavedChanges ? (
                <span style={{ color: '#f59e0b', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={15} />
                  <span>{isAr ? 'لديك تعديلات غير محفوظة — اضغط حفظ للمزامنة مع الداتا بيز' : 'You have unsaved changes — click Save to persist to DB'}</span>
                </span>
              ) : saveSuccess ? (
                <span style={{ color: '#22c55e', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={15} />
                  <span>{isAr ? 'تم الحفظ في قاعدة البيانات Supabase بنجاح!' : 'Confirmed saved in Supabase database!'}</span>
                </span>
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>
                  {isAr
                    ? 'جميع التغييرات المحفوظة تظهر مباشرة في الصفحة الرئيسية والفوتر والـ CV.'
                    : 'Saved changes apply immediately across Hero, Skills, Projects, Contact, Footer & CV.'}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {saveError && (
                <span
                  style={{
                    color: '#ef4444',
                    fontSize: '0.84rem',
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {saveError}
                </span>
              )}

              <button
                type="button"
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
                {isSaving ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={18} />}
                <span>
                  {isSaving
                    ? (isAr ? 'جاري الحفظ في Supabase...' : 'Saving to Supabase DB...')
                    : (isAr ? 'حفظ جميع التغييرات في الداتا بيز' : 'Save All Changes to Database')}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 900px) {
          .admin-shell {
            height: auto !important;
            min-height: 92vh;
          }
        }
      `}</style>
    </div>
  );
};
