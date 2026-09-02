import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GithubIcon } from './SocialIcons';
import {
  X, ExternalLink, Layers, AlertCircle, UserCheck, Cpu,
  Database, Network, Zap, ShieldCheck, BookOpen, CheckCircle
} from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  const { t, lang } = useLanguage();

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  const cs = project.caseStudy;
  const title = lang === 'ar' ? project.titleAr : project.titleEn;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999999,
        background: 'rgba(5, 7, 12, 0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '40px',
          position: 'relative',
          border: '1px solid var(--border-highlight)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: lang === 'ar' ? 'auto' : '20px',
            left: lang === 'ar' ? '20px' : 'auto',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            padding: '8px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '24px' }}>
          <span
            style={{
              color: 'var(--accent-cyan)',
              fontWeight: 700,
              fontSize: '0.88rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}
          >
            Detailed Technical Case Study
          </span>
          <h2 style={{ fontSize: '2rem', marginTop: '6px', marginBottom: '12px' }}>
            {title}
          </h2>

          {/* Action Links */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <span>{t("projects.liveDemo")}</span>
                <ExternalLink size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <GithubIcon size={16} />
                <span>{t("projects.github")}</span>
              </a>
            )}
          </div>
        </div>

        <hr style={{ borderColor: 'var(--border-color)', margin: '24px 0' }} />

        {/* 13 Technical Case Study Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* 1. Overview */}
          <section>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', marginBottom: '10px', color: 'var(--accent-cyan)' }}>
              <Layers size={20} />
              <span>{t("caseStudy.overview")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {lang === 'ar' ? cs.overviewAr : cs.overviewEn}
            </p>
          </section>

          {/* 2. Problem Statement */}
          <section>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', marginBottom: '10px', color: '#f59e0b' }}>
              <AlertCircle size={20} />
              <span>{t("caseStudy.problem")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {lang === 'ar' ? cs.problemAr : cs.problemEn}
            </p>
          </section>

          {/* 3. My Role */}
          <section>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', marginBottom: '10px', color: 'var(--accent-violet)' }}>
              <UserCheck size={20} />
              <span>{t("caseStudy.role")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {lang === 'ar' ? (cs.roleAr || cs.roleEn || 'مطور ويب متكامل • مصمم قواعد البيانات • مهندس خلفية • إدارة السيرفرات والتفريغ') : (cs.roleEn || 'Full Stack Developer • Database Designer • Backend Engineer • Deployment & DevOps')}
            </p>
          </section>

          {/* 4. System Architecture & Tech Stack */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: 'var(--accent-cyan)' }}>
                <Cpu size={18} />
                <span>{t("caseStudy.architecture")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {lang === 'ar' ? (cs.architectureAr || cs.architectureEn || 'معمارية عالية الأداء تربط الواجهة بالسيرفر وقاعدة البيانات مباشرة') : (cs.architectureEn || 'High-performance architecture connecting Frontend, REST APIs, and database engines.')}
              </p>
            </section>

            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: 'var(--accent-violet)' }}>
                <Layers size={18} />
                <span>{t("caseStudy.techStack")}</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(cs.techStack || project.tech || []).map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* 5. Database Design & API Structure */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: '#10b981' }}>
                <Database size={18} />
                <span>{t("caseStudy.database")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {lang === 'ar'
                  ? (cs.databaseDesignAr || cs.databaseDesignEn || 'تصميم قاعدة بيانات PostgreSQL محسنة مع نموذج العلاقات والفهارس وحماية الاستعلامات.')
                  : (cs.databaseDesignEn || 'Designed a normalized PostgreSQL database with Prisma ORM, relational models, optimized indexing, and secure query handling.')}
              </p>
            </section>

            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: '#3b82f6' }}>
                <Network size={18} />
                <span>{t("caseStudy.api")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {lang === 'ar'
                  ? (cs.apiStructureAr || cs.apiStructureEn || 'تطوير واجهات برمجة التطبيقات RESTful APIs مع مصادقة JWT، التحقق من البيانات، والتحكم بالصلاحيات.')
                  : (cs.apiStructureEn || 'Developed RESTful APIs with JWT authentication, input validation, role-based authorization, and optimized CRUD operations.')}
              </p>
            </section>
          </div>

          {/* 6. Challenges & Solutions */}
          <section className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '12px', color: 'var(--text-primary)' }}>
              {t("caseStudy.challenges")}
            </h3>
            <div style={{ marginBottom: '10px' }}>
              <strong>Challenge: </strong>
              <span style={{ color: 'var(--text-secondary)' }}>
                {lang === 'ar' ? (cs.challengesAr || cs.challengesEn) : (cs.challengesEn || cs.challengesAr)}
              </span>
            </div>
            <div>
              <strong style={{ color: 'var(--accent-green)' }}>Engineering Solution: </strong>
              <span style={{ color: 'var(--text-secondary)' }}>
                {lang === 'ar' ? (cs.solutionsAr || cs.solutionsEn || cs.solutionAr || cs.solutionEn) : (cs.solutionsEn || cs.solutionEn || cs.solutionsAr || cs.solutionAr)}
              </span>
            </div>
          </section>

          {/* 7. Performance & Security */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: 'var(--accent-cyan)' }}>
                <Zap size={18} />
                <span>{t("caseStudy.performance")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {lang === 'ar'
                  ? (cs.performanceAr || cs.performanceEn || 'تحسين تسليم الصور والاستجابة عبر تسريع استعلامات قاعدة البيانات وتقليل زمن استجابة الـ APIs.')
                  : (cs.performanceEn || 'Optimized image delivery using lazy loading and compression while reducing API response times through database indexing and query optimization.')}
              </p>
            </section>

            <section className="glass-card" style={{ padding: '20px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', marginBottom: '8px', color: '#ec4899' }}>
                <ShieldCheck size={18} />
                <span>{t("caseStudy.security")}</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {lang === 'ar'
                  ? (cs.securityAr || cs.securityEn || 'تطبيق مصادقة JWT، تشفير كلمة المرور بـ bcrypt، معالجة المدخلات، ترويسات Helmet الأمنية، وتقييد المعدل وفق ممارسات OWASP.')
                  : (cs.securityEn || 'Implemented JWT authentication, password hashing with bcrypt, input sanitization, Helmet security headers, rate limiting, CORS policies, and OWASP Top 10 best practices.')}
              </p>
            </section>
          </div>

          {/* 8. Lessons Learned */}
          <section>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.15rem', marginBottom: '10px', color: 'var(--text-primary)' }}>
              <BookOpen size={20} color="var(--accent-violet)" />
              <span>{t("caseStudy.lessons")}</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {lang === 'ar'
                ? (cs.lessonsLearnedAr || cs.lessonsLearnedEn || 'بناء المشاريع الإنتاجية يعزز الخبرة في رفع السيرفرات، تحسين قواعد البيانات العلاقاتية، المعمارية القابلة للتوسع، والتطوير الآمن.')
                : (cs.lessonsLearnedEn || 'Building production projects improved my experience in production deployment, relational database optimization, scalable architecture, and secure backend development.')}
            </p>
          </section>
        </div>

        {/* Modal Footer Close */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <button onClick={onClose} className="btn-secondary">
            {t("caseStudy.close")}
          </button>
        </div>
      </div>
    </div>
  );
};
