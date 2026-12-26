import {ProjectTimeline} from './ProjectTimeline'
import type { Project } from '../domain/entities/Resume';

interface Props {
  projects: Project[];
  onBack: () => void;
}

export function ProjectsPage({ projects, onBack }: Props) {
  return (
    <section className="section">
      <button
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        &larr; Back to Home
      </button>

      <h3 className="section-title">All Projects</h3>
      <ProjectTimeline projects={projects}/>
    </section>
  );
}
