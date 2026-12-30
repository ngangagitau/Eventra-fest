import { Plane, Calendar, Users, Palette, Handshake } from 'lucide-react';
import { pillars as defaultPillars } from '../data/events';
import { useAdmin } from '../context/AdminContext';
import Seo from '../components/Seo';

const iconMap = { plane: Plane, calendar: Calendar, users: Users, palette: Palette, handshake: Handshake };

export default function About() {
  const { siteConfig } = useAdmin();
  const activePillars = siteConfig?.pillars?.length ? siteConfig.pillars : defaultPillars;

  return (
    <div className="page">
      <Seo
        title="Why Us & Our Story"
        description={siteConfig?.aboutDescription}
      />
      <section>
        <div className="container">
          <div className="section-head">
            <div className="section-label">{siteConfig?.aboutEyebrow || 'Our Story'}</div>
            <h2>{siteConfig?.aboutTitle || 'More Than Events, We Create Memories'}</h2>
          </div>
          <p style={{ color: 'var(--muted)', maxWidth: 760, margin: '0 auto 56px', textAlign: 'center' }}>
            {siteConfig?.aboutDescription}
          </p>

          <div className="pillars-row">
            {activePillars.map((p, idx) => {
              const Icon = iconMap[p.icon] || Palette;
              return (
                <div className="pillar-card" key={`${p.title}-${idx}`}>
                  <div className="pillar-icon"><Icon size={26} /></div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
