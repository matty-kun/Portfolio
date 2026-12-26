import type { ExtraActivity } from '../domain/entities/Resume';

interface Props {
  extras: ExtraActivity[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onBack: () => void;
}

const isExternalUrl = (url?: string | string[]) => {
  if (!url || Array.isArray(url)) return false;
  return url.startsWith('http') && !url.includes('picsum.photos') && !url.endsWith('.png') && !url.endsWith('.jpg') && !url.endsWith('.jpeg');
};

export function CertificatesPage({ extras, selectedIndex, onSelect, onBack }: Props) {
  const cert = extras[selectedIndex];

  return (
    <section className="section">
      <button
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1rem', padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        &larr; Back to Home
      </button>

      <h3 className="section-title">Certifications &amp; Achievements</h3>

      <div className="certificates-layout" style={{ marginTop: '2rem' }}>
        <div className="certificates-viewer">
          <div className="certificate-display-frame" style={{ minHeight: '350px' }}>
            {typeof cert?.link==='string' && cert.link.endsWith('.pdf') ? (
              <div style={{width:'100%'}}>
                <iframe title={cert.title} src={cert.link} style={{width:'100%',height:'60vh',border:0}}/>
                <a href={cert.link} target="_blank" rel="noopener noreferrer">Open certificate (PDF) &#8599;</a>
              </div>
            ) : isExternalUrl(cert?.link) ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <p style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                  This certification is verified and hosted externally on freeCodeCamp.
                </p>
                <a
                  href={cert?.link as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-website-pill"
                  style={{ padding: '0.6rem 1.2rem', fontSize: '1rem', borderRadius: 0, textDecoration: 'none' }}
                >
                  Verify Certification ↗
                </a>
              </div>
            ) : Array.isArray(cert?.link) ? (
              (cert?.link as string[]).map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc}
                  alt={`${cert?.title} - Page ${idx + 1}`}
                  className="certificate-image-large"
                />
              ))
            ) : (
              <img
                src={cert?.link as string}
                alt={cert?.title}
                className="certificate-image-large"
              />
            )}
          </div>
          <h4 className="certificate-display-title">{cert?.title}</h4>
        </div>

        <div className="certificates-sidebar">
          <h4 className="sidebar-title">All Certificates</h4>
          <div className="certificates-list-container">
            {extras.map((extra, index) => (
              <button
                key={index}
                onClick={() => onSelect(index)}
                className={`certificate-list-item ${index === selectedIndex ? 'active' : ''}`}
              >
                <span className="item-title">{extra.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
