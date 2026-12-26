import { getStatusLevel } from '../../utils/status';
import { getBusinessIcon } from '../../utils/status';

interface Props {
  isDashboardOpen: boolean;
  onClose: () => void;
  submittedProjects: any[];
  onClientDelete: (id: string) => void;
}

export function ClientDashboardModal({ isDashboardOpen, onClose, submittedProjects, onClientDelete }: Props) {
  if (!isDashboardOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content dashboard-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <button className="modal-close-btn" onClick={onClose} style={{ cursor: 'none' }}>&times;</button>
        <h4 className="modal-title">Client Hub Dashboard</h4>

        <div className="dashboard-content" style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
          <div className="dashboard-welcome-card" style={{ padding: '1.25rem', border: '1px dashed var(--border-color)', marginBottom: '1.5rem', background: 'var(--bg-primary)' }}>
            <h5 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              👋 Welcome to your Project Hub!
            </h5>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              This dashboard tracks all system inquiries you have generated. Matthew has received your project brief! To secure a slot and finalize the system architecture details, make sure to book your discovery call.
            </p>
          </div>

          <h5 className="sidebar-title" style={{ fontSize: '0.9rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem' }}>
            Your Generated Roadmaps ({submittedProjects.length})
          </h5>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {submittedProjects.filter(p => p.status !== 'Archived').map(proj => {
              const bizIcon = getBusinessIcon(proj.business);
              const level = getStatusLevel(proj.status);

              const steps = [
                { label: 'Brief Received', lvl: 1 },
                { label: 'Brief Accepted', lvl: 2 },
                { label: 'Discovery Call', lvl: 3 },
                { label: 'Development',    lvl: 4 },
                { label: 'Testing',        lvl: 5 },
                { label: 'Finished',       lvl: 6 },
              ];

              return (
                <div key={proj.id} className="dashboard-project-card" style={{ border: '1px solid var(--border-color)', padding: '1.5rem', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.05em' }}>{proj.id}</span>
                      <h6 style={{ margin: '0.1rem 0 0', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{bizIcon} {proj.business}</h6>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{proj.email}</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', padding: '0.25rem 0.5rem' }}>{proj.date}</span>
                  </div>

                  {/* Roadmap timeline */}
                  <div className="roadmap-timeline" style={{ display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '10px', left: '8%', right: '8%', height: '1px', background: 'var(--border-color)', zIndex: 1 }} />
                    {steps.map(step => (
                      <div key={step.lvl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, zIndex: 2 }}>
                        <div style={{ width: '20px', height: '20px', background: level > step.lvl ? 'var(--accent)' : 'var(--bg-primary)', border: level >= step.lvl ? '2px solid var(--accent)' : '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: level > step.lvl ? '#fff' : 'var(--accent)', fontSize: '10px', fontWeight: 'bold' }}>
                          {level > step.lvl ? '✓' : level === step.lvl ? '•' : ''}
                        </div>
                        <span style={{ fontSize: '0.72rem', marginTop: '0.4rem', fontWeight: level >= step.lvl ? 600 : 400, color: level >= step.lvl ? 'var(--text-primary)' : 'var(--text-secondary)', textAlign: 'center' }}>{step.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Specs */}
                  <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem', border: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem', fontSize: '0.85rem' }}>
                    {[['What to Make', proj.type], ['Team Size', proj.teamSize], ['Budget Range', proj.budget], ['Preferred Channel', proj.contact]].map(([label, value]) => (
                      <div key={label}>
                        <strong style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase' }}>{label}</strong>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{value}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Status: <strong style={{ color: 'var(--accent)' }}>{proj.status}</strong>
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => onClientDelete(proj.id)} className="schedule-call-btn" style={{ background: 'transparent', border: '1px solid rgba(255, 0, 0, 0.4)', color: 'rgba(255, 0, 0, 0.8)', padding: '0.45rem 0.75rem', cursor: 'none', fontSize: '0.82rem', fontWeight: 600 }}>
                        🗑️ Delete
                      </button>
                      {level <= 3 && (
                        <a href="https://cal.com/matthewvargas" target="_blank" rel="noopener noreferrer" className="schedule-call-btn" style={{ textDecoration: 'none', fontSize: '0.82rem', padding: '0.45rem 0.9rem', cursor: 'none' }}>
                          BOOK DISCOVERY CALL &rarr;
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
