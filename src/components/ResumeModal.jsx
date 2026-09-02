import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { X, Download, Mail, Phone, MapPin, Award, GraduationCap, Briefcase, Code, Check } from 'lucide-react';

export const ResumeModal = ({ isOpen, onClose }) => {
  const { t, lang } = useLanguage();

  if (!isOpen) return null;

  const isAr = lang === 'ar';
  const email = portfolioData?.personalInfo?.email || 'osama.mohamedr3d33@gmail.com';
  const phone = portfolioData?.personalInfo?.phone || '+20 1556701167';
  const resumeUrl = portfolioData?.personalInfo?.resumePdfUrl || '/resume.pdf';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999999,
        background: 'rgba(5, 8, 15, 0.96)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '920px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '40px',
          position: 'relative',
          border: '1px solid var(--border-highlight)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.7)',
          background: '#0a0d16',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Icon Top Corner */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            background: 'rgba(255, 255, 255, 0.08)',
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
          <X size={18} />
        </button>

        {/* Download PDF Button Top Left */}
        <div style={{ position: 'absolute', top: '24px', left: '70px' }}>
          <a
            href={resumeUrl}
            download="Osama_Mohamed_Zaitoun_Resume.pdf"
            className="btn-primary"
            style={{
              fontSize: '0.85rem',
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Download PDF</span>
            <Download size={15} />
          </a>
        </div>

        {/* Header Title Section */}
        <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, letterSpacing: '0.5px', color: '#ffffff', marginBottom: '6px' }}>
            OSAMA MOHAMED ZAITOUN
          </h1>
          <p style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '10px' }}>
            Cybersecurity Engineer (In Progress) & Full Stack Web Developer
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              Egypt <MapPin size={14} color="var(--accent-cyan)" />
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {email} <Mail size={14} color="var(--accent-cyan)" />
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {phone} <Phone size={14} color="var(--accent-cyan)" />
            </span>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.08)', margin: '24px 0' }} />

        {/* 1. Professional Summary */}
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, textAlign: 'right' }}>
            PROFESSIONAL SUMMARY
          </h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.94rem', textAlign: 'right' }}>
            Driven Cybersecurity student and Full-Stack Developer with practical experience in web application engineering, workflow automation, and business system deployment. Proficient in building modern, responsive applications using React and Node.js alongside automating complex operational tasks with Python. Passionate about software engineering, network security, and delivering production-ready digital solutions for growing enterprises.
          </p>
        </section>

        {/* 2. Education */}
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
            <span>EDUCATION</span>
            <GraduationCap size={20} />
          </h3>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.95rem' }}>
                Expected Graduation: 2027
              </span>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>
                Elsewedy University of Technology (SUT)
              </span>
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', fontStyle: 'italic', textAlign: 'right' }}>
              Bachelor of Engineering Technology – Cybersecurity
            </div>
          </div>
        </section>

        {/* 3. Technical Skills */}
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
            <span>TECHNICAL SKILLS</span>
            <Code size={20} />
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.92rem' }}>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Front-End: </span>
              <span style={{ color: 'var(--text-secondary)' }}>React.js, Vite, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+)</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Programming: </span>
              <span style={{ color: 'var(--text-secondary)' }}>Python, JavaScript (ES6+), SQL, HTML5, CSS3</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Database: </span>
              <span style={{ color: 'var(--text-secondary)' }}>PostgreSQL, Prisma ORM, SQL Query Indexing</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Back-End: </span>
              <span style={{ color: 'var(--text-secondary)' }}>Node.js, Express.js, RESTful APIs, JWT Auth</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Tools & Platforms: </span>
              <span style={{ color: 'var(--text-secondary)' }}>Git, GitHub, VS Code, Postman, Vercel</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#ffffff', fontWeight: 700 }}>Cybersecurity: </span>
              <span style={{ color: 'var(--text-secondary)' }}>Networking Fundamentals, Linux Basics, Python Automation, Penetration Testing</span>
            </div>
          </div>
        </section>

        {/* 4. Key Production Projects */}
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
            <span>KEY PRODUCTION PROJECTS</span>
            <Briefcase size={20} />
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Project 1 */}
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.86rem', fontWeight: 500 }}>(edku-overseas.com)</span>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#ffffff' }}>Ryan Trading Business Website</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--accent-violet)', marginBottom: '10px', fontWeight: 600, textAlign: 'right' }}>
                Tech Stack: React, Node.js, PostgreSQL, Prisma ORM, Tailwind CSS
              </div>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '0.91rem', lineHeight: 1.7, textAlign: 'right' }}>
                <li style={{ marginBottom: '4px' }}>• Engineered a full-stack web application for an international import & export enterprise.</li>
                <li style={{ marginBottom: '4px' }}>• Built responsive UI components, product management workflows, and corporate profile modules.</li>
                <li>• Developed and integrated REST APIs connected to PostgreSQL via Prisma ORM.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.86rem', fontWeight: 500 }}>(codexa-xx.vercel.app)</span>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#ffffff' }}>Codexa Portfolio Website</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--accent-violet)', marginBottom: '10px', fontWeight: 600, textAlign: 'right' }}>
                Tech Stack: React, Vite, Tailwind CSS, Vercel
              </div>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '0.91rem', lineHeight: 1.7, textAlign: 'right' }}>
                <li style={{ marginBottom: '4px' }}>• Designed and built an interactive personal portfolio featuring bilingual support (Arabic & English).</li>
                <li>• Implemented modern visual UI animations and flexible layouts for optimal cross-device performance.</li>
              </ul>
            </div>

            {/* Project 3 */}
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#ffffff' }}>Python Workflow Automation Suite</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--accent-violet)', marginBottom: '10px', fontWeight: 600, textAlign: 'right' }}>
                Tech Stack: Python, File Management, Data Processing Libraries
              </div>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '0.91rem', lineHeight: 1.7, textAlign: 'right' }}>
                <li style={{ marginBottom: '4px' }}>• Developed custom Python scripts to automate repetitive operational processes and daily workflows.</li>
                <li>• Built utility tools for efficient data processing, file handling, and automated task execution.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Official Certifications */}
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
            <span>OFFICIAL CERTIFICATIONS</span>
            <Award size={20} />
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px 20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>May 2026</span>
              <div style={{ textAlign: 'right' }}>
                <strong style={{ color: '#ffffff', fontSize: '1.02rem' }}>Network Addressing and Basic Troubleshooting</strong>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginTop: '2px' }}>Cisco Networking Academy – Elsewedy University of Technology</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px 20px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>October 2023</span>
              <div style={{ textAlign: 'right' }}>
                <strong style={{ color: '#ffffff', fontSize: '1.02rem' }}>Programming Using Python Language</strong>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginTop: '2px' }}>The Arab Academy for Science, Technology & Maritime Transport (AASTMT)</div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Soft Skills */}
        <section style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, textAlign: 'right' }}>
            SOFT SKILLS
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end' }}>
            {["Fast Learner", "Time Management", "Teamwork", "Communication", "Problem Solving", "Attention to Detail"].map((skill, i) => (
              <span
                key={i}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '7px 16px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.86rem',
                  color: '#ffffff',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{skill}</span>
                <Check size={14} color="var(--accent-cyan)" />
              </span>
            ))}
          </div>
        </section>

        {/* Bottom Close Button */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{
              padding: '10px 28px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            Close Resume
          </button>
        </div>
      </div>
    </div>
  );
};
