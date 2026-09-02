import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabaseClient';
import { ImageCropperModal } from './ImageCropperModal';
import {
  User,
  Cpu,
  Briefcase,
  Wrench,
  GitCommit,
  Award,
  Mail,
  Save,
  Download,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  Image as ImageIcon,
  ExternalLink,
  Globe,
  Inbox,
  Phone,
  MapPin,
  Clock,
  Eye,
  EyeOff,
  RefreshCw,
  AlertCircle,
  Crop
} from 'lucide-react';

export const AdminControlContent = ({
  formData,
  setFormData,
  saveSuccess,
  handleSaveAll,
  exportDataJSON,
  resetToDefault,
  handleImageUpload,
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
        // Fallback to Data URL if storage bucket fails
        updateNestedState('personalInfo.suitImage', croppedDataUrl);
      }
    } catch (err) {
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
    await supabase.from('contact_requests').delete().eq('id', id);
    setContactRequests((prev) => prev.filter((r) => r.id !== id));
    setUnreadCount((c) => {
      const wasUnread = contactRequests.find((r) => r.id === id && !r.is_read);
      return wasUnread ? Math.max(0, c - 1) : c;
    });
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
      newArray[index] = { ...newArray[index], [field]: value };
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

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden', height: '100%' }}>
      {/* Sidebar Navigation - 7 Tabs */}
      <div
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
        <div style={{ padding: '0 8px 12px 8px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {isAr ? 'أقسام الموقع الـ 7' : 'SITE NAVIGATION SECTIONS'}
        </div>

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'inbox') fetchContactRequests();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              background: activeTab === tab.id
                ? (tab.id === 'inbox' ? 'rgba(249,115,22,0.15)' : 'var(--accent-glow)')
                : 'transparent',
              color: activeTab === tab.id
                ? (tab.id === 'inbox' ? '#f97316' : 'var(--accent-cyan)')
                : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? 700 : 500,
              textAlign: isAr ? 'right' : 'left',
              cursor: 'pointer',
              fontSize: '0.92rem',
              transition: 'var(--transition-smooth)',
              position: 'relative',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge && (
              <span style={{
                marginLeft: 'auto',
                background: '#f97316',
                color: '#fff',
                borderRadius: '999px',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '1px 7px',
                minWidth: '20px',
                textAlign: 'center',
                boxShadow: '0 0 8px rgba(249,115,22,0.5)',
                animation: 'pulse 2s infinite',
              }}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <button
            onClick={exportDataJSON}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-glass)',
              color: 'var(--text-secondary)',
              fontSize: '0.82rem',
              cursor: 'pointer',
              marginBottom: '8px',
            }}
          >
            <Download size={16} />
            <span>{isAr ? 'تحميل نسسخة JSON' : 'Backup JSON'}</span>
          </button>
        </div>
      </div>

      {/* Content Editor Panel */}
      <div style={{ flex: 1, padding: '28px', overflowY: 'auto', background: 'var(--bg-primary)' }}>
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
            <span>{isAr ? 'تم حفظ جميع التغييرات بنجاح وتحديث الموقع حياً!' : 'All changes saved live to your portfolio website!'}</span>
          </div>
        )}

        {/* ==================== 1. ABOUT TAB ==================== */}
        {activeTab === 'about' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'إعدادات قسم عنّي والقسم الرئيسي (Hero)' : 'About Section & Hero Content'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'تعديل البيانات الشخصية، المسمى الوظيفي، النبذة، صور الغلاف والصورة الشخصية باللغتين العربية والإنجليزية.' : 'Manage personal info, headlines, availability status, profile suit photo, cover banner, and stat counters.'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.name || ''}
                  onChange={(e) => updateNestedState('personalInfo.name', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'اسم العلامة التجارية' : 'Brand Display Name'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.brandName || ''}
                  onChange={(e) => updateNestedState('personalInfo.brandName', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'المسمى الوظيفي (English)' : 'Headline Title / Role Statement (English)'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.title || ''}
                  onChange={(e) => updateNestedState('personalInfo.title', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'المسمى الوظيفي (بالعربية 🇸🇦)' : 'Headline Title / Role Statement (Arabic)'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.titleAr || 'مطور ويب متكامل (Full Stack) ومهندس أمن سيبراني'}
                  onChange={(e) => updateNestedState('personalInfo.titleAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'النبذة والوصف (English)' : 'Subtitle / Bio Statement (English)'}
                </label>
                <textarea
                  rows={3}
                  value={formData.personalInfo?.subtitle || ''}
                  onChange={(e) => updateNestedState('personalInfo.subtitle', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'النبذة والوصف (بالعربية 🇸🇦)' : 'Subtitle / Bio Statement (Arabic)'}
                </label>
                <textarea
                  rows={3}
                  value={formData.personalInfo?.subtitleAr || 'أبني تطبيقات الويب الحديثة، والأنظمة التجارية، وأدوات الأتمتة التي تساعد الشركات على النمو بشكل أسرع.'}
                  onChange={(e) => updateNestedState('personalInfo.subtitleAr', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'الموقع / الدولة' : 'Location'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.location || ''}
                  onChange={(e) => updateNestedState('personalInfo.location', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'حالة التفرغ (English & Arabic)' : 'Availability Status'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.availability || ''}
                  onChange={(e) => updateNestedState('personalInfo.availability', e.target.value)}
                  className="admin-input"
                />
              </div>

              {/* Photos & Graphics */}
              <div style={{ gridColumn: 'span 2', marginTop: '10px', background: 'var(--bg-secondary)', padding: '18px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 700, display: 'block', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <Crop size={16} style={{ display: 'inline', marginLeft: '6px', verticalAlign: 'middle' }} />
                  {isAr ? 'الصورة الشخصية الدائرية (Hero & About Photo)' : 'Circular Profile Suit Photo (Hero & About)'}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                  {formData.personalInfo?.suitImage && (
                    <img
                      src={formData.personalInfo.suitImage}
                      alt="Suit Preview"
                      style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent-cyan)', boxShadow: '0 0 15px rgba(56, 189, 248, 0.3)' }}
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    id="suit-photo-cropper-input"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setCropperImageSrc(reader.result);
                        };
                        reader.readAsDataURL(file);
                      }
                      e.target.value = ''; // Reset input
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
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <Crop size={16} />
                    <span>
                      {isUploadingCropped
                        ? (isAr ? 'جاري رفع الصورة...' : 'Uploading Profile...')
                        : (isAr ? 'اختيار صورة وقصها داخل الدائرة' : 'Choose Photo & Crop Circle')}
                    </span>
                  </label>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {isAr ? 'يمكنك تحريك وتكبير الجزء المطلوب داخل الدائرة' : 'Drag & zoom circle to position face'}
                  </span>
                </div>
              </div>

              {/* LinkedIn Banner Photo */}
              <div style={{ gridColumn: 'span 2', background: 'var(--bg-secondary)', padding: '18px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 700, display: 'block', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <ImageIcon size={16} style={{ display: 'inline', marginLeft: '6px', verticalAlign: 'middle' }} />
                  {isAr ? 'صورة الغلاف الرأسية (LinkedIn Banner)' : 'Cover Banner Graphic Image (LinkedIn Banner)'}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                  {formData.personalInfo?.linkedinBanner && formData.personalInfo.linkedinBanner !== '__uploading__' && (
                    <img
                      src={formData.personalInfo.linkedinBanner}
                      alt="Banner Preview"
                      style={{ width: '160px', height: '56px', borderRadius: '8px', objectFit: 'cover', border: '2px solid var(--accent-cyan)' }}
                    />
                  )}
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      id="linkedin-banner-input"
                      style={{ display: 'none' }}
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;

                        updateNestedState('personalInfo.linkedinBanner', '__uploading__');

                        const fileName = `banners/banner-${Date.now()}.${file.name.split('.').pop()}`;
                        const { error: uploadError } = await supabase.storage
                          .from('portfolio-images')
                          .upload(fileName, file, { upsert: true });

                        if (uploadError) {
                          alert(`فشل رفع غلاف البانر: ${uploadError.message}`);
                          return;
                        }

                        const { data: urlData } = supabase.storage
                          .from('portfolio-images')
                          .getPublicUrl(fileName);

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
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <ImageIcon size={16} />
                      <span>
                        {formData.personalInfo?.linkedinBanner === '__uploading__'
                          ? (isAr ? 'جاري رفع الغلاف...' : 'Uploading Banner...')
                          : (isAr ? 'رفع صورة الغلاف' : 'Upload Banner Image')}
                      </span>
                    </label>
                  </div>
                  <input
                    type="text"
                    value={formData.personalInfo?.linkedinBanner && formData.personalInfo.linkedinBanner !== '__uploading__' ? formData.personalInfo.linkedinBanner : ''}
                    onChange={(e) => updateNestedState('personalInfo.linkedinBanner', e.target.value)}
                    placeholder="https://..."
                    className="admin-input"
                    style={{ maxWidth: '300px' }}
                  />
                </div>
              </div>

              {/* Resume / CV PDF File Uploader */}
              <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px dashed var(--border-color)' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
                  📄 {isAr ? 'ملف السيرة الذاتية (CV / Resume PDF)' : 'Resume / CV PDF Document'}
                </label>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    id="cv-pdf-upload-input"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;

                      updateNestedState('personalInfo.resumePdfUrl', '__uploading__');

                      const fileName = `resumes/Osama_Mohamed_Resume_${Date.now()}.pdf`;
                      const { error: uploadError } = await supabase.storage
                        .from('portfolio-images')
                        .upload(fileName, file, { upsert: true, contentType: 'application/pdf' });

                      if (uploadError) {
                        alert(`فشل رفع ملف السيرة الذاتية: ${uploadError.message}`);
                        updateNestedState('personalInfo.resumePdfUrl', formData.personalInfo?.resumePdfUrl || '/resume.pdf');
                        return;
                      }

                      const { data: urlData } = supabase.storage
                        .from('portfolio-images')
                        .getPublicUrl(fileName);

                      updateNestedState('personalInfo.resumePdfUrl', urlData.publicUrl);
                      alert(isAr ? 'تم رفع ملف السيرة الذاتية الجديد بنجاح!' : 'Resume PDF uploaded successfully!');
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
                        : (isAr ? '📤 رفع ملف CV جديد (PDF)' : 'Upload New CV PDF')}
                    </span>
                  </label>

                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <input
                      type="text"
                      value={formData.personalInfo?.resumePdfUrl || '/resume.pdf'}
                      onChange={(e) => updateNestedState('personalInfo.resumePdfUrl', e.target.value)}
                      placeholder="/resume.pdf or https://..."
                      className="admin-input"
                    />
                  </div>
                </div>
              </div>

              {/* Stats Counters */}
              <div style={{ gridColumn: 'span 2', marginTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <h5 style={{ fontSize: '1rem', fontWeight: 700 }}>{isAr ? 'عدادات الإحصائيات (About Stats)' : 'About Stats Counters'}</h5>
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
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

                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                        {isAr ? 'القيمة الرقمية (مثال: +3 أو %100)' : 'Value (e.g. 3+ or 100%)'}
                      </label>
                      <input
                        type="text"
                        value={stat.value || ''}
                        onChange={(e) => updateArrayItem('stats', idx, 'value', e.target.value)}
                        className="admin-input"
                        style={{ marginBottom: '8px' }}
                      />

                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                        {isAr ? 'العنوان (English)' : 'Label (English)'}
                      </label>
                      <input
                        type="text"
                        value={stat.labelEn || stat.label?.en || ''}
                        onChange={(e) => updateArrayItem('stats', idx, 'labelEn', e.target.value)}
                        className="admin-input"
                        style={{ marginBottom: '8px' }}
                      />

                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                        {isAr ? 'العنوان (بالعربية 🇸🇦)' : 'Label (Arabic / بالعربية)'}
                      </label>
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

        {/* ==================== 2. SKILLS TAB ==================== */}
        {activeTab === 'skills' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'قسم المهارات والشهادات المعتمدة' : 'Skills & Certificates Section'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'إدارة فئات التكنولوجيا، أدوات البرمجة، والشهادات الرسمية من Cisco و AASTMT.' : 'Manage tech stack categories, programming skills, tools, and verified professional certificates.'}
            </p>

            {/* Tech Stack Categories */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h5 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{isAr ? `فئات التقنيات (${formData.techStackCategorized?.length || 0})` : `Tech Stack Categories (${formData.techStackCategorized?.length || 0})`}</h5>
                <button
                  type="button"
                  onClick={() => addArrayItem('techStackCategorized', { categoryEn: 'New Category', categoryAr: 'قسم جديد', items: ['Skill 1'] })}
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {(formData.techStackCategorized || []).map((cat, idx) => (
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
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1, marginRight: isAr ? 0 : '16px', marginLeft: isAr ? '16px' : 0 }}>
                        <div>
                          <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Category (English)</label>
                          <input
                            type="text"
                            value={cat.categoryEn || ''}
                            onChange={(e) => updateArrayItem('techStackCategorized', idx, 'categoryEn', e.target.value)}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>الفئة (بالعربية 🇸🇦)</label>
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
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                        {isAr ? 'قائمة المهارات (مفصولة بفاصلة)' : 'Skills List (Comma separated)'}
                      </label>
                      <input
                        type="text"
                        value={Array.isArray(cat.items) ? cat.items.join(', ') : cat.items || ''}
                        onChange={(e) => {
                          const itemsArr = e.target.value.split(',').map((s) => s.trim());
                          updateArrayItem('techStackCategorized', idx, 'items', itemsArr);
                        }}
                        className="admin-input"
                        placeholder="React, Node.js, Express, PostgreSQL"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h5 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{isAr ? `الشهادات الاعتمادية (${formData.realCertificates?.length || 0})` : `Certificates (${formData.realCertificates?.length || 0})`}</h5>
                <button
                  type="button"
                  onClick={() => addArrayItem('realCertificates', {
                    id: `cert-${Date.now()}`,
                    titleEn: 'New Certificate',
                    titleAr: 'شهادة جديدة',
                    issuer: 'Issuing Organization',
                    date: '2026',
                    credentialId: 'CRED-12345',
                    image: '',
                  })}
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
                {(formData.realCertificates || formData.certificates || []).map((cert, idx) => (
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
                        {isAr ? `الشهادة #${idx + 1}: ${cert.titleAr || cert.titleEn}` : `Certificate #${idx + 1}: ${cert.titleEn || cert.title}`}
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

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Title (English)</label>
                        <input
                          type="text"
                          value={cert.titleEn || cert.title || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'titleEn', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>عنوان الشهادة (بالعربية 🇸🇦)</label>
                        <input
                          type="text"
                          value={cert.titleAr || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'titleAr', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{isAr ? 'الجهة المصدرة' : 'Issuer'}</label>
                        <input
                          type="text"
                          value={cert.issuer || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'issuer', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{isAr ? 'رقم الاعتماد Credential ID' : 'Credential ID / Reg No'}</label>
                        <input
                          type="text"
                          value={cert.credentialId || ''}
                          onChange={(e) => updateArrayItem('realCertificates', idx, 'credentialId', e.target.value)}
                          className="admin-input"
                        />
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '8px' }}>
                          <ImageIcon size={15} style={{ display: 'inline', marginLeft: '6px', verticalAlign: 'middle' }} />
                          {isAr ? 'صورة الشهادة المعتمدة (Scan Image)' : 'Certificate Scan Image'}
                        </label>
                        <div style={{
                          background: 'var(--bg-glass)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-md)',
                          padding: '14px',
                          display: 'flex',
                          gap: '16px',
                          alignItems: 'flex-start',
                          flexWrap: 'wrap',
                        }}>
                          {cert.image && cert.image !== '__uploading__' && (
                            <img
                              src={cert.image}
                              alt="Cert Preview"
                              style={{ width: '110px', height: '70px', borderRadius: '4px', objectFit: 'cover', border: '2px solid var(--accent-cyan)' }}
                            />
                          )}
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div>
                              <input
                                type="file"
                                accept="image/*"
                                id={`cert-img-${idx}`}
                                style={{ display: 'none' }}
                                onChange={async (e) => {
                                  const file = e.target.files[0];
                                  if (!file) return;

                                  updateArrayItem('realCertificates', idx, 'image', '__uploading__');

                                  const fileName = `certificates/${cert.id || idx}-${Date.now()}.${file.name.split('.').pop()}`;
                                  const { error: uploadError } = await supabase.storage
                                    .from('portfolio-images')
                                    .upload(fileName, file, { upsert: true });

                                  if (uploadError) {
                                    alert(`فشل رفع الشهادة: ${uploadError.message}`);
                                    updateArrayItem('realCertificates', idx, 'image', cert.image || '');
                                    return;
                                  }

                                  const { data: urlData } = supabase.storage
                                    .from('portfolio-images')
                                    .getPublicUrl(fileName);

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
                                  background: cert.image === '__uploading__' ? 'rgba(56,189,248,0.1)' : 'rgba(56,189,248,0.15)',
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
                            <div>
                              <input
                                type="text"
                                value={cert.image && cert.image !== '__uploading__' ? cert.image : ''}
                                onChange={(e) => updateArrayItem('realCertificates', idx, 'image', e.target.value)}
                                placeholder="https://..."
                                className="admin-input"
                              />
                            </div>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr ? `المشاريع ودراسات الحالة (${formData.projects?.length || 0})` : `Projects & Case Studies (${formData.projects?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() => addArrayItem('projects', {
                  id: `proj-${Date.now()}`,
                  slug: `project-${Date.now()}`,
                  titleEn: 'New Project Title',
                  titleAr: 'عنوان مشروع جديد',
                  tagEn: 'Production Platform',
                  tagAr: 'منصة برمجية',
                  featured: true,
                  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
                  tech: ['React', 'Node.js'],
                  demoUrl: 'https://example.com',
                  githubUrl: 'https://github.com',
                  caseStudy: {
                    overviewEn: 'Project Overview...',
                    overviewAr: 'وصف المشروع...',
                    problemEn: 'Problem Statement...',
                    problemAr: 'مشكلة المشروع...',
                    solutionEn: 'Solution Engineering...',
                    solutionAr: 'الحل البرمجي...',
                    featuresEn: ['Feature 1'],
                    featuresAr: ['خاصية 1'],
                    resultsEn: ['Result 1'],
                    resultsAr: ['نتيجة 1'],
                  }
                })}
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
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'إدارة مشاريع الويب، الروابط الحية، الكود المصدري، ودراسات الحالة الكاملة باللغتين.' : 'Manage full stack projects, live links, GitHub repositories, cover images, and detailed case studies.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {(formData.projects || []).map((proj, idx) => (
                <div
                  key={proj.id || idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '22px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h5 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                      {isAr ? `المشروع #${idx + 1}: ${proj.titleAr || proj.titleEn}` : `Project #${idx + 1}: ${proj.titleEn || proj.title}`}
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

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Title (English)</label>
                      <input
                        type="text"
                        value={proj.titleEn || proj.title || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>العنوان (بالعربية 🇸🇦)</label>
                      <input
                        type="text"
                        value={proj.titleAr || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Tag / Badge (English)</label>
                      <input
                        type="text"
                        value={proj.tagEn || proj.subtitle || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'tagEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>الوصف المباشر (بالعربية 🇸🇦)</label>
                      <input
                        type="text"
                        value={proj.tagAr || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'tagAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{isAr ? 'رابط المعاينة الحية' : 'Live Demo URL'}</label>
                      <input
                        type="text"
                        value={proj.demoUrl || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'demoUrl', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{isAr ? 'رابط GitHub' : 'GitHub Repository URL'}</label>
                      <input
                        type="text"
                        value={proj.githubUrl || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'githubUrl', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{isAr ? 'التقنيات المستخدمة (مفصولة بفاصلة)' : 'Tech Stack Badges (Comma separated)'}</label>
                      <input
                        type="text"
                        value={Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech || ''}
                        onChange={(e) => updateArrayItem('projects', idx, 'tech', e.target.value.split(',').map((s) => s.trim()))}
                        className="admin-input"
                      />
                    </div>

                    {/* Project Cover & Multi-Image Gallery Manager */}
                    <div style={{ gridColumn: 'span 2', marginTop: '6px' }}>
                      <label style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '10px' }}>
                        <ImageIcon size={16} style={{ display: 'inline', marginLeft: '6px', verticalAlign: 'middle', color: 'var(--accent-cyan)' }} />
                        {isAr ? '🖼️ معرض صور وسكرين شوتس المشروع (Multiple Project Images Gallery)' : '🖼️ Project Screenshots & Gallery Images'}
                      </label>

                      <div style={{
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '18px',
                      }}>
                        {/* Gallery Thumbnails List */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                          {/* Main Cover Image Badge */}
                          {proj.image && (
                            <div style={{ position: 'relative', width: '130px', borderRadius: '6px', overflow: 'hidden', border: '2px solid var(--accent-cyan)' }}>
                              <img src={proj.image} alt="Cover" style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
                              <span style={{ position: 'absolute', top: '4px', right: '4px', background: 'var(--accent-cyan)', color: '#000', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                                {isAr ? 'الغلاف الرئيسي' : 'Cover'}
                              </span>
                            </div>
                          )}

                          {/* Extra Gallery Images */}
                          {Array.isArray(proj.images) && proj.images.map((imgUrl, gIdx) => {
                            if (imgUrl === proj.image) return null; // Avoid duplicate display of cover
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

                        {/* Upload & Add Gallery Image Bar */}
                        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <input
                            type="file"
                            accept="image/*"
                            id={`proj-gallery-img-${idx}`}
                            style={{ display: 'none' }}
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (!file) return;

                              const fileName = `projects/${proj.id || idx}-${Date.now()}.${file.name.split('.').pop()}`;
                              const { error: uploadError } = await supabase.storage
                                .from('portfolio-images')
                                .upload(fileName, file, { upsert: true });

                              if (uploadError) {
                                alert(`فشل الرفع: ${uploadError.message}`);
                                return;
                              }

                              const { data: urlData } = supabase.storage
                                .from('portfolio-images')
                                .getPublicUrl(fileName);

                              const publicUrl = urlData.publicUrl;
                              const currentGallery = Array.isArray(proj.images) ? [...proj.images] : (proj.image ? [proj.image] : []);
                              if (!currentGallery.includes(publicUrl)) currentGallery.push(publicUrl);

                              updateArrayItem('projects', idx, 'images', currentGallery);
                              if (!proj.image) updateArrayItem('projects', idx, 'image', publicUrl);
                            }}
                          />
                          <label
                            htmlFor={`proj-gallery-img-${idx}`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '8px 16px',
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
                            <span>{isAr ? '➕ رفع صورة جديدة للمشروع (Supabase Storage)' : '➕ Upload New Project Image'}</span>
                          </label>

                          <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
                            <input
                              type="text"
                              placeholder={isAr ? 'أو الصق رابط صورة مباشرة واضغط إضافة' : 'Or paste direct image URL...'}
                              className="admin-input"
                              id={`direct-url-${idx}`}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const inputEl = document.getElementById(`direct-url-${idx}`);
                                if (!inputEl || !inputEl.value.trim()) return;
                                const url = inputEl.value.trim();
                                const currentGallery = Array.isArray(proj.images) ? [...proj.images] : (proj.image ? [proj.image] : []);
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
                              }}
                            >
                              {isAr ? 'إضافة المعرض' : 'Add to Gallery'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Comprehensive Full Case Study Editor */}
                    <div style={{ gridColumn: 'span 2', marginTop: '16px', paddingTop: '18px', borderTop: '1px dashed var(--border-color)' }}>
                      <h6 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '14px', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>📝</span>
                        <span>{isAr ? 'محتوى وبينات دراسة الحالة الشاملة صفحة (/project/)' : 'Full Case Study Page Content (/project/)'}</span>
                      </h6>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                        {/* Overview */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>1. Overview (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.overviewEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), overviewEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>1. نظرة عامة (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.overviewAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), overviewAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Problem */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>2. Problem Statement (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.problemEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), problemEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>2. المشكلة والهدف (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.problemAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), problemAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* My Role */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>3. My Role (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.roleEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), roleEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>3. دوري في المشروع (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.roleAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), roleAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Architecture */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>4. Architecture & Frameworks (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.architectureEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), architectureEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>4. معمارية وهيكلة النظام (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.architectureAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), architectureAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Database Design */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>5. Database Design (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.databaseDesignEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), databaseDesignEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>5. تصميم قاعدة البيانات (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.databaseDesignAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), databaseDesignAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* API Structure */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>6. API Structure & Auth (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.apiStructureEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), apiStructureEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>6. هيكلية الـ APIs والمصادقة (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.apiStructureAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), apiStructureAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Performance */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>7. Performance Optimization (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.performanceEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), performanceEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>7. تحسين الأداء والسرعة (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.performanceAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), performanceAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Security */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>8. Security & OWASP Compliance (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.securityEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), securityEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>8. الأمان والحماية ومعايير OWASP (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.securityAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), securityAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Lessons Learned */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>9. Lessons Learned (English)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.lessonsLearnedEn || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), lessonsLearnedEn: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>9. الدروس المستفادة والأثر (بالعربية 🇸🇦)</label>
                          <textarea
                            rows={2}
                            value={proj.caseStudy?.lessonsLearnedAr || ''}
                            onChange={(e) => {
                              const newCase = { ...(proj.caseStudy || {}), lessonsLearnedAr: e.target.value };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Features List */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Key Features (English - Comma separated)</label>
                          <textarea
                            rows={2}
                            value={Array.isArray(proj.caseStudy?.featuresEn) ? proj.caseStudy.featuresEn.join(', ') : proj.caseStudy?.featuresEn || ''}
                            onChange={(e) => {
                              const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                              const newCase = { ...(proj.caseStudy || {}), featuresEn: list };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>المميزات الرئيسية للنظام (بالعربية - مفصولة بفاصلة)</label>
                          <textarea
                            rows={2}
                            value={Array.isArray(proj.caseStudy?.featuresAr) ? proj.caseStudy.featuresAr.join(', ') : proj.caseStudy?.featuresAr || ''}
                            onChange={(e) => {
                              const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                              const newCase = { ...(proj.caseStudy || {}), featuresAr: list };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>

                        {/* Results List */}
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Measurable Results (English - Comma separated)</label>
                          <textarea
                            rows={2}
                            value={Array.isArray(proj.caseStudy?.resultsEn) ? proj.caseStudy.resultsEn.join(', ') : proj.caseStudy?.resultsEn || ''}
                            onChange={(e) => {
                              const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                              const newCase = { ...(proj.caseStudy || {}), resultsEn: list };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
                            className="admin-input"
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>النتائج والمكاسب المتحققة (بالعربية - مفصولة بفاصلة)</label>
                          <textarea
                            rows={2}
                            value={Array.isArray(proj.caseStudy?.resultsAr) ? proj.caseStudy.resultsAr.join(', ') : proj.caseStudy?.resultsAr || ''}
                            onChange={(e) => {
                              const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                              const newCase = { ...(proj.caseStudy || {}), resultsAr: list };
                              updateArrayItem('projects', idx, 'caseStudy', newCase);
                            }}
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



        {/* ==================== 5. PROCESS TAB ==================== */}
        {activeTab === 'process' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr ? `منهجية سير العمل (${formData.processSteps?.length || 0} خطوات)` : `Process Workflow Steps (${formData.processSteps?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() => addArrayItem('processSteps', {
                  id: `step-${Date.now()}`,
                  titleEn: `${(formData.processSteps?.length || 0) + 1}. New Step Title`,
                  titleAr: `${(formData.processSteps?.length || 0) + 1}. عنوان خطوة جديدة`,
                  descEn: 'Step description and workflow details...',
                  descAr: 'وصف وتفاصيل خطوة العمل المتبعة...',
                })}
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
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'إدارة خطوات منهجية العمل، عناوين الخطوات، وشرح التفاصيل باللغتين العربية والإنجليزية.' : 'Manage methodology workflow steps, titles, and descriptions in both Arabic and English.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {((formData.processSteps && formData.processSteps.length > 0)
                ? formData.processSteps
                : [
                    {
                      id: 'step-1',
                      titleEn: '1. Requirements & Data Analysis',
                      titleAr: '1. متطلبات المشروع وتحليل البيانات',
                      descEn: 'Gathering functional requirements, architecture planning, data modeling & specs.',
                      descAr: 'جمع المتطلبات الوظيفية، تخطيط المعمارية، ونمذجة البيانات والمواصفات.',
                    },
                    {
                      id: 'step-2',
                      titleEn: '2. Architecture & Database Design',
                      titleAr: '2. التخطيط والمعمارية وقواعد البيانات',
                      descEn: 'Designing database schemas, Prisma models, API routes & security policies.',
                      descAr: 'تصميم مخططات قواعد البيانات، نماذج Prisma، ومسارات الـ APIs وسياسات الأمان.',
                    },
                    {
                      id: 'step-3',
                      titleEn: '3. Development & Full-Stack Coding',
                      titleAr: '3. التطوير والبرمجة الكاملة',
                      descEn: 'Building scalable React UI components, Express/Node.js backend & state handlers.',
                      descAr: 'بناء واجهات React قابلة للتوسع، خادم Express/Node.js ومعالجات الحالة.',
                    },
                    {
                      id: 'step-4',
                      titleEn: '4. Testing & Cybersecurity Audit',
                      titleAr: '4. الاختبار وفحص الأمان السيبراني',
                      descEn: 'Conducting security reviews, OWASP Top 10 hardening, JWT auth & unit testing.',
                      descAr: 'إجراء فحص أمني حاسم، حماية OWASP Top 10، وتأمين JWT واختبارات الوحدة.',
                    },
                    {
                      id: 'step-5',
                      titleEn: '5. Deployment & Cloud CI/CD',
                      titleAr: '5. النشر والرفع والربط المباشر',
                      descEn: 'Deploying to Vercel/Render, configuring Supabase PostgreSQL & SSL certificates.',
                      descAr: 'النشر على منصات السحاب، تهيئة Supabase PostgreSQL وتأمين شهادات SSL.',
                    },
                    {
                      id: 'step-6',
                      titleEn: '6. Support & Maintenance',
                      titleAr: '6. الدعم الفني والتطوير المستمر',
                      descEn: '24/7 technical support, speed optimization, backups & continuous features.',
                      descAr: 'دعم فني مستمر، تحسين سرعة الأداء، النسخ الاحتياطي وإضافة الخصائص.',
                    },
                  ]
              ).map((stepItem, idx) => (
                <div
                  key={stepItem.id || idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '22px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      {isAr ? `الخطوة #${idx + 1}: ${stepItem.titleAr || stepItem.titleEn}` : `Step #${idx + 1}: ${stepItem.titleEn || stepItem.titleAr}`}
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

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Title (English)</label>
                      <input
                        type="text"
                        value={stepItem.titleEn || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>عنوان الخطوة (بالعربية 🇸🇦)</label>
                      <input
                        type="text"
                        value={stepItem.titleAr || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Description (English)</label>
                      <textarea
                        rows={3}
                        value={stepItem.descEn || ''}
                        onChange={(e) => updateArrayItem('processSteps', idx, 'descEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>تفاصيل الخطوة (بالعربية 🇸🇦)</label>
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

        {/* ==================== 6. EXPERIENCE TAB ==================== */}
        {activeTab === 'experience' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {isAr ? `الخبرات والمسيرة الأكاديمية (${formData.experienceMilestones?.length || 0})` : `Experience Milestones & Education (${formData.experienceMilestones?.length || 0})`}
              </h4>
              <button
                type="button"
                onClick={() => addArrayItem('experienceMilestones', {
                  step: `0${(formData.experienceMilestones?.length || 0) + 1}`,
                  titleEn: 'New Milestone Title',
                  titleAr: 'مرحلة جديدة',
                  period: '2026',
                  descEn: 'Milestone description...',
                  descAr: 'وصف المرحلة...',
                })}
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
                <span>{isAr ? 'إضافة مرحلة خيرة' : 'Add Milestone'}</span>
              </button>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'تعديل المسار المهني والأكاديمي في AASTMT وجامعة السويدي SUT ومشروعي Ryan Trading و Codexa.' : 'Manage engineering history, academic journey at SUT & AASTMT, company projects, and career milestones.'}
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

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Title (English)</label>
                      <input
                        type="text"
                        value={ms.titleEn || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'titleEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>عنوان المرحلة (بالعربية 🇸🇦)</label>
                      <input
                        type="text"
                        value={ms.titleAr || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'titleAr', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{isAr ? 'الفترة الزمنية' : 'Period / Year'}</label>
                      <input
                        type="text"
                        value={ms.period || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'period', e.target.value)}
                        className="admin-input"
                        placeholder="2024 - 2025"
                      />
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Description (English)</label>
                      <textarea
                        rows={2}
                        value={ms.descEn || ''}
                        onChange={(e) => updateArrayItem('experienceMilestones', idx, 'descEn', e.target.value)}
                        className="admin-input"
                      />
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>الوصف (بالعربية 🇸🇦)</label>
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

        {/* ==================== 7. CONTACT TAB ==================== */}
        {activeTab === 'contact' && (
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>
              {isAr ? 'معلومات التواصل وشبكات التواصل الاجتماعي' : 'Contact Info & Social Links'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {isAr ? 'تعديل الإيميل الرئيسي، رقم الهاتف، رابط الواتساب، وحسابات LinkedIn و GitHub و Upwork.' : 'Update primary email, phone number, location, WhatsApp link, LinkedIn, GitHub, Upwork, and social channels.'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'البريد الإلكتروني الرئيسي' : 'Primary Contact Email'}
                </label>
                <input
                  type="email"
                  value={formData.personalInfo?.email || ''}
                  onChange={(e) => updateNestedState('personalInfo.email', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'رقم الهاتف' : 'Phone Number'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.phone || ''}
                  onChange={(e) => updateNestedState('personalInfo.phone', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'رابط حساب LinkedIn' : 'LinkedIn Profile URL'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.linkedin || ''}
                  onChange={(e) => updateNestedState('personalInfo.linkedin', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'رابط حساب GitHub' : 'GitHub Profile URL'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.github || ''}
                  onChange={(e) => updateNestedState('personalInfo.github', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'رابط حساب Upwork' : 'Upwork Profile URL'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.upwork || ''}
                  onChange={(e) => updateNestedState('personalInfo.upwork', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  {isAr ? 'رابط الواتساب المباشر (WhatsApp)' : 'WhatsApp Direct Link'}
                </label>
                <input
                  type="text"
                  value={formData.personalInfo?.whatsapp || ''}
                  onChange={(e) => updateNestedState('personalInfo.whatsapp', e.target.value)}
                  className="admin-input"
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== 8. INBOX TAB ==================== */}
        {activeTab === 'inbox' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Inbox size={22} color="#f97316" />
                  {isAr ? 'صندوق طلبات العملاء' : 'Client Contact Inbox'}
                  {unreadCount > 0 && (
                    <span style={{
                      background: '#f97316',
                      color: '#fff',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '2px 10px',
                    }}>
                      {unreadCount} {isAr ? 'جديد' : 'new'}
                    </span>
                  )}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {isAr ? 'جميع الطلبات الواردة من عملاء تواصلوا عبر الموقع.' : 'All incoming client requests submitted via the contact form.'}
                </p>
              </div>
              <button
                onClick={fetchContactRequests}
                disabled={requestsLoading}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '8px 16px', borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)', border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer',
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
                <div style={{
                  textAlign: 'center', padding: '60px 20px',
                  background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)',
                  border: '1px dashed var(--border-color)', color: 'var(--text-muted)',
                }}>
                  <Inbox size={40} style={{ marginBottom: '12px', opacity: 0.4 }} />
                  <p style={{ fontSize: '1rem', fontWeight: 600 }}>{isAr ? 'لا توجد طلبات بعد' : 'No requests yet'}</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>{isAr ? 'سيظهر هنا كل عميل يتواصل معك عبر الموقع' : 'Client submissions will appear here'}</p>
                </div>
              )}

              {!requestsLoading && contactRequests.map((req) => (
                <div
                  key={req.id}
                  style={{
                    background: req.is_read ? 'var(--bg-secondary)' : 'rgba(249,115,22,0.06)',
                    border: req.is_read ? '1px solid var(--border-color)' : '1px solid rgba(249,115,22,0.35)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px 22px',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {/* Unread dot */}
                  {!req.is_read && (
                    <span style={{
                      position: 'absolute', top: '18px', right: isAr ? 'auto' : '18px', left: isAr ? '18px' : 'auto',
                      width: '10px', height: '10px', borderRadius: '50%',
                      background: '#f97316', boxShadow: '0 0 8px #f97316',
                    }} />
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                    <div>
                      <h5 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>
                        {req.name}
                        {!req.is_read && (
                          <span style={{
                            marginRight: '8px', marginLeft: '8px',
                            background: 'rgba(249,115,22,0.2)', color: '#f97316',
                            fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px',
                            borderRadius: '999px', border: '1px solid rgba(249,115,22,0.4)',
                          }}>{isAr ? 'جديد' : 'NEW'}</span>
                        )}
                      </h5>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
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
                            dateStyle: 'medium', timeStyle: 'short'
                          })}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                      {!req.is_read && (
                        <button
                          onClick={() => markAsRead(req.id)}
                          title={isAr ? 'تحديد كمقروء' : 'Mark as read'}
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: '6px',
                            padding: '6px 12px', borderRadius: 'var(--radius-sm)',
                            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
                            color: '#22c55e', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600,
                          }}
                        >
                          <Eye size={14} />
                          <span>{isAr ? 'تحديد مقروء' : 'Mark Read'}</span>
                        </button>
                      )}
                      <button
                        onClick={() => deleteRequest(req.id)}
                        title={isAr ? 'حذف الطلب' : 'Delete request'}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          padding: '6px 10px', borderRadius: 'var(--radius-sm)',
                          background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                          color: '#ef4444', fontSize: '0.78rem', cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div style={{
                    background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)',
                    padding: '12px 16px', border: '1px solid var(--border-color)',
                  }}>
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
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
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
      `}</style>
    </div>
  );
};
