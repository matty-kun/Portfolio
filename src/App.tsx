import { Masthead } from './components/Masthead';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import heroImg from './assets/profile_suit.jpg';
import type { Resume } from './domain/entities/Resume';
import { dbService } from './supabaseClient';
import { useResumeContext } from './context/ResumeContext';
import { useTheme } from './hooks/useTheme';
import { useCursor } from './hooks/useCursor';
import { useGalleryScroll } from './hooks/useGalleryScroll';
import { useInquiryForm } from './hooks/useInquiryForm';
import { useAdmin } from './hooks/useAdmin';
import { useProfileImage } from './hooks/useProfileImage';
import { CertificatesPage } from './components/CertificatesPage';
import { ProjectsPage } from './components/ProjectsPage';
import { HomePage } from './components/HomePage';
import { AdminPage } from './components/AdminPage';
import { ProjectInquiryModal } from './components/modals/ProjectInquiryModal';
import { ClientDashboardModal } from './components/modals/ClientDashboardModal';
import { AdminLoginModal } from './components/modals/AdminLoginModal';
import './index.css';

// ---------------------------------------------------------------------------
// View transition helper (shared by navigateTo + selectCertificate)
// ---------------------------------------------------------------------------
const safeStartViewTransition = (callback: () => void) => {
  if (!document.startViewTransition) { callback(); return; }
  try {
    const t = document.startViewTransition(callback);
    t.ready.catch(() => {});
    t.finished.catch(() => {});
  } catch { callback(); }
};

