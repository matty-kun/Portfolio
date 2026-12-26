import {ProjectTimeline} from './ProjectTimeline'
import type { Project } from '../domain/entities/Resume';

interface Props {
  projects: Project[];
  expandedProjects: Set<number>;
  onToggle: (index: number) => void;
  onBack: () => void;
}

function ProjectCard({
  project,
  index,
  isExpanded,
  onToggle,
}: {
  project: Project;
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
              <a
                href={project.websiteName.startsWith('http') ? project.websiteName : `https://${project.websiteName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="project-website-pill"
                onClick={(e) => e.stopPropagation()}
                title="Visit Website"
              >
                Website ↗
              </a>
            )}
            {project.videoLink && (
              <a
                href={project.videoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-website-pill"
                onClick={(e) => e.stopPropagation()}
                title="Watch Video Demo"
              >
                Video ↗
              </a>
            )}
            {project.repositoryLink && (
              <a
                href={project.repositoryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-website-pill"
                onClick={(e) => e.stopPropagation()}
                title="GitHub Repository"
              >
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
            {project.bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPage({ projects, expandedProjects, onToggle, onBack }: Props) {
  return (
    <section className="section">
      <button
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        &larr; Back to Home
      </button>

      <h3 className="section-title">All Projects</h3>


        <ProjectTimeline projects={projects} renderProject={(project, index) => (
          <ProjectCard
            key={index}
            project={project}
            index={index}
            isExpanded={expandedProjects.has(index)}
            onToggle={onToggle}
          />
        )}/>
    </section>
  );
}
