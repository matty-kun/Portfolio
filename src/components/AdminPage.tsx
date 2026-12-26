
import { getStatusProgress, getBusinessIcon } from '../utils/status';
import type { useAdmin } from '../hooks/useAdmin';

type AdminState = ReturnType<typeof useAdmin>;

interface Props extends AdminState {
  onLogout: () => void;
}

export function AdminPage({
  onLogout,
  adminActiveTab, setAdminActiveTab,
  submittedProjects,
  expandedHistory, toggleExpandedHistory,
  handleAdminStatusChange,
  handleAdminArchive,
  handleAdminDelete,
  getGroupedProjects,
  calculatePipelineStats,
  getProjectHistory,
  isAddLeadOpen, setIsAddLeadOpen,
  leadName, setLeadName,
  leadEmail, setLeadEmail,
  leadEmailError, setLeadEmailError,
  leadBusiness, setLeadBusiness,
  leadType, setLeadType,
  leadTeamSize, setLeadTeamSize,
  leadBudget, setLeadBudget,
  leadContact, setLeadContact,
  leadMeetingDate, setLeadMeetingDate,
  leadNotes, setLeadNotes,
  handleAddLeadSubmit,
}: Props) {
  const { totalProjects, ongoingClients } = calculatePipelineStats();
  const grouped = getGroupedProjects();

  return (
    <>
      <main className="resume-container admin-fullscreen" style={{ padding: '2rem 1.5rem', minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Header */}
        <div className="dashboard-header">
          <h3 className="dashboard-title">⚙️ Dashboard</h3>
          <button onClick={onLogout} className="schedule-call-btn dashboard-logout-btn" style={{ cursor: 'none' }}>
            🔒 Log Out
          </button>
        </div>

        {/* Tabs & Action bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['active', 'archived'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setAdminActiveTab(tab)}
                style={{ background: adminActiveTab === tab ? 'var(--accent)' : 'transparent', color: adminActiveTab === tab ? '#fff' : 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '0.5rem 1rem', fontSize: '0.9rem', cursor: 'none', fontWeight: 600 }}
              >
                {tab === 'active'
                  ? `Active Briefs (${submittedProjects.filter(p => p.status !== 'Archived').length})`
                  : `Archived (${submittedProjects.filter(p => p.status === 'Archived').length})`}
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsAddLeadOpen(true)}
            className="schedule-call-btn"
            style={{ cursor: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Lead
          </button>
        </div>

        {/* Pipeline Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '0.5rem' }}>
          {[
            { label: 'Overall Projects', value: totalProjects, sub: 'Total submissions received' },
            { label: 'Ongoing Clients',  value: ongoingClients, sub: 'Active design & dev cycles' },
          ].map(card => (
            <div key={card.label} style={{ border: '1px solid var(--border-color)', padding: '1rem 1.25rem', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 600 }}>{card.label}</span>
              <h4 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{card.value}</h4>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{card.sub}</span>
            </div>
          ))}
        </div>

        {/* Inquiries Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {grouped.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '240px', border: '1px dashed var(--border-color)', color: 'var(--text-secondary)' }}>
              <span style={{ fontSize: '1.1rem' }}>📭 No {adminActiveTab} inquiries found.</span>
              <span style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Awaiting new project submissions from the main website brief form.</span>
            </div>
          ) : (
            grouped.map(group => (
              <div key={group.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                    <span style={{ marginRight: '0.4rem' }}>{group.emoji}</span>
                    <span style={{ textTransform: 'uppercase' }}>{group.name}</span> ({group.items.length})
                  </span>
                  <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {group.items.map((proj: any) => {
                    const bizIcon = getBusinessIcon(proj.business);
                    const pct = getStatusProgress(proj.status);
                    const history = getProjectHistory(proj.id, 'Reviewing Brief', proj.date);
                    const isExpanded = expandedHistory.has(proj.id);

                    return (
                      <div key={proj.id} style={{ border: '1px solid var(--border-color)', padding: '1.25rem', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}>
                        {/* Title & ID */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{bizIcon} {proj.type}</h4>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>{proj.id}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>• {proj.date}</span>
                          </div>
                        </div>

                        {/* Details */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                          <span>📧 <strong><a href={`mailto:${proj.email}`} style={{ color: 'var(--text-primary)', cursor: 'none', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}>{proj.email}</a></strong></span>
                          <span>Company: <strong style={{ color: 'var(--text-primary)' }}>{proj.business}</strong></span>
                          <span>Team: <strong style={{ color: 'var(--text-primary)' }}>{proj.teamSize}</strong></span>
                          <span>Budget: <strong style={{ color: 'var(--text-primary)' }}>{proj.budget}</strong></span>
                          <span>Contact: <strong style={{ color: 'var(--text-primary)' }}>{proj.contact}</strong></span>
                        </div>

                        {/* Progress bar */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>Status: <span style={{ color: 'var(--accent)' }}>{proj.status}</span></span>
                            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{pct}% Complete</span>
                          </div>
                          <div style={{ height: '6px', background: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.4s ease' }} />
                          </div>
                        </div>

                        {/* History timeline */}
                        <div style={{ padding: '0.75rem 1rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
                          <button
                            onClick={() => toggleExpandedHistory(proj.id)}
                            style={{ background: 'transparent', border: 'none', padding: 0, width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'none', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                          >
                            <span>📜 Status History Timeline ({history.length})</span>
                            <span style={{ transition: 'transform 0.2s ease', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
                          </button>
                          {isExpanded && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative', paddingLeft: '1rem', borderLeft: '1px solid var(--border-color)', marginLeft: '0.25rem', marginTop: '0.75rem' }}>
                              {history.map((hist: any, idx: number) => (
                                <div key={idx} style={{ position: 'relative', fontSize: '0.78rem', color: 'var(--text-primary)' }}>
                                  <div style={{ position: 'absolute', left: '-1.32rem', top: '0.25rem', width: '6px', height: '6px', borderRadius: '50%', background: idx === history.length - 1 ? 'var(--accent)' : 'var(--text-secondary)', border: '2px solid var(--bg-primary)' }} />
                                  <div><strong>{hist.status}</strong> <span style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', marginLeft: '0.5rem' }}>— {hist.timestamp}</span></div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem', paddingTop: '0.75rem', borderTop: '1px dashed var(--border-color)', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Update status to:</span>
                            <select
                              id={`admin-status-${proj.id}`}
                              className="form-select"
                              value={proj.status}
                              onChange={e => handleAdminStatusChange(proj.id, e.target.value)}
                              style={{ padding: '0.2rem 1.75rem 0.2rem 0.5rem', backgroundPosition: 'right 0.5rem center', backgroundSize: '8px', fontSize: '0.78rem', width: 'auto', margin: 0 }}
                            >
                              {['Reviewing Brief', 'Brief Accepted', 'Discovery Call', 'Development', 'Testing', 'Completed', 'Archived'].map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => handleAdminArchive(proj.id)} style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '0.3rem 0.75rem', fontSize: '0.75rem', cursor: 'none' }}>
                              {proj.status === 'Archived' ? 'Unarchive' : 'Archive'}
                            </button>
                            <button onClick={() => handleAdminDelete(proj.id)} style={{ background: 'transparent', border: '1px solid rgba(255, 0, 0, 0.3)', color: 'rgba(255, 0, 0, 0.7)', padding: '0.3rem 0.75rem', fontSize: '0.75rem', cursor: 'none' }}>
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Add Lead Modal */}
      {isAddLeadOpen && (
        <div className="modal-overlay" onClick={() => setIsAddLeadOpen(false)} style={{ zIndex: 1000 }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '560px', padding: '2rem' }}>
            <button className="modal-close-btn" onClick={() => setIsAddLeadOpen(false)} aria-label="Close">&times;</button>
            <h4 className="modal-title" style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem' }}>➕ Add New Lead</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 1.5rem 0' }}>
              Log a lead from an in-person meeting or cold outreach. This will appear in your pipeline immediately.
            </p>

            <form onSubmit={handleAddLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Contact Name</label>
                  <input className="form-input" type="text" placeholder="e.g. Juan dela Cruz" value={leadName} onChange={e => setLeadName(e.target.value)} style={{ cursor: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email <span style={{ color: 'var(--accent)' }}>*</span></label>
                  <input className="form-input" type="email" placeholder="their@email.com" value={leadEmail} onChange={e => { setLeadEmail(e.target.value); setLeadEmailError(''); }} style={{ cursor: 'none', borderColor: leadEmailError ? 'rgba(255,80,80,0.6)' : undefined }} required />
                  {leadEmailError && <span style={{ fontSize: '0.75rem', color: 'rgba(255,80,80,0.9)' }}>{leadEmailError}</span>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Business Type</label>
                  <select className="form-select" value={leadBusiness} onChange={e => setLeadBusiness(e.target.value)} style={{ cursor: 'none' }}>
                    <option value="">— Select —</option>
                    {['Individual / Freelancer', 'Retail / Local Business', 'E-Commerce Brand', 'Service-Based Business', 'Startup / Agency', 'Government / NGO'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>What to Build</label>
                  <select className="form-select" value={leadType} onChange={e => setLeadType(e.target.value)} style={{ cursor: 'none' }}>
                    <option value="">— Select —</option>
                    {['Web Application', 'Mobile App', 'E-Commerce Store', 'Internal Tool / Dashboard', 'Landing Page / Portfolio', 'API / Backend System'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Team Size</label>
                  <select className="form-select" value={leadTeamSize} onChange={e => setLeadTeamSize(e.target.value)} style={{ cursor: 'none' }}>
                    <option value="">— Select —</option>
                    {['Solo (1)', 'Small (2–5)', 'Medium (6–20)', 'Large (20+)'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Est. Budget</label>
                  <select className="form-select" value={leadBudget} onChange={e => setLeadBudget(e.target.value)} style={{ cursor: 'none' }}>
                    <option value="">— Select —</option>
                    {['Under ₱10,000', '₱10,000 – ₱30,000', '₱30,000 – ₱80,000', '₱80,000 – ₱200,000', '₱200,000+'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Preferred Contact</label>
                  <select className="form-select" value={leadContact} onChange={e => setLeadContact(e.target.value)} style={{ cursor: 'none' }}>
                    <option value="">— Select —</option>
                    {['Email', 'Discord', 'WhatsApp', 'Telegram', 'Facebook Messenger', 'Phone / SMS'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Meeting / Lead Date</label>
                  <input className="form-input" type="date" value={leadMeetingDate} onChange={e => setLeadMeetingDate(e.target.value)} style={{ cursor: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Discovery Notes</label>
                <textarea className="form-input" placeholder="What problems did they mention? Any specifics from the meeting..." rows={3} value={leadNotes} onChange={e => setLeadNotes(e.target.value)} style={{ cursor: 'none', resize: 'vertical', fontFamily: 'inherit', fontSize: '0.9rem' }} />
              </div>

              <button type="submit" className="email-me-btn" style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center', cursor: 'none', fontSize: '0.95rem', padding: '0.75rem' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Log This Lead
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
