interface Props {
  isAdminModalOpen: boolean;
  adminPasscode: string;
  setAdminPasscode: (v: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function AdminLoginModal({ isAdminModalOpen, adminPasscode, setAdminPasscode, onClose, onSubmit }: Props) {
  if (!isAdminModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '360px' }}>
        <button className="modal-close-btn" onClick={onClose} style={{ cursor: 'none' }}>&times;</button>
        <h4 className="modal-title">Admin Passcode</h4>
        <form onSubmit={onSubmit} className="inquiry-form" style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label htmlFor="admin-pin">Enter 4-Digit PIN</label>
            <input
              type="password"
              id="admin-pin"
              className="form-input"
              maxLength={6}
              placeholder="Enter PIN"
              value={adminPasscode}
              onChange={e => setAdminPasscode(e.target.value)}
              required
              style={{ letterSpacing: '0.25em', textAlign: 'center', fontSize: '1.25rem' }}
            />
          </div>
          <button type="submit" className="schedule-call-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', cursor: 'none' }}>
            Unlock Studio &rarr;
          </button>
        </form>
      </div>
    </div>
  );
}
