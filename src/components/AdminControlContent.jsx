import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabaseClient';
import { ImageCropperModal } from './ImageCropperModal';
import { normalizeExternalUrl, formatDisplayUrl } from '../utils/urlHelpers';
import {
  User,
  Cpu,
  Briefcase,
  GitCommit,
  Award,
  Mail,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  Image as ImageIcon,
  Inbox,
  Phone,
  MapPin,
  Clock,
  Eye,
  RefreshCw,
  Crop,
  ExternalLink,
} from 'lucide-react';

export const AdminControlContent = ({
  formData,
  setFormData,
  saveSuccess,
  exportDataJSON,
  importDataJSON,
  resetToDefault,
  updateNestedState,
}) => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState('about');

  // Contact Requests & Image Cropper State
  const [contactRequests, setContactRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const [cropperImageSrc, setCropperImageSrc] = useState(null);
  const [isUploadingCropped, setIsUploadingCropped] = useState(false);

  // Handle Cropped Image Result Upload
  const handleCroppedComplete = async (croppedFile, croppedDataUrl) => {
    setIsUploadingCropped(true);
    setCropperImageSrc(null);

    const fileName = `profiles/suit-${Date.now()}.png`;

    try {
      const { error: uploadError } = await supabase.storage
        .from('portfolio-images')
        .upload(fileName, croppedFile, { upsert: true });

      if (!uploadError) {
        const { data: urlData } = supabase.storage
          .from('portfolio-images')
          .getPublicUrl(fileName);
        updateNestedState('personalInfo.suitImage', urlData.publicUrl);
      } else {
        updateNestedState('personalInfo.suitImage', croppedDataUrl);
      }
    } catch {
      updateNestedState('personalInfo.suitImage', croppedDataUrl);
    } finally {
      setIsUploadingCropped(false);
    }
  };

  const fetchContactRequests = async () => {
    setRequestsLoading(true);
    const { data, error } = await supabase
      .from('contact_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      setContactRequests(data);
      setUnreadCount(data.filter((r) => !r.is_read).length);
    }
    setRequestsLoading(false);
  };

  const markAsRead = async (id) => {
    await supabase.from('contact_requests').update({ is_read: true }).eq('id', id);
    setContactRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, is_read: true } : r))
    );
    setUnreadCount((c) => Math.max(0, c - 1));
  };

  const deleteRequest = async (id) => {
    const target = contactRequests.find((r) => r.id === id);
    await supabase.from('contact_requests').delete().eq('id', id);
    setContactRequests((prev) => prev.filter((r) => r.id !== id));
    if (target && !target.is_read) {
      setUnreadCount((c) => Math.max(0, c - 1));
    }
  };

  useEffect(() => {
    fetchContactRequests();
  }, []);

  const tabs = [
    { id: 'about', label: isAr ? 'عنّي والرئيسية' : 'About & Hero', icon: <User size={18} /> },
    { id: 'skills', label: isAr ? 'المهارات والشهادات' : 'Skills & Certs', icon: <Cpu size={18} /> },
    { id: 'projects', label: isAr ? 'المشاريع والحالات' : 'Projects & Studies', icon: <Briefcase size={18} /> },
    { id: 'process', label: isAr ? 'منهجية العمل' : 'Process Workflow', icon: <GitCommit size={18} /> },
    { id: 'experience', label: isAr ? 'الخبرات والتعليم' : 'Experience & Edu', icon: <Award size={18} /> },
    { id: 'contact', label: isAr ? 'التواصل والروابط' : 'Contact & Links', icon: <Mail size={18} /> },
    {
      id: 'inbox',
      label: isAr ? 'طلبات العملاء' : 'Client Inbox',
      icon: <Inbox size={18} />,
      badge: unreadCount > 0 ? unreadCount : null,
    },
  ];

  // Helper to safely update array items
  const updateArrayItem = (arrayName, index, field, value) => {
    setFormData((prev) => {
      const newArray = [...(prev[arrayName] || [])];
      newArray[index] = { ...(newArray[index] || {}), [field]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  // Helper to add item to array
  const addArrayItem = (arrayName, defaultItem) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: [...(prev[arrayName] || []), defaultItem],
    }));
  };

  // Helper to remove item from array
  const removeArrayItem = (arrayName, index) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: (prev[arrayName] || []).filter((_, i) => i !== index),
    }));
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || !importDataJSON) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        await importDataJSON(parsed);
      } catch {
        alert(isAr ? 'ملف JSON غير صالح.' : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const linkPreviewItems = [
    { label: 'GitHub', value: formData.personalInfo?.github },
    { label: 'LinkedIn', value: formData.personalInfo?.linkedin },
    { label: 'Portfolio', value: formData.personalInfo?.portfolioUrl },
    { label: 'WhatsApp', value: formData.personalInfo?.whatsapp },
    { label: 'Upwork', value: formData.personalInfo?.upwork },
  ];

  return (
    <div className="admin-layout" style={{ display: 'flex', flex: 1, overflow: 'hidden', height: '100%' }}>
      {/* Sidebar Navigation - 7 Tabs */}
      <div
        className="admin-sidebar"
        style={{
          width: '240px',
          background: 'var(--bg-secondary)',
          borderRight: isAr ? 'none' : '1px solid var(--border-color)',
          borderLeft: isAr ? '1px solid var(--border-color)' : 'none',
          padding: '16px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          overflowY: 'auto',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: '0 8px 10px 8px',
            fontSize: '0.74rem',
            fontWeight: 700,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {isAr ? 'أقسام الموقع الـ 7' : 'SITE NAVIGATION SECTIONS'}
        </div>

        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'inbox') fetchContactRequests();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '11px 14px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              background:
                activeTab === tab.id
                  ? tab.id === 'inbox'
                    ? 'rgba(249,115,22,0.15)'
                    : 'var(--accent-glow)'
                  : 'transparent',
              color:
                activeTab === tab.id
                  ? tab.id === 'inbox'
                    ? '#f97316'
                    : 'var(--accent-cyan)'
                  : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? 700 : 500,
              textAlign: isAr ? 'right' : 'left',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'var(--transition-smooth)',
              position: 'relative',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge && (
              <span
                style={{
                  marginInlineStart: 'auto',
                  background: '#f97316',
                  color: '#fff',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '1px 7px',
                  minWidth: '20px',
                  textAlign: 'center',
                  boxShadow: '0 0 8px rgba(249,115,22,0.5)',
                }}
              >
                {tab.badge}
              </span>
            )}
          </button>
        ))}

        {/* Backup / Import / Reset Controls */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: '14px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <button
            type="button"
            onClick={exportDataJSON}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              width: '100%',
              padding: '9px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-glass)',
              color: 'var(--text-secondary)',
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            <Download size={15} />
            <span>{isAr ? 'تحميل نسخة احتياطية JSON' : 'Export Backup JSON'}</span>
          </button>

          {importDataJSON && (
            <>
              <input
                type="file"
                accept="application/json,.json"
                id="import-json-backup"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
              <label
                htmlFor="import-json-backup"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-glass)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                <Upload size={15} />
                <span>{isAr ? 'استيراد نسخة JSON' : 'Import Backup JSON'}</span>
              </label>
            </>
          )}

          {resetToDefault && (
            <button
              type="button"
              onClick={resetToDefault}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                width: '100%',
                padding: '9px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                background: 'rgba(239, 68, 68, 0.08)',
                color: '#ef4444',
                fontSize: '0.82rem',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <RotateCcw size={15} />
              <span>{isAr ? 'استعادة بيانات الـ CV الافتراضية' : 'Reset to CV Defaults'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Editor Panel */}
      <div style={{ flex: 1, padding: '26px', overflowY: 'auto', background: 'var(--bg-primary)' }}>
        {saveSuccess && (
          <div
            style={{
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.4)',
              color: '#22c55e',
              padding: '12px 18px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={20} />
            <span>
              {isAr
                ? 'تم حفظ جميع التغييرات في قاعدة بيانات Supabase وتحديث الموقع بالكامل!'
                : 'All changes saved to Supabase DB and live across your entire portfolio!'}
            </span>
          </div>
        )}

        {/* ==================== 1. ABOUT & HERO TAB ==================== */}
        {activeTab === 'about' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'إعدادات القسم الرئيسي (Hero) وقسم عنّي (About)' : 'Hero & About Section Content'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
              {isAr
                ? 'تعديل البيانات الشخصية، المسمى الوظيفي، النبذة، صور الغلاف والصورة الشخصية، ملف السيرة الذاتية، وإحصائيات الموقع.'
                : 'Manage personal info, bilingual headlines, availability, profile photos, resume PDF, about narrative, and stat counters.'}
            </p>

            <div className="admin-grid-2">
              <div>
                <label className="admin-label">{isAr ? 'الاسم الكامل (Footer & CV)' : 'Full Name (Footer & CV)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.name || ''}
                  onChange={(e) => updateNestedState('personalInfo.name', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'اسم العلامة التجارية (English)' : 'Brand Display Name (English)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.brandName || ''}
                  onChange={(e) => updateNestedState('personalInfo.brandName', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'اسم العلامة التجارية (بالعربية)' : 'Brand Display Name (Arabic)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.brandNameAr || ''}
                  onChange={(e) => updateNestedState('personalInfo.brandNameAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'شريط التقنيات الرئيسي (Hero Tech Highlight)' : 'Hero Tech Stack Highlight'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.heroTechHighlight || ''}
                  onChange={(e) => updateNestedState('personalInfo.heroTechHighlight', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'المسمى الوظيفي (English)' : 'Headline Title (English)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.title || ''}
                  onChange={(e) => updateNestedState('personalInfo.title', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'المسمى الوظيفي (بالعربية)' : 'Headline Title (Arabic)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.titleAr || ''}
                  onChange={(e) => updateNestedState('personalInfo.titleAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'النبذة الرئيسية (English)' : 'Hero Subtitle (English)'}</label>
                <textarea
                  rows={3}
                  value={formData.personalInfo?.subtitle || ''}
                  onChange={(e) => updateNestedState('personalInfo.subtitle', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'النبذة الرئيسية (بالعربية)' : 'Hero Subtitle (Arabic)'}</label>
                <textarea
                  rows={3}
                  value={formData.personalInfo?.subtitleAr || ''}
                  onChange={(e) => updateNestedState('personalInfo.subtitleAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'الموقع (English)' : 'Location (English)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.location || ''}
                  onChange={(e) => updateNestedState('personalInfo.location', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'الموقع (بالعربية)' : 'Location (Arabic)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.locationAr || ''}
                  onChange={(e) => updateNestedState('personalInfo.locationAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'حالة التفرغ (English)' : 'Availability Status (English)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.availability || ''}
                  onChange={(e) => updateNestedState('personalInfo.availability', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'حالة التفرغ (بالعربية)' : 'Availability Status (Arabic)'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.availabilityAr || ''}
                  onChange={(e) => updateNestedState('personalInfo.availabilityAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              {/* About Narrative Section */}
              <div
                className="admin-span-2"
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '18px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <h5 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '14px', color: 'var(--accent-cyan)' }}>
                  {isAr ? 'محتوى قسم "من أنا" (About Bio & Highlights)' : 'About Section Narrative & Highlights'}
                </h5>
                <div className="admin-grid-2">
                  <div>
                    <label className="admin-label">About Heading (English)</label>
                    <input
                      type="text"
                      value={formData.about?.headingEn || ''}
                      onChange={(e) => updateNestedState('about.headingEn', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">عنوان قسم عنّي (بالعربية)</label>
                    <input
                      type="text"
                      value={formData.about?.headingAr || ''}
                      onChange={(e) => updateNestedState('about.headingAr', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Paragraph 1 (English)</label>
                    <textarea
                      rows={3}
                      value={formData.about?.paragraph1En || ''}
                      onChange={(e) => updateNestedState('about.paragraph1En', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">الفقرة الأولى (بالعربية)</label>
                    <textarea
                      rows={3}
                      value={formData.about?.paragraph1Ar || ''}
                      onChange={(e) => updateNestedState('about.paragraph1Ar', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Paragraph 2 (English)</label>
                    <textarea
                      rows={3}
                      value={formData.about?.paragraph2En || ''}
                      onChange={(e) => updateNestedState('about.paragraph2En', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">الفقرة الثانية (بالعربية)</label>
                    <textarea
                      rows={3}
                      value={formData.about?.paragraph2Ar || ''}
                      onChange={(e) => updateNestedState('about.paragraph2Ar', e.target.value)}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">Highlights (English — one per line)</label>
                    <textarea
                      rows={3}
                      value={Array.isArray(formData.about?.highlightsEn) ? formData.about.highlightsEn.join('\n') : ''}
                      onChange={(e) => updateNestedState('about.highlightsEn', e.target.value.split('\n'))}
                      className="admin-input"
                    />
                  </div>
                  <div>
                    <label className="admin-label">نقاط التميز (بالعربية — سطر لكل نقطة)</label>
                    <textarea
                      rows={3}
                      value={Array.isArray(formData.about?.highlightsAr) ? formData.about.highlightsAr.join('\n') : ''}
                      onChange={(e) => updateNestedState('about.highlightsAr', e.target.value.split('\n'))}
                      className="admin-input"
                    />
                  </div>
                </div>
              </div>

              {/* Circular Profile Photo */}
              <div
                className="admin-span-2"
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '18px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <label style={{ fontSize: '0.9rem', fontWeight: 700, display: 'block', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <Crop size={16} style={{ display: 'inline', marginInlineEnd: '6px', verticalAlign: 'middle' }} />
                  {isAr ? 'الصورة الشخصية الدائرية (Hero Photo)' : 'Circular Profile Suit Photo (Hero)'}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                  {formData.personalInfo?.suitImage && (
                    <img
                      src={formData.personalInfo.suitImage}
                      alt="Suit Preview"
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '3px solid var(--accent-cyan)',
                        boxShadow: '0 0 15px rgba(56, 189, 248, 0.3)',
                      }}
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    id="suit-photo-cropper-input"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setCropperImageSrc(reader.result);
                        reader.readAsDataURL(file);
                      }
                      e.target.value = '';
                    }}
                  />
                  <label
                    htmlFor="suit-photo-cropper-input"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid var(--accent-cyan)',
                      color: 'var(--accent-cyan)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: isUploadingCropped ? 'wait' : 'pointer',
                    }}
                  >
                    <Crop size={16} />
                    <span>
                      {isUploadingCropped
                        ? (isAr ? 'جاري رفع الصورة...' : 'Uploading Profile...')
                        : (isAr ? 'اختيار صورة وقصها داخل الدائرة' : 'Choose Photo & Crop Circle')}
                    </span>
                  </label>
                </div>
              </div>

              {/* Cover Banner Photo */}
              <div
                className="admin-span-2"
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '18px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <label style={{ fontSize: '0.9rem', fontWeight: 700, display: 'block', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <ImageIcon size={16} style={{ display: 'inline', marginInlineEnd: '6px', verticalAlign: 'middle' }} />
                  {isAr ? 'صورة الغلاف الرأسية (Hero Cover Banner)' : 'Cover Banner Image (Hero Banner)'}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  {formData.personalInfo?.linkedinBanner && formData.personalInfo.linkedinBanner !== '__uploading__' && (
                    <img
                      src={formData.personalInfo.linkedinBanner}
                      alt="Banner Preview"
                      style={{ width: '160px', height: '56px', borderRadius: '8px', objectFit: 'cover', border: '2px solid var(--accent-cyan)' }}
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    id="linkedin-banner-input"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const prevBanner = formData.personalInfo?.linkedinBanner || '/images/linkedin-banner.png';
                      updateNestedState('personalInfo.linkedinBanner', '__uploading__');
                      const fileName = `banners/banner-${Date.now()}.${file.name.split('.').pop()}`;
                      const { error: uploadError } = await supabase.storage
                        .from('portfolio-images')
                        .upload(fileName, file, { upsert: true });
                      if (uploadError) {
                        alert(`فشل رفع غلاف البانر: ${uploadError.message}`);
                        updateNestedState('personalInfo.linkedinBanner', prevBanner);
                        return;
                      }
                      const { data: urlData } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                      updateNestedState('personalInfo.linkedinBanner', urlData.publicUrl);
                    }}
                  />
                  <label
                    htmlFor="linkedin-banner-input"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid var(--accent-cyan)',
                      color: 'var(--accent-cyan)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: formData.personalInfo?.linkedinBanner === '__uploading__' ? 'wait' : 'pointer',
                    }}
                  >
                    <ImageIcon size={16} />
                    <span>
                      {formData.personalInfo?.linkedinBanner === '__uploading__'
                        ? (isAr ? 'جاري رفع الغلاف...' : 'Uploading Banner...')
                        : (isAr ? 'رفع صورة الغلاف' : 'Upload Banner Image')}
                    </span>
                  </label>
                  <input
                    type="text"
                    value={
                      formData.personalInfo?.linkedinBanner && formData.personalInfo.linkedinBanner !== '__uploading__'
                        ? formData.personalInfo.linkedinBanner
                        : ''
                    }
                    onChange={(e) => updateNestedState('personalInfo.linkedinBanner', e.target.value)}
                    placeholder="/images/linkedin-banner.png or https://..."
                    className="admin-input"
                    style={{ flex: 1, minWidth: '220px' }}
                  />
                </div>
              </div>

              {/* Resume / CV PDF Uploader */}
              <div
                className="admin-span-2"
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '18px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <label style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '10px' }}>
                  📄 {isAr ? 'ملف السيرة الذاتية (CV / Resume PDF)' : 'Resume / CV PDF Document'}
                </label>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    id="cv-pdf-upload-input"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const prevUrl = formData.personalInfo?.resumePdfUrl || '/resume.pdf';
                      updateNestedState('personalInfo.resumePdfUrl', '__uploading__');
                      const fileName = `resumes/Osama_Mohamed_Resume_${Date.now()}.pdf`;
                      const { error: uploadError } = await supabase.storage
                        .from('portfolio-images')
                        .upload(fileName, file, { upsert: true, contentType: 'application/pdf' });
                      if (uploadError) {
                        alert(`فشل رفع ملف السيرة الذاتية: ${uploadError.message}`);
                        updateNestedState('personalInfo.resumePdfUrl', prevUrl);
                        return;
                      }
                      const { data: urlData } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                      updateNestedState('personalInfo.resumePdfUrl', urlData.publicUrl);
                    }}
                  />
                  <label
                    htmlFor="cv-pdf-upload-input"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(34, 197, 94, 0.15)',
                      border: '1px solid #22c55e',
                      color: '#22c55e',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: formData.personalInfo?.resumePdfUrl === '__uploading__' ? 'wait' : 'pointer',
                    }}
                  >
                    <span>
                      {formData.personalInfo?.resumePdfUrl === '__uploading__'
                        ? (isAr ? 'جاري رفع الـ CV...' : 'Uploading CV...')
                        : (isAr ? 'رفع ملف CV جديد (PDF)' : 'Upload New CV PDF')}
                    </span>
                  </label>
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <input
                      type="text"
                      value={
                        formData.personalInfo?.resumePdfUrl === '__uploading__'
                          ? ''
                          : formData.personalInfo?.resumePdfUrl || '/resume.pdf'
                      }
                      onChange={(e) => updateNestedState('personalInfo.resumePdfUrl', e.target.value)}
                      placeholder="/resume.pdf or https://..."
                      className="admin-input"
                    />
                  </div>
                </div>
              </div>

              {/* Stats Counters */}
              <div className="admin-span-2" style={{ marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <h5 style={{ fontSize: '1rem', fontWeight: 700 }}>
                    {isAr ? 'عدادات الإحصائيات (About Stats)' : 'About Stats Counters'}
                  </h5>
                  <button
                    type="button"
                    onClick={() => addArrayItem('stats', { value: '1+', labelEn: 'New Stat', labelAr: 'إحصائية جديدة' })}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--accent-glow)',
                      color: 'var(--accent-cyan)',
                      border: '1px solid var(--accent-cyan)',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      fontWeight: 600,
                    }}
                  >
                    <Plus size={14} />
                    <span>{isAr ? 'إضافة عداد إحصائي' : 'Add Stat Counter'}</span>
                  </button>
                </div>

                <div className="admin-grid-2">
                  {(formData.stats || []).map((stat, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        padding: '14px',
                        borderRadius: 'var(--radius-md)',
                        position: 'relative',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => removeArrayItem('stats', idx)}
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: isAr ? 'auto' : '10px',
                          left: isAr ? '10px' : 'auto',
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: 'none',
                          color: '#ef4444',
                          padding: '4px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={14} />
                      </button>

                      <label className="admin-label">{isAr ? 'القيمة الرقمية' : 'Value (e.g. 3+ or 100%)'}</label>
                      <input
                        type="text"
                        value={stat.value || ''}
                        onChange={(e) => updateArrayItem('stats', idx, 'value', e.target.value)}
                        className="admin-input"
                        style={{ marginBottom: '8px' }}
                      />

                      <label className="admin-label">Label (English)</label>
                      <input
                        type="text"
                        value={stat.labelEn || stat.label?.en || ''}
                        onChange={(e) => updateArrayItem('stats', idx, 'labelEn', e.target.value)}
                        className="admin-input"
                        style={{ marginBottom: '8px' }}
                      />

                      <label className="admin-label">العنوان (بالعربية)</label>
                      <input
                        type="text"
                        value={stat.labelAr || stat.label?.ar || ''}
                        onChange={(e) => updateArrayItem('stats', idx, 'labelAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. SKILLS & CERTS TAB ==================== */}
        {activeTab === 'skills' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'قسم المهارات والشهادات المعتمدة' : 'Skills & Certificates Section'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
              {isAr
                ? 'إدارة فئات المهارات التقنية، المهارات الشخصية، والشهادات المعتمدة.'
                : 'Manage technical skill categories, soft skills, and verified certifications.'}
            </p>

            {/* Tech Stack Categories */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h5 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  {isAr
                    ? `فئات التقنيات (${formData.techStackCategorized?.length || 0})`
                    : `Tech Stack Categories (${formData.techStackCategorized?.length || 0})`}
                </h5>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('techStackCategorized', {
                      categoryEn: 'New Category',
                      categoryAr: 'قسم جديد',
                      items: ['Skill 1'],
                    })
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-glow)',
                    color: 'var(--accent-cyan)',
                    border: '1px solid var(--accent-cyan)',
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  <Plus size={14} />
                  <span>{isAr ? 'إضافة فئة تقنية' : 'Add Tech Category'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {(formData.techStackCategorized || []).map((cat, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                      <div className="admin-grid-2" style={{ flex: 1 }}>
                        <div>
                          <label className="admin-label">Category (English)</label>
                          <input
                            type="text"
                            value={cat.categoryEn || ''}
                            onChange={(e) => updateArrayItem('techStackCategorized', idx, 'categoryEn', e.target.value)}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">الفئة (بالعربية)</label>
                          <input
                            type="text"
                            value={cat.categoryAr || ''}
                            onChange={(e) => updateArrayItem('techStackCategorized', idx, 'categoryAr', e.target.value)}
                            className="admin-input"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeArrayItem('techStackCategorized', idx)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: 'none',
                          color: '#ef4444',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          height: 'fit-content',
                          marginTop: '20px',
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div>
                      <label className="admin-label">
                        {isAr ? 'قائمة المهارات (مفصولة بفاصلة)' : 'Skills List (Comma separated)'}
                      </label>
                      <input
                        type="text"
                        value={Array.isArray(cat.items) ? cat.items.join(', ') : cat.items || ''}
                        onChange={(e) => {
                          const itemsArr = e.target.value.split(',').map((s) => s.trimStart());
                          updateArrayItem('techStackCategorized', idx, 'items', itemsArr);
                        }}
                        onBlur={(e) => {
                          const itemsArr = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                          updateArrayItem('techStackCategorized', idx, 'items', itemsArr);
                        }}
                        className="admin-input"
                        placeholder="React.js, Node.js, Express.js, PostgreSQL"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills (for Resume Preview) */}
            <div
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                marginBottom: '28px',
              }}
            >
              <label className="admin-label">
                {isAr ? 'المهارات الشخصية في السيرة الذاتية (Soft Skills — مفصولة بفاصلة)' : 'Soft Skills (Resume Preview — Comma separated)'}
              </label>
              <input
                type="text"
                value={Array.isArray(formData.softSkills) ? formData.softSkills.join(', ') : ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    softSkills: e.target.value.split(',').map((s) => s.trimStart()),
                  }))
                }
                onBlur={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    softSkills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  }))
                }
                className="admin-input"
                placeholder="Problem Solving, Analytical Thinking, Communication, Teamwork"
              />
            </div>

            {/* Certificates */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h5 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  {isAr
                    ? `الشهادات المعتمدة (${formData.realCertificates?.length || 0})`
                    : `Certificates (${formData.realCertificates?.length || 0})`}
                </h5>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('realCertificates', {
                      id: `cert-${Date.now()}`,
                      titleEn: 'New Certificate',
                      titleAr: 'شهادة جديدة',
                      issuer: 'Issuing Organization',
                      date: '2026',
                      credentialId: '',
                      image: '',
                    })
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-glow)',
                    color: 'var(--accent-cyan)',
                    border: '1px solid var(--accent-cyan)',
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  <Plus size={14} />
                  <span>{isAr ? 'إضافة شهادة جديدة' : 'Add Certificate'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {(formData.realCertificates || []).map((cert, idx) => (
                  <div
                    key={cert.id || idx}
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '18px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <h6 style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                        {isAr ? `الشهادة #${idx + 1}: ${cert.titleAr || cert.titleEn}` : `Certificate #${idx + 1}: ${cert.titleEn}`}
                      </h6>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('realCertificates', idx)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: 'none',
                          color: '#ef4444',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="admin-grid-2">
                      <div>
                        <label className="admin-label">Title (English)</label>
                        <input
                          type="text"
                          value={cert.titleEn || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'titleEn', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label className="admin-label">عنوان الشهادة (بالعربية)</label>
                        <input
                          type="text"
                          value={cert.titleAr || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'titleAr', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label className="admin-label">{isAr ? 'الجهة المصدرة' : 'Issuer'}</label>
                        <input
                          type="text"
                          value={cert.issuer || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'issuer', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label className="admin-label">{isAr ? 'تاريخ الشهادة' : 'Issue Date'}</label>
                        <input
                          type="text"
                          value={cert.date || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'date', e.target.value)}
                          placeholder="May 2026"
                          className="admin-input"
                        />
                      </div>
                      <div className="admin-span-2">
                        <label className="admin-label">{isAr ? 'رقم الاعتماد Credential ID' : 'Credential ID'}</label>
                        <input
                          type="text"
                          value={cert.credentialId || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'credentialId', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div className="admin-span-2">
                        <label className="admin-label">
                          {isAr ? 'صورة الشهادة المعتمدة (Scan Image)' : 'Certificate Scan Image'}
                        </label>
                        <div
                          style={{
                            background: 'var(--bg-glass)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            padding: '14px',
                            display: 'flex',
                            gap: '16px',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                          }}
                        >
                          {cert.image && cert.image !== '__uploading__' && (
                            <img
                              src={cert.image}
                              alt="Cert Preview"
                              style={{ width: '110px', height: '70px', borderRadius: '4px', objectFit: 'cover', border: '2px solid var(--accent-cyan)' }}
                            />
                          )}
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '220px' }}>
                            <div>
                              <input
                                type="file"
                                accept="image/*"
                                id={`cert-img-${idx}`}
                                style={{ display: 'none' }}
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const prevImage = cert.image || '';
                                  updateArrayItem('realCertificates', idx, 'image', '__uploading__');
                                  const fileName = `certificates/${cert.id || idx}-${Date.now()}.${file.name.split('.').pop()}`;
                                  const { error: uploadError } = await supabase.storage
                                    .from('portfolio-images')
                                    .upload(fileName, file, { upsert: true });
                                  if (uploadError) {
                                    alert(`فشل رفع الشهادة: ${uploadError.message}`);
                                    updateArrayItem('realCertificates', idx, 'image', prevImage);
                                    return;
                                  }
                                  const { data: urlData } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                                  updateArrayItem('realCertificates', idx, 'image', urlData.publicUrl);
                                }}
                              />
                              <label
                                htmlFor={`cert-img-${idx}`}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  padding: '7px 14px',
                                  borderRadius: 'var(--radius-sm)',
                                  background: 'rgba(56,189,248,0.15)',
                                  border: '1px solid var(--accent-cyan)',
                                  color: 'var(--accent-cyan)',
                                  fontSize: '0.82rem',
                                  fontWeight: 700,
                                  cursor: cert.image === '__uploading__' ? 'wait' : 'pointer',
                                }}
                              >
                                <ImageIcon size={15} />
                                <span>
                                  {cert.image === '__uploading__'
                                    ? (isAr ? 'جاري رفع الشهادة...' : 'Uploading Cert...')
                                    : (isAr ? 'رفع صورة الشهادة' : 'Upload Cert Image')}
                                </span>
                              </label>
                            </div>
                            <input
                              type="text"
                              value={cert.image && cert.image !== '__uploading__' ? cert.image : ''}
                              onChange={(e) => updateArrayItem('realCertificates', idx, 'image', e.target.value)}
                              placeholder="https://... or /images/..."
                              className="admin-input"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. PROJECTS TAB ==================== */}
        {activeTab === 'projects' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '10px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr
                  ? `المشاريع ودراسات الحالة (${formData.projects?.length || 0})`
                  : `Projects & Case Studies (${formData.projects?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('projects', {
                    id: `proj-${Date.now()}`,
                    slug: `project-${Date.now()}`,
                    titleEn: 'New Project Title',
                    titleAr: 'عنوان مشروع جديد',
                    tagEn: 'Production Platform',
                    tagAr: 'منصة برمجية',
                    featured: true,
                    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
                    images: [],
                    tech: ['React.js', 'Node.js'],
                    demoUrl: '',
                    githubUrl: '',
                    caseStudy: {
                      overviewEn: '',
                      overviewAr: '',
                      problemEn: '',
                      problemAr: '',
                      solutionEn: '',
                      solutionAr: '',
                      challengesEn: '',
                      challengesAr: '',
                      featuresEn: [],
                      featuresAr: [],
                      resultsEn: [],
                      resultsAr: [],
                    },
                  })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-cyan)',
                  color: '#000',
                  border: 'none',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                <Plus size={16} />
                <span>{isAr ? 'إضافة مشروع جديد' : 'Add New Project'}</span>
              </button>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
              {isAr
                ? 'إدارة مشاريع الويب، الروابط الحية، الكود المصدري، الصور، ودراسات الحالة الكاملة.'
                : 'Manage projects, live URLs, GitHub repositories, screenshot galleries, and full case studies.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {(formData.projects || []).map((proj, idx) => (
                <div
                  key={proj.id || idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '10px' }}>
                    <h5 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                      {isAr ? `المشروع #${idx + 1}: ${proj.titleAr || proj.titleEn}` : `Project #${idx + 1}: ${proj.titleEn}`}
                    </h5>
                    <button
                      type="button"
                      onClick={() => removeArrayItem('projects', idx)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: 'none',
                        color: '#ef4444',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Trash2 size={15} />
                      <span>{isAr ? 'حذف المشروع' : 'Delete Project'}</span>
                    </button>
                  </div>

                  <div className="admin-grid-2">
                    <div>
                      <label className="admin-label">Title (English)</label>
                      <input
                        type="text"
                        value={proj.titleEn || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">العنوان (بالعربية)</label>
                      <input
                        type="text"
                        value={proj.titleAr || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Tag / Badge (English)</label>
                      <input
                        type="text"
                        value={proj.tagEn || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'tagEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">التصنيف (بالعربية)</label>
                      <input
                        type="text"
                        value={proj.tagAr || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'tagAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'رابط المعاينة الحية (Live Website)' : 'Live Demo URL'}</label>
                      <input
                        type="text"
                        value={proj.demoUrl || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'demoUrl', e.target.value)}
                        placeholder="https://example.com"
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'رابط GitHub (اتركه فارغاً لإخفاء الزر)' : 'GitHub Repo URL (blank to hide)'}</label>
                      <input
                        type="text"
                        value={proj.githubUrl || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'githubUrl', e.target.value)}
                        placeholder="https://github.com/osamamoha32323/repo"
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'معرّف الرابط (URL Slug)' : 'URL Slug'}</label>
                      <input
                        type="text"
                        value={proj.slug || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'slug', e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'التقنيات المستخدمة (مفصولة بفاصلة)' : 'Tech Stack (Comma separated)'}</label>
                      <input
                        type="text"
                        value={Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech || ''}
                        onChange={(e) =>
                          updateArrayItem('projects', idx, 'tech', e.target.value.split(',').map((s) => s.trimStart()))
                        }
                        onBlur={(e) =>
                          updateArrayItem('projects', idx, 'tech', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))
                        }
                        className="admin-input"
                      />
                    </div>

                    {/* Multi-Image Gallery */}
                    <div className="admin-span-2" style={{ marginTop: '6px' }}>
                      <label className="admin-label">
                        {isAr ? 'معرض صور المشروع (Project Screenshots Gallery)' : 'Project Screenshots & Gallery Images'}
                      </label>
                      <div
                        style={{
                          background: 'var(--bg-glass)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-md)',
                          padding: '16px',
                        }}
                      >
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                          {proj.image && (
                            <div style={{ position: 'relative', width: '130px', borderRadius: '6px', overflow: 'hidden', border: '2px solid var(--accent-cyan)' }}>
                              <img src={proj.image} alt="Cover" style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
                              <span style={{ position: 'absolute', top: '4px', right: '4px', background: 'var(--accent-cyan)', color: '#000', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                                {isAr ? 'الغلاف' : 'Cover'}
                              </span>
                            </div>
                          )}

                          {Array.isArray(proj.images) &&
                            proj.images.map((imgUrl, gIdx) => {
                              if (imgUrl === proj.image) return null;
                              return (
                                <div key={gIdx} style={{ position: 'relative', width: '130px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#000' }}>
                                  <img src={imgUrl} alt={`Gallery ${gIdx + 1}`} style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
                                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px', background: 'rgba(0,0,0,0.8)' }}>
                                    <button
                                      type="button"
                                      onClick={() => updateArrayItem('projects', idx, 'image', imgUrl)}
                                      style={{ background: 'none', border: 'none', color: 'var(--accent-cyan)', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}
                                    >
                                      {isAr ? 'جعله غلاف' : 'Make Cover'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const newImgs = proj.images.filter((_, i) => i !== gIdx);
                                        updateArrayItem('projects', idx, 'images', newImgs);
                                      }}
                                      style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer' }}
                                    >
                                      {isAr ? 'حذف' : 'Remove'}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                        </div>

                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <input
                            type="file"
                            accept="image/*"
                            id={`proj-gallery-img-${idx}`}
                            style={{ display: 'none' }}
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const fileName = `projects/${proj.id || idx}-${Date.now()}.${file.name.split('.').pop()}`;
                              const { error: uploadError } = await supabase.storage
                                .from('portfolio-images')
                                .upload(fileName, file, { upsert: true });
                              if (uploadError) {
                                alert(`فشل الرفع: ${uploadError.message}`);
                                return;
                              }
                              const { data: urlData } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                              const publicUrl = urlData.publicUrl;
                              const currentGallery = Array.isArray(proj.images) ? [...proj.images] : proj.image ? [proj.image] : [];
                              if (!currentGallery.includes(publicUrl)) currentGallery.push(publicUrl);
                              updateArrayItem('projects', idx, 'images', currentGallery);
                              updateArrayItem('projects', idx, 'image', publicUrl);
                            }}
                          />
                          <label
                            htmlFor={`proj-gallery-img-${idx}`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '8px 14px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'rgba(56,189,248,0.15)',
                              border: '1px solid var(--accent-cyan)',
                              color: 'var(--accent-cyan)',
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            <ImageIcon size={15} />
                            <span>{isAr ? 'رفع صورة جديدة للمشروع' : 'Upload Project Image'}</span>
                          </label>

                          <div style={{ flex: 1, display: 'flex', gap: '8px', minWidth: '220px' }}>
                            <input
                              type="text"
                              placeholder={isAr ? 'أو الصق رابط صورة مباشرة...' : 'Or paste direct image URL...'}
                              className="admin-input"
                              id={`direct-url-${idx}`}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const inputEl = document.getElementById(`direct-url-${idx}`);
                                if (!inputEl || !inputEl.value.trim()) return;
                                const url = inputEl.value.trim();
                                const currentGallery = Array.isArray(proj.images) ? [...proj.images] : proj.image ? [proj.image] : [];
                                if (!currentGallery.includes(url)) currentGallery.push(url);
                                updateArrayItem('projects', idx, 'images', currentGallery);
                                if (!proj.image) updateArrayItem('projects', idx, 'image', url);
                                inputEl.value = '';
                              }}
                              style={{
                                padding: '6px 14px',
                                background: 'var(--bg-glass)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {isAr ? 'إضافة للمعرض' : 'Add'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Full Case Study Editor */}
                    <div className="admin-span-2" style={{ marginTop: '14px', paddingTop: '16px', borderTop: '1px dashed var(--border-color)' }}>
                      <h6 style={{ fontSize: '0.98rem', fontWeight: 800, marginBottom: '14px', color: 'var(--accent-cyan)' }}>
                        {isAr ? 'محتوى وبيانات دراسة الحالة (/project/)' : 'Full Case Study Page Content (/project/)'}
                      </h6>

                      <div className="admin-grid-2">
                        {[
                          ['overviewEn', '1. Overview (English)', 'overviewAr', '1. نظرة عامة (بالعربية)'],
                          ['problemEn', '2. Problem Statement (English)', 'problemAr', '2. المشكلة والهدف (بالعربية)'],
                          ['solutionEn', '3. Engineered Solution (English)', 'solutionAr', '3. الحل الهندسي (بالعربية)'],
                          ['roleEn', '4. My Role (English)', 'roleAr', '4. دوري في المشروع (بالعربية)'],
                          ['architectureEn', '5. Architecture (English)', 'architectureAr', '5. المعمارية والهيكلة (بالعربية)'],
                          ['databaseDesignEn', '6. Database Design (English)', 'databaseDesignAr', '6. تصميم قاعدة البيانات (بالعربية)'],
                          ['apiStructureEn', '7. API Structure (English)', 'apiStructureAr', '7. هيكلية الـ APIs (بالعربية)'],
                          ['performanceEn', '8. Performance (English)', 'performanceAr', '8. تحسين الأداء (بالعربية)'],
                          ['securityEn', '9. Security (English)', 'securityAr', '9. الأمان والحماية (بالعربية)'],
                          ['challengesEn', '10. Challenges (English)', 'challengesAr', '10. التحديات (بالعربية)'],
                          ['lessonsLearnedEn', '11. Lessons Learned (English)', 'lessonsLearnedAr', '11. الدروس المستفادة (بالعربية)'],
                        ].map(([enKey, enLabel, arKey, arLabel]) => (
                          <React.Fragment key={enKey}>
                            <div>
                              <label className="admin-label">{enLabel}</label>
                              <textarea
                                rows={2}
                                value={proj.caseStudy?.[enKey] || ''}
                                onChange={(e) =>
                                  updateArrayItem('projects', idx, 'caseStudy', { ...(proj.caseStudy || {}), [enKey]: e.target.value })
                                }
                                className="admin-input"
                              />
                            </div>
                            <div>
                              <label className="admin-label">{arLabel}</label>
                              <textarea
                                rows={2}
                                value={proj.caseStudy?.[arKey] || ''}
                                onChange={(e) =>
                                  updateArrayItem('projects', idx, 'caseStudy', { ...(proj.caseStudy || {}), [arKey]: e.target.value })
                                }
                                className="admin-input"
                              />
                            </div>
                          </React.Fragment>
                        ))}

                        {/* Features & Results */}
                        <div>
                          <label className="admin-label">Key Features (English — one per line)</label>
                          <textarea
                            rows={3}
                            value={Array.isArray(proj.caseStudy?.featuresEn) ? proj.caseStudy.featuresEn.join('\n') : ''}
                            onChange={(e) =>
                              updateArrayItem('projects', idx, 'caseStudy', {
                                ...(proj.caseStudy || {}),
                                featuresEn: e.target.value.split('\n'),
                              })
                            }
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">المميزات الرئيسية (بالعربية — سطر لكل ميزة)</label>
                          <textarea
                            rows={3}
                            value={Array.isArray(proj.caseStudy?.featuresAr) ? proj.caseStudy.featuresAr.join('\n') : ''}
                            onChange={(e) =>
                              updateArrayItem('projects', idx, 'caseStudy', {
                                ...(proj.caseStudy || {}),
                                featuresAr: e.target.value.split('\n'),
                              })
                            }
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">Measurable Results (English — one per line)</label>
                          <textarea
                            rows={3}
                            value={Array.isArray(proj.caseStudy?.resultsEn) ? proj.caseStudy.resultsEn.join('\n') : ''}
                            onChange={(e) =>
                              updateArrayItem('projects', idx, 'caseStudy', {
                                ...(proj.caseStudy || {}),
                                resultsEn: e.target.value.split('\n'),
                              })
                            }
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label className="admin-label">النتائج والمكاسب (بالعربية — سطر لكل نتيجة)</label>
                          <textarea
                            rows={3}
                            value={Array.isArray(proj.caseStudy?.resultsAr) ? proj.caseStudy.resultsAr.join('\n') : ''}
                            onChange={(e) =>
                              updateArrayItem('projects', idx, 'caseStudy', {
                                ...(proj.caseStudy || {}),
                                resultsAr: e.target.value.split('\n'),
                              })
                            }
                            className="admin-input"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 4. PROCESS TAB ==================== */}
        {activeTab === 'process' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '10px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr
                  ? `منهجية سير العمل (${formData.processSteps?.length || 0} خطوات)`
                  : `Process Workflow Steps (${formData.processSteps?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('processSteps', {
                    id: `step-${Date.now()}`,
                    titleEn: `${(formData.processSteps?.length || 0) + 1}. New Step Title`,
                    titleAr: `${(formData.processSteps?.length || 0) + 1}. عنوان خطوة جديدة`,
                    descEn: 'Step description and workflow details...',
                    descAr: 'وصف وتفاصيل خطوة العمل المتبعة...',
                  })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-cyan)',
                  color: '#000',
                  border: 'none',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                <Plus size={16} />
                <span>{isAr ? 'إضافة خطوة جديدة' : 'Add New Step'}</span>
              </button>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
              {isAr
                ? 'إدارة خطوات منهجية العمل، عناوين الخطوات، وشرح التفاصيل باللغتين.'
                : 'Manage workflow steps, titles, and descriptions in English and Arabic.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {(formData.processSteps || []).map((stepItem, idx) => (
                <div
                  key={stepItem.id || idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h5 style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      {isAr ? `الخطوة #${idx + 1}: ${stepItem.titleAr || stepItem.titleEn}` : `Step #${idx + 1}: ${stepItem.titleEn}`}
                    </h5>
                    <button
                      type="button"
                      onClick={() => removeArrayItem('processSteps', idx)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: 'none',
                        color: '#ef4444',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Trash2 size={15} />
                      <span>{isAr ? 'حذف الخطوة' : 'Delete Step'}</span>
                    </button>
                  </div>

                  <div className="admin-grid-2">
                    <div>
                      <label className="admin-label">Title (English)</label>
                      <input
                        type="text"
                        value={stepItem.titleEn || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">عنوان الخطوة (بالعربية)</label>
                      <input
                        type="text"
                        value={stepItem.titleAr || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">Description (English)</label>
                      <textarea
                        rows={3}
                        value={stepItem.descEn || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'descEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">تفاصيل الخطوة (بالعربية)</label>
                      <textarea
                        rows={3}
                        value={stepItem.descAr || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'descAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 5. EXPERIENCE & EDUCATION TAB ==================== */}
        {activeTab === 'experience' && (
          <div>
            {/* Education (CV Header & Resume Modal) */}
            <div
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '18px',
                marginBottom: '26px',
              }}
            >
              <h5 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                {isAr ? 'بيانات التعليم الجامعي (تظهر في السيرة الذاتية)' : 'Education Details (Shown in Resume Modal)'}
              </h5>
              <div className="admin-grid-2">
                <div>
                  <label className="admin-label">{isAr ? 'الجامعة' : 'University'}</label>
                  <input
                    type="text"
                    value={formData.education?.university || ''}
                    onChange={(e) => updateNestedState('education.university', e.target.value)}
                    className="admin-input"
                  />
                </div>
                <div>
                  <label className="admin-label">{isAr ? 'التخرج المتوقع' : 'Expected Graduation'}</label>
                  <input
                    type="text"
                    value={formData.education?.expectedGraduation || ''}
                    onChange={(e) => updateNestedState('education.expectedGraduation', e.target.value)}
                    className="admin-input"
                  />
                </div>
                <div className="admin-span-2">
                  <label className="admin-label">{isAr ? 'الدرجة العلمية' : 'Degree'}</label>
                  <input
                    type="text"
                    value={formData.education?.degree || ''}
                    onChange={(e) => updateNestedState('education.degree', e.target.value)}
                    className="admin-input"
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '10px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr
                  ? `الخبرات والمسيرة المهنية (${formData.experienceMilestones?.length || 0})`
                  : `Experience Milestones (${formData.experienceMilestones?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('experienceMilestones', {
                    step: String((formData.experienceMilestones?.length || 0) + 1).padStart(2, '0'),
                    titleEn: 'New Milestone Title',
                    titleAr: 'مرحلة جديدة',
                    period: '2026',
                    descEn: 'Milestone description...',
                    descAr: 'وصف المرحلة...',
                  })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-cyan)',
                  color: '#000',
                  border: 'none',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                <Plus size={16} />
                <span>{isAr ? 'إضافة مرحلة خبرة' : 'Add Milestone'}</span>
              </button>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              {isAr
                ? 'تعديل المسار المهني والأكاديمي والمشاريع الرئيسية.'
                : 'Manage engineering journey, university milestones, and major launches.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {(formData.experienceMilestones || []).map((ms, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '18px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <h6 style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                      {isAr ? `المرحلة #${idx + 1}: ${ms.titleAr || ms.titleEn}` : `Step #${ms.step || idx + 1}: ${ms.titleEn}`}
                    </h6>
                    <button
                      type="button"
                      onClick={() => removeArrayItem('experienceMilestones', idx)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: 'none',
                        color: '#ef4444',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="admin-grid-2">
                    <div>
                      <label className="admin-label">Title (English)</label>
                      <input
                        type="text"
                        value={ms.titleEn || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">عنوان المرحلة (بالعربية)</label>
                      <input
                        type="text"
                        value={ms.titleAr || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'الفترة الزمنية' : 'Period / Year'}</label>
                      <input
                        type="text"
                        value={ms.period || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'period', e.target.value)}
                        className="admin-input"
                        placeholder="2024 - 2026"
                      />
                    </div>
                    <div>
                      <label className="admin-label">{isAr ? 'رقم المرحلة' : 'Step Number'}</label>
                      <input
                        type="text"
                        value={ms.step || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'step', e.target.value)}
                        className="admin-input"
                        placeholder="01"
                      />
                    </div>
                    <div className="admin-span-2">
                      <label className="admin-label">Description (English)</label>
                      <textarea
                        rows={2}
                        value={ms.descEn || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'descEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                    <div className="admin-span-2">
                      <label className="admin-label">الوصف (بالعربية)</label>
                      <textarea
                        rows={2}
                        value={ms.descAr || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'descAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 6. CONTACT & LINKS TAB ==================== */}
        {activeTab === 'contact' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'معلومات التواصل وشبكات التواصل الاجتماعي' : 'Contact Info & Social Links'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
              {isAr
                ? 'أي رابط تعدله هنا يتحدث تلقائياً في قسم التواصل (Contact)، الفوتر أسفل الصفحة (Footer)، ونافذة السيرة الذاتية. اترك أي حقل فارغاً لإخفائه من الموقع.'
                : 'Any link updated here syncs automatically to Contact, Footer, and Resume Modal. Leave any optional channel blank to hide it.'}
            </p>

            <div className="admin-grid-2">
              <div>
                <label className="admin-label">{isAr ? 'البريد الإلكتروني الرئيسي' : 'Primary Contact Email'}</label>
                <input
                  type="email"
                  value={formData.personalInfo?.email || ''}
                  onChange={(e) => updateNestedState('personalInfo.email', e.target.value)}
                  placeholder="osama230105355@sut.edu.eg"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                <input
                  type="text"
                  value={formData.personalInfo?.phone || ''}
                  onChange={(e) => updateNestedState('personalInfo.phone', e.target.value)}
                  placeholder="+20 1556701167"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'رابط حساب LinkedIn' : 'LinkedIn Profile URL'}</label>
                <input
                  type="url"
                  value={formData.personalInfo?.linkedin || ''}
                  onChange={(e) => updateNestedState('personalInfo.linkedin', e.target.value)}
                  placeholder="https://www.linkedin.com/in/osama-mohamed-4134b9380"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'رابط حساب GitHub' : 'GitHub Profile URL'}</label>
                <input
                  type="url"
                  value={formData.personalInfo?.github || ''}
                  onChange={(e) => updateNestedState('personalInfo.github', e.target.value)}
                  placeholder="https://github.com/osamamoha32323"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'رابط البورتفوليو الرسمي' : 'Portfolio Website URL'}</label>
                <input
                  type="url"
                  value={formData.personalInfo?.portfolioUrl || ''}
                  onChange={(e) => updateNestedState('personalInfo.portfolioUrl', e.target.value)}
                  placeholder="https://portfolio--33.vercel.app"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">{isAr ? 'رابط الواتساب المباشر (WhatsApp)' : 'WhatsApp Direct Link'}</label>
                <input
                  type="url"
                  value={formData.personalInfo?.whatsapp || ''}
                  onChange={(e) => updateNestedState('personalInfo.whatsapp', e.target.value)}
                  placeholder="https://wa.me/201556701167"
                  className="admin-input"
                />
              </div>

              <div className="admin-span-2">
                <label className="admin-label">
                  {isAr ? 'رابط حساب Upwork (اختياري — اتركه فارغاً لإخفائه)' : 'Upwork Profile URL (Optional — leave empty to hide)'}
                </label>
                <input
                  type="url"
                  value={formData.personalInfo?.upwork || ''}
                  onChange={(e) => updateNestedState('personalInfo.upwork', e.target.value)}
                  placeholder="https://www.upwork.com/freelancers/..."
                  className="admin-input"
                />
              </div>
            </div>

            {/* Live Link Verification Preview */}
            <div
              style={{
                marginTop: '24px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '18px',
              }}
            >
              <h5 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                {isAr ? 'معاينة الروابط كما ستظهر للزوار (بعد الحفظ)' : 'Live Link Preview (How visitors will see them)'}
              </h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.86rem' }}>
                {linkPreviewItems.map((item) => {
                  const normalized = normalizeExternalUrl(item.value);
                  return (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px',
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <strong>{item.label}</strong>
                      {normalized ? (
                        <a
                          href={normalized}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: 'var(--accent-cyan)',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                          }}
                        >
                          <span dir="ltr">{formatDisplayUrl(normalized)}</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                          {isAr ? 'مخفي (الحقل فارغ)' : 'Hidden (empty)'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 7. INBOX TAB ==================== */}
        {activeTab === 'inbox' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Inbox size={22} color="#f97316" />
                  {isAr ? 'صندوق طلبات العملاء' : 'Client Contact Inbox'}
                  {unreadCount > 0 && (
                    <span
                      style={{
                        background: '#f97316',
                        color: '#fff',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        padding: '2px 10px',
                      }}
                    >
                      {unreadCount} {isAr ? 'جديد' : 'new'}
                    </span>
                  )}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {isAr ? 'جميع الطلبات الواردة من عملاء تواصلوا عبر الموقع.' : 'All incoming client requests submitted via the contact form.'}
                </p>
              </div>
              <button
                type="button"
                onClick={fetchContactRequests}
                disabled={requestsLoading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  opacity: requestsLoading ? 0.6 : 1,
                }}
              >
                <RefreshCw size={15} style={{ animation: requestsLoading ? 'spin 1s linear infinite' : 'none' }} />
                <span>{isAr ? 'تحديث' : 'Refresh'}</span>
              </button>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {requestsLoading && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  <RefreshCw size={24} style={{ animation: 'spin 1s linear infinite', marginBottom: '8px' }} />
                  <p>{isAr ? 'جاري التحميل...' : 'Loading requests...'}</p>
                </div>
              )}

              {!requestsLoading && contactRequests.length === 0 && (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '60px 20px',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px dashed var(--border-color)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <Inbox size={40} style={{ marginBottom: '12px', opacity: 0.4 }} />
                  <p style={{ fontSize: '1rem', fontWeight: 600 }}>{isAr ? 'لا توجد طلبات بعد' : 'No requests yet'}</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                    {isAr ? 'سيظهر هنا كل عميل يتواصل معك عبر الموقع' : 'Client submissions will appear here'}
                  </p>
                </div>
              )}

              {!requestsLoading &&
                contactRequests.map((req) => (
                  <div
                    key={req.id}
                    style={{
                      background: req.is_read ? 'var(--bg-secondary)' : 'rgba(249,115,22,0.06)',
                      border: req.is_read ? '1px solid var(--border-color)' : '1px solid rgba(249,115,22,0.35)',
                      borderRadius: 'var(--radius-md)',
                      padding: '20px 22px',
                      position: 'relative',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px', gap: '12px', flexWrap: 'wrap' }}>
                      <div>
                        <h5 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>
                          {req.name}
                          {!req.is_read && (
                            <span
                              style={{
                                marginInlineStart: '8px',
                                background: 'rgba(249,115,22,0.2)',
                                color: '#f97316',
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: '999px',
                                border: '1px solid rgba(249,115,22,0.4)',
                              }}
                            >
                              {isAr ? 'جديد' : 'NEW'}
                            </span>
                          )}
                        </h5>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Mail size={13} /> {req.email}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Phone size={13} /> {req.phone}
                          </span>
                          {req.country && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <MapPin size={13} /> {req.country}
                            </span>
                          )}
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                            <Clock size={13} />
                            {new Date(req.created_at).toLocaleString(isAr ? 'ar-EG' : 'en-US', {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                        {!req.is_read && (
                          <button
                            type="button"
                            onClick={() => markAsRead(req.id)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '6px 12px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'rgba(34,197,94,0.1)',
                              border: '1px solid rgba(34,197,94,0.3)',
                              color: '#22c55e',
                              fontSize: '0.78rem',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                          >
                            <Eye size={14} />
                            <span>{isAr ? 'تحديد مقروء' : 'Mark Read'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteRequest(req.id)}
                          aria-label="Delete request"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 10px',
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(239,68,68,0.1)',
                            border: '1px solid rgba(239,68,68,0.3)',
                            color: '#ef4444',
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        background: 'var(--bg-glass)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '12px 16px',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '6px' }}>
                        {isAr ? 'الموضوع:' : 'Subject:'} {req.subject}
                      </p>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                        {req.message}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Image Cropper Modal */}
      {cropperImageSrc && (
        <ImageCropperModal
          imageSrc={cropperImageSrc}
          onCropComplete={handleCroppedComplete}
          onClose={() => setCropperImageSrc(null)}
        />
      )}

      <style>{`
        .admin-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
          display: block;
          margin-bottom: 5px;
        }
        .admin-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .admin-span-2 {
          grid-column: span 2;
        }
        .admin-input {
          width: 100%;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          color: var(--text-primary);
          font-size: 0.88rem;
          outline: none;
          transition: var(--transition-smooth);
        }
        .admin-input:focus {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.15);
        }
        @media (max-width: 900px) {
          .admin-layout {
            flex-direction: column !important;
            overflow: visible !important;
          }
          .admin-sidebar {
            width: 100% !important;
            flex-direction: row !important;
            flex-wrap: wrap;
            border-right: none !important;
            border-left: none !important;
            border-bottom: 1px solid var(--border-color);
          }
          .admin-grid-2 {
            grid-template-columns: 1fr;
          }
          .admin-span-2 {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
};