// ---------------------------------------------------------------------------
// App — responsible only for routing, shell layout, and wiring hooks
// ---------------------------------------------------------------------------
function App() {
  const { getResumeUseCase } = useResumeContext();

  const [resumeData, setResumeData] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set());
  const [selectedCertIndex, setSelectedCertIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState<'home' | 'projects' | 'certificates' | 'admin'>(() => {
    if (window.location.pathname.includes('projects')) return 'projects';
    if (window.location.pathname.includes('certificates')) return 'certificates';
    if (window.location.hash.includes('admin') || window.location.hash.includes('developer')) return 'admin';
    return 'home';
  });

  const { theme, toggleTheme } = useTheme();
  const { cursorDotRef, cursorRingRef } = useCursor([currentPage, resumeData]);
  const { galleryRef, scrollGallery } = useGalleryScroll(
    !!(resumeData?.gallery?.length)
  );
  const profileImage = useProfileImage();
  const inquiryForm = useInquiryForm(dbService);
  const admin = useAdmin(dbService);

  // Fetch resume data
  useEffect(() => {
    getResumeUseCase.execute()
      .then(data => setResumeData(data))
      .catch(err => console.error('Failed to fetch resume data', err))
      .finally(() => setLoading(false));
  }, [getResumeUseCase]);

  // Handle hash-based admin navigation
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin' || window.location.hash === '#developer') {
        if (admin.isAdmin) {
          setCurrentPage('admin');
        } else {
          admin.setIsAdminModalOpen(true);
        }
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [admin.isAdmin]);

  // Popstate navigation
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.includes('projects')) setCurrentPage('projects');
      else if (window.location.pathname.includes('certificates')) setCurrentPage('certificates');
      else setCurrentPage('home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll lock when modals are open
  useEffect(() => {
    const locked = inquiryForm.isProjectModalOpen || admin.isDashboardOpen || admin.isAdminModalOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [inquiryForm.isProjectModalOpen, admin.isDashboardOpen, admin.isAdminModalOpen]);

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------
  const navigateTo = (page: 'home' | 'projects' | 'certificates') => {
    const newUrl = page === 'home' ? '/' : `/${page}`;
    safeStartViewTransition(() => {
      flushSync(() => {
        window.history.pushState({}, '', newUrl);
        setCurrentPage(page);
      });
    });
  };

  const toggleProject = (index: number) => {
    setExpandedProjects(prev => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  };

  const selectCertificate = (index: number) => {
    setSelectedCertIndex(index);
  };

  if (loading || !resumeData) return null;

  // ---------------------------------------------------------------------------
  // Admin page (full-screen early return)
  // ---------------------------------------------------------------------------
  if (currentPage === 'admin') {
    return (
      <>
        <AdminPage
          {...admin}
          onLogout={() => { admin.setIsAdmin(false); setCurrentPage('home'); }}
        />
        <div className="cursor-dot" ref={cursorDotRef} />
        <div className="cursor-ring" ref={cursorRingRef} />
      </>
    );
  }

  // ---------------------------------------------------------------------------
  // Main shell
  // ---------------------------------------------------------------------------
  return (
    <>
      <main className="resume-container" style={{ position: 'relative' }}>

        <Masthead github={resumeData.github} theme={theme} toggleTheme={toggleTheme} home={currentPage==='home'}/>
        <header className="intro">
          <div className="identity">
            <div className="portrait" onMouseEnter={profileImage.handleMouseEnter}
              onMouseLeave={profileImage.handleMouseLeave} onClick={profileImage.handleProfileClick}>
              <img src={profileImage.isHoveredProfile ? profileImage.avatarUrl : heroImg} alt={resumeData.name}/>
            </div>
            <div>
              <h1>{resumeData.name} <span>✌️</span></h1>
              <small>🌏 {resumeData.location}</small>
            </div>
            <button onClick={() => inquiryForm.setIsProjectModalOpen(true)}>Start a project ↗</button>
          </div>
          <h2>I build software for my community.</h2>
          <p>I’m Matt, a software engineer and computer science student. I’m working on FarePay for local commuters and bringing developers together through CODAX.</p>
          <div><div>{admin.submittedProjects.length > 0 && (
                <button onClick={() => admin.setIsDashboardOpen(true)} className="email-me-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: '1px dashed var(--border-color)', color: 'var(--text-primary)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="0" ry="0"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/></svg>
                  Client Hub ({admin.submittedProjects.length})
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        {currentPage === 'certificates' ? (
          <CertificatesPage
            extras={resumeData.extras}
            selectedIndex={selectedCertIndex}
            onSelect={selectCertificate}
            onBack={() => navigateTo('home')}
          />
        ) : currentPage === 'projects' ? (
          <ProjectsPage
            projects={resumeData.projects}
            expandedProjects={expandedProjects}
            onToggle={toggleProject}
            onBack={() => navigateTo('home')}
          />
        ) : (
          <HomePage
            resumeData={resumeData}
            expandedProjects={expandedProjects}
            onToggleProject={toggleProject}
            onNavigate={navigateTo}
            onSelectCert={selectCertificate}
            galleryRef={galleryRef}


            scrollGallery={scrollGallery}
            setIsProjectModalOpen={inquiryForm.setIsProjectModalOpen}
          />
        )}

        <footer style={{ marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
            &copy; {new Date().getFullYear()} {resumeData.name}. All rights reserved.
          </div>
        </footer>
      </main>

      {/* Modals */}
      <ProjectInquiryModal
        {...inquiryForm}
        isDashboardOpen={admin.isDashboardOpen}
        setIsDashboardOpen={admin.setIsDashboardOpen}
      />
      <ClientDashboardModal
        isDashboardOpen={admin.isDashboardOpen}
        onClose={() => admin.setIsDashboardOpen(false)}
        submittedProjects={admin.submittedProjects}
        onClientDelete={admin.handleClientDelete}
      />
      <AdminLoginModal
        isAdminModalOpen={admin.isAdminModalOpen}
        adminPasscode={admin.adminPasscode}
        setAdminPasscode={admin.setAdminPasscode}
        onClose={() => admin.setIsAdminModalOpen(false)}
        onSubmit={(e) => { admin.handleAdminLogin(e); if (admin.isAdmin) setCurrentPage('admin'); }}
      />

      {/* Custom cursor */}
      <div className="cursor-dot" ref={cursorDotRef} />
      <div className="cursor-ring" ref={cursorRingRef} />
    </>
  );
}

export default App;
