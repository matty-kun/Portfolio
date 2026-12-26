import { getContactIcon } from '../../utils/icons';
import type { useInquiryForm } from '../../hooks/useInquiryForm';

type InquiryFormState = ReturnType<typeof useInquiryForm>;

interface Props extends InquiryFormState {
  isDashboardOpen: boolean;
  setIsDashboardOpen: (v: boolean) => void;
}

export function ProjectInquiryModal({
  isProjectModalOpen,
  isSubmittedSuccess,
  formStep,
  emailError,
  inquiryEmail, setInquiryEmail, setEmailError,
  inquiryBusiness, setInquiryBusiness,
  inquiryType, setInquiryType,
  inquiryTeamSize, setInquiryTeamSize,
  inquiryBudget, setInquiryBudget,
  inquiryContactMethod, setInquiryContactMethod,
  handleCloseModal,
  isNextDisabled,
  handleNextStep,
  handlePrevStep,
  selectOptionAndAdvance,
  handleFormSubmit,
  setIsDashboardOpen,
}: Props) {
  if (!isProjectModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleCloseModal}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: isSubmittedSuccess ? '400px' : '580px', transition: 'all 0.3s ease' }}>
        <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close modal">&times;</button>

        {isSubmittedSuccess ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', display: 'inline-block' }}>✨</div>
            <h4 className="modal-title" style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: 700 }}>Brief Logged!</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', margin: '0 0 1.5rem 0' }}>
              Your system architecture requirements have been directly submitted to Matthew's cloud dashboard!
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <a
                href="https://cal.com/matthewvargas"
                target="_blank"
                rel="noopener noreferrer"
                className="schedule-call-btn"
                style={{ width: '100%', justifyContent: 'center', cursor: 'none', textDecoration: 'none' }}
                onClick={() => { handleCloseModal(); setIsDashboardOpen(true); }}
              >
                📅 BOOK DISCOVERY CALL &rarr;
              </a>
              <button
                onClick={() => { handleCloseModal(); setIsDashboardOpen(true); }}
                style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '0.6rem', fontSize: '0.85rem', width: '100%', cursor: 'none', fontWeight: 600 }}
              >
                🚀 Open Client Hub Dashboard
              </button>
            </div>
          </div>
        ) : (
          <>
            <h4 className="modal-title">Start a Project</h4>

            {/* Progress stepper */}
            <div className="form-progress-header" style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="form-step-indicator" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Step {formStep} of 6
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {Math.round(((formStep - 1) / 5) * 100)}% Complete
                </span>
              </div>
              <div className="stepper-timeline-container" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0 4px', margin: '1.25rem 0' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: 'var(--border-color)', transform: 'translateY(-50%)', zIndex: 1 }} />
                <div style={{ position: 'absolute', top: '50%', left: 0, width: `${((formStep - 1) / 5) * 100}%`, height: '2px', background: 'var(--accent)', transform: 'translateY(-50%)', transition: 'width 0.4s cubic-bezier(0.25, 1, 0.5, 1)', zIndex: 1 }} />
                {[1, 2, 3, 4, 5, 6].map(step => {
                  const isCompleted = step < formStep;
                  const isActive = step === formStep;
                  return (
                    <div key={step} style={{ width: '14px', height: '14px', background: isCompleted ? 'var(--accent)' : 'var(--bg-secondary)', border: isCompleted || isActive ? '2px solid var(--accent)' : '2px solid var(--border-color)', zIndex: 2, transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', borderRadius: '0' }}>
                      {isActive && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                    </div>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="inquiry-form">
              {/* Step 1 */}
              {formStep === 1 && (
                <div key="step1" className="form-step-content">
                  <label htmlFor="client-business" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Business or Organization Type</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>What kind of business or organization is this project for?</p>
                  <div className="form-choice-grid">
                    {[
                      { value: 'Retail / Food & Beverage', label: '📦 Retail / Food & Beverage' },
                      { value: 'Agency / Consulting', label: '🖥️ Agency / Consulting' },
                      { value: 'SaaS / Tech Startup', label: '👾 SaaS / Tech Startup' },
                      { value: 'E-Commerce', label: '📦 E-Commerce' },
                      { value: 'Service-Based Business', label: '🕹️ Service-Based Business' },
                      { value: 'Government / LGU', label: '🧱 Government / LGU' },
                      { value: 'Individual / Freelancer', label: '💎 Individual / Freelancer' },
                      { value: 'Other', label: '🧩 Other' },
                    ].map(opt => (
                      <button key={opt.value} type="button" onClick={() => selectOptionAndAdvance(setInquiryBusiness, opt.value)} className={`form-choice-card ${inquiryBusiness === opt.value ? 'selected' : ''}`}>
                        <span>{opt.label}</span>
                        {inquiryBusiness === opt.value && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {formStep === 2 && (
                <div key="step2" className="form-step-content">
                  <label htmlFor="system-type" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>What do you want to make?</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>Select the primary system or application category.</p>
                  <div className="form-choice-grid">
                    {[
                      { value: 'Website', label: '💾 Website' },
                      { value: 'Web App', label: '🖥️ Web App' },
                      { value: 'Mobile App', label: '📟 Mobile App' },
                      { value: 'Custom System / POS', label: '🕹️ Custom System / POS' },
                      { value: 'E-Governance (e-Gov)', label: '🧱 E-Governance (e-Gov)' },
                      { value: 'Other', label: '🧩 Other' },
                    ].map(opt => (
                      <button key={opt.value} type="button" onClick={() => selectOptionAndAdvance(setInquiryType, opt.value)} className={`form-choice-card ${inquiryType === opt.value ? 'selected' : ''}`}>
                        <span>{opt.label}</span>
                        {inquiryType === opt.value && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {formStep === 3 && (
                <div key="step3" className="form-step-content">
                  <label htmlFor="team-size" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>How big is the team?</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>This helps estimate operational capacity and user seats required.</p>
                  <div className="form-choice-grid">
                    {['1 (Just Me)', '2 - 5 people', '6 - 15 people', '16 - 50 people', '50+ people'].map(val => (
                      <button key={val} type="button" onClick={() => selectOptionAndAdvance(setInquiryTeamSize, val)} className={`form-choice-card ${inquiryTeamSize === val ? 'selected' : ''}`}>
                        <span>{val}</span>
                        {inquiryTeamSize === val && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {formStep === 4 && (
                <div key="step4" className="form-step-content">
                  <label htmlFor="project-budget" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estimated Budget</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>Select a range that matches your planned project investment.</p>
                  <div className="form-choice-grid">
                    {[
                      { value: '< ₱50k', label: '< ₱50,000' },
                      { value: '₱50k - ₱100k', label: '₱50k - ₱100k' },
                      { value: '₱100k - ₱200k', label: '₱100k - ₱200k' },
                      { value: '₱200k+', label: '₱200k +' },
                      { value: 'Not Sure', label: 'Not Sure / Decided Later' },
                    ].map(opt => (
                      <button key={opt.value} type="button" onClick={() => selectOptionAndAdvance(setInquiryBudget, opt.value)} className={`form-choice-card ${inquiryBudget === opt.value ? 'selected' : ''}`}>
                        <span>{opt.label}</span>
                        {inquiryBudget === opt.value && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5 */}
              {formStep === 5 && (
                <div key="step5" className="form-step-content">
                  <label htmlFor="contact-method" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Preferred Communication</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>How should Matthew reach out to you to discuss the details?</p>
                  <div className="form-choice-grid">
                    {['Email', 'Telegram', 'Discord', 'LinkedIn', 'Facebook', 'Instagram', 'WhatsApp'].map(val => (
                      <button key={val} type="button" onClick={() => selectOptionAndAdvance(setInquiryContactMethod, val)} className={`form-choice-card ${inquiryContactMethod === val ? 'selected' : ''}`}>
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                          {getContactIcon(val)}
                          <span style={{ marginLeft: '0.25rem' }}>{val}</span>
                        </span>
                        {inquiryContactMethod === val && <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '0' }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6 */}
              {formStep === 6 && (
                <div key="step6" className="form-step-content">
                  <label htmlFor="client-email" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Email</label>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>Let's finish up with how we can reach you. We will send a confirmation and access link here.</p>
                  <input
                    type="email"
                    id="client-email"
                    className="form-input"
                    value={inquiryEmail}
                    onChange={e => { setInquiryEmail(e.target.value); if (emailError) setEmailError(''); }}
                    required
                    placeholder="e.g. john@example.com"
                    autoFocus
                    style={{ padding: '0.75rem', fontSize: '0.95rem' }}
                  />
                  {emailError && <span style={{ color: '#ff4d4d', fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' }}>⚠️ {emailError}</span>}
                </div>
              )}

              {/* Navigation */}
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                {formStep > 1 && (
                  <button type="button" onClick={handlePrevStep} className="schedule-call-btn" style={{ flex: 1, justifyContent: 'center', cursor: 'none', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                    &larr; Back
                  </button>
                )}
                {formStep < 6 ? (
                  <button type="button" onClick={handleNextStep} className="schedule-call-btn" disabled={isNextDisabled()} style={{ flex: 2, justifyContent: 'center', cursor: isNextDisabled() ? 'not-allowed' : 'none', opacity: isNextDisabled() ? 0.5 : 1 }}>
                    Next Step &rarr;
                  </button>
                ) : (
                  <button type="submit" className="schedule-call-btn" style={{ flex: 2, justifyContent: 'center', cursor: 'none' }}>
                    Submit Brief &rarr;
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
