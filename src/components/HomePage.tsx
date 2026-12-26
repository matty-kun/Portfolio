import type { Resume } from '../domain/entities/Resume';
import type { RefObject } from 'react';
import { getSocialIcon } from '../utils/icons';

interface Props {
  resumeData: Resume;
  expandedProjects: Set<number>;
  onToggleProject: (index: number) => void;
  onNavigate: (page: 'projects' | 'certificates') => void;
  onSelectCert: (index: number) => void;
  galleryRef: RefObject<HTMLDivElement | null>;
  scrollGallery: (dir: 'left' | 'right') => void;
  setIsProjectModalOpen: (v: boolean) => void;
}

// ---------------------------------------------------------------------------
// Shared ProjectCard (home preview variant)
// ---------------------------------------------------------------------------
function ProjectCard({
  project,
  index,
  isExpanded,
  onToggle,
}: {
  project: Resume['projects'][0];
  index: number;
  isExpanded: boolean;
  onToggle: (i: number) => void;
}) {
  return (
    <div className="project-card" onClick={() => onToggle(index)}>
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', width: '100%' }}>
          <h4 className="project-title" style={{ margin: 0 }}>{project.title}</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            {project.websiteName && (
              <a href={project.websiteName.startsWith('http') ? project.websiteName : `https://${project.websiteName}`} target="_blank" rel="noopener noreferrer" className="project-website-pill" onClick={e => e.stopPropagation()} title="Visit Website">
                Website ↗
              </a>
            )}
            {project.videoLink && (
              <a href={project.videoLink} target="_blank" rel="noopener noreferrer" className="project-website-pill" onClick={e => e.stopPropagation()} title="Watch Video Demo">
                Video ↗
              </a>
            )}
            {project.repositoryLink && (
              <a href={project.repositoryLink} target="_blank" rel="noopener noreferrer" className="project-website-pill" onClick={e => e.stopPropagation()} title="GitHub Repository">
                GitHub ↗
              </a>
            )}
          </div>
        </div>
        <p className="project-short-desc" style={{ marginTop: '0.4rem', marginBottom: 0, width: '100%', textAlign: 'left' }}>
          {project.shortDescription || project.subtitle}
        </p>
      </div>
      <div className={`project-full-details ${isExpanded ? 'expanded' : ''}`}>
        <div className="project-full-details-inner">
          <p className="project-description">{project.description}</p>
          <ul className="project-bullets">
            {project.bullets.map((bullet, idx) => <li key={idx}>{bullet}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HomePage
// ---------------------------------------------------------------------------
export function HomePage({
  resumeData,
  expandedProjects,
  onToggleProject,
  onNavigate,
  onSelectCert,
  galleryRef,
  scrollGallery,
}: Props) {
  return (
    <>
      <div className="grid-layout">
        {/* Left Column */}
        <aside className="sidebar-column">
          {resumeData.experience?.length ? (
            <section id="Experience" className="section sec-experience">
              <h3 className="section-title">Experience</h3>
              {resumeData.experience.map(exp => (
                <article key={exp.company} className="entry">
                  <div className="mark" aria-hidden="true">{exp.subItems ? 'ND' : '</>'}</div>
                  <div>
                    <h4>{exp.company}</h4>
                    <p>{exp.role.replace(' ??','')}</p>
                    <time>{exp.year}</time>
                  </div>
                  {exp.description && <p>{exp.description}</p>}
                  {exp.subItems?.map(sub=>(
                    <div className="role" key={sub.company}>
                      <strong>{sub.company}</strong> {sub.role}<time>{sub.year}</time>
                    </div>
                  ))}
                </article>
              ))}
            </section>
          ) : null}
          {/* About */}
          <section id="About" className="section sec-about">
            <h3 className="section-title">About Me</h3>
            <div className="summary-text" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {resumeData.summary.split('\n\n').map((para, i) => (
                <p key={i} style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.8 }}>{para}</p>
              ))}
            </div>
          </section>

          {/* Projects preview */}
          <section id="Work" className="section sec-projects">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 className="section-title" style={{ margin: 0, flex: 1 }}>Work</h3>
              {resumeData.projects.length > 4 && (
                <button onClick={() => onNavigate('projects')} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.95rem', padding: '0 0 0 1rem', flexShrink: 0 }}>
                  View All &gt;
                </button>
              )}
            </div>
            <div className="projects-grid">
              {resumeData.projects.slice(0, 4).map((project, index) => (
                <ProjectCard key={index} project={project} index={index} isExpanded={expandedProjects.has(index)} onToggle={onToggleProject} />
              ))}
            </div>
          </section>

          {/* Extras & Certs */}
          <section id="Certificates" className="section sec-certs">
            <h3 className="section-title">Extras &amp; Certifications</h3>
            <div className="sidebar-grid">
              {resumeData.extras.map((extra, index) => {
                const hasCert = extra.link && extra.link !== '#';
                if (hasCert) {
                  return (
                    <button
                      key={index}
                      onClick={() => { onSelectCert(index); onNavigate('certificates'); }}
                      className="block-card"
                      style={{ cursor: 'pointer', fontFamily: 'inherit' }}
                    >
                      <span className="block-card-title">{extra.title}</span>
                      <span className="block-card-sub">View Certificate ↗</span>
                    </button>
                  );
                }
                return (
                  <div key={index} className="block-card">
                    <span className="block-card-title">{extra.title}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Connect */}
          {resumeData.socials && resumeData.socials.length > 0 && (
            <section id="Connect" className="section sec-socials">
              <h3 className="section-title">Connect</h3>
              <div className="sidebar-grid">
                {resumeData.socials.map((social, idx) => (
                  <a key={idx} href={social.link} target="_blank" rel="noopener noreferrer" className="block-card" title={social.platform}>
                    {getSocialIcon(social.platform)}
                    <span className="block-card-title" style={{ marginTop: '0.25rem' }}>{social.platform}</span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* Right Column */}
        <div className="main-column">
          {/* Skills */}
          <section id="Skills" className="section sec-skills">
            <h3 className="section-title">Skills</h3>
            {resumeData.skillCategories.map((category, index) => (
              <div key={index} className="skill-category">
                <h4 className="skill-title">{category.title}</h4>
                <div className="skill-list">
                  {category.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </section>


        </div>
      </div>

      {/* Gallery */}
      {resumeData.gallery && resumeData.gallery.length > 0 && (
        <section id="Gallery" className="section sec-gallery">
          <h3 className="section-title">Gallery</h3>
          <div className="gallery-wrapper">
            <button className="gallery-arrow left" onClick={() => scrollGallery('left')} aria-label="Scroll Left">&#8592;</button>
            <div className="gallery-container" ref={galleryRef}>
              {/* Images rendered twice — the RAF loop resets at the halfway point for a seamless infinite scroll */}
              {[...resumeData.gallery, ...resumeData.gallery].map((imgSrc, index) => (
                <img key={index} src={imgSrc} alt={`Gallery image ${index + 1}`} className="gallery-img" loading="lazy" />
              ))}
            </div>
            <button className="gallery-arrow right" onClick={() => scrollGallery('right')} aria-label="Scroll Right">&#8594;</button>
          </div>
        </section>
      )}
    </>
  );
}
