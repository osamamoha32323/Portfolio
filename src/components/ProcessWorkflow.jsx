import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { FileSearch, Compass, Code2, ShieldCheck, Rocket, Headphones } from 'lucide-react';

export const ProcessWorkflow = () => {
  const { t, lang } = useLanguage();
  const { portfolioData } = usePortfolioData();
  const isAr = lang === 'ar';

  const defaultIcons = [
    <FileSearch size={24} color="var(--accent-cyan)" />,
    <Compass size={24} color="var(--accent-violet)" />,
    <Code2 size={24} color="var(--accent-green)" />,
    <ShieldCheck size={24} color="#f59e0b" />,
    <Rocket size={24} color="#ec4899" />,
    <Headphones size={24} color="#3b82f6" />,
  ];

  const stepsList = (portfolioData.processSteps && portfolioData.processSteps.length > 0)
    ? portfolioData.processSteps
    : [
        {
          id: 'step-1',
          titleEn: '1. Project Requirements & Data Analysis',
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
      ];

  return (
    <section id="workflow" className="section-container">
      <div className="section-header">
        <h2>{t("workflow.title")}</h2>
        <p>{t("workflow.subtitle")}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}
      >
        {stepsList.map((step, idx) => {
          const stepTitle = isAr ? (step.titleAr || step.titleEn) : (step.titleEn || step.titleAr);
          const stepDesc = isAr ? (step.descAr || step.descEn) : (step.descEn || step.descAr);
          const icon = defaultIcons[idx % defaultIcons.length];

          return (
            <div
              key={step.id || idx}
              className="glass-card"
              style={{
                padding: '28px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  {icon}
                </div>
                <h3 style={{ fontSize: '1.15rem' }}>{stepTitle}</h3>
              </div>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                }}
              >
                {stepDesc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
