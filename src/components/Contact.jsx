import { MapPin, Phone, Mail, Camera, Users } from 'lucide-react';

const HORAIRES = [
  { jour: 'Lundi',    horaire: 'Fermé' },
  { jour: 'Mardi',    horaire: '12h–14h & 19h–22h' },
  { jour: 'Mercredi', horaire: '12h–14h & 19h–22h' },
  { jour: 'Jeudi',    horaire: '12h–14h & 19h–22h' },
  { jour: 'Vendredi', horaire: '12h–14h & 19h–22h' },
  { jour: 'Samedi',   horaire: '12h–14h & 19h–22h' },
  { jour: 'Dimanche', horaire: 'Fermé' },
];

export default function Contact() {
  return (
    <section id="contact"
      style={{ backgroundColor:'var(--color-forest)', color:'var(--color-cream)' }}>

      {/* contact-grid : 2 cols → 1 col via index.css */}
      <div className="contact-grid" style={{ maxWidth:'1280px', margin:'0 auto' }}>

        {/* ── Left : infos — contact-left-pad ── */}
        <div className="contact-left-pad">
          <p className="label-overline" style={{
            color:'var(--color-gold)', letterSpacing:'0.25em', marginBottom:'1rem',
          }}>
            Infos pratiques
          </p>
          <h2 style={{
            fontFamily:'var(--font-serif)',
            fontSize:'clamp(1.875rem, 4vw, 2.75rem)',
            fontWeight:400, color:'var(--color-cream)', marginBottom:'2rem',
          }}>
            Nous trouver
          </h2>

          {/* Coordonnées */}
          <div style={{ display:'flex', flexDirection:'column',
            gap:'1rem', marginBottom:'2.5rem' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem' }}>
              <MapPin size={16} style={{
                color:'var(--color-gold)', flexShrink:0, marginTop:'2px' }} />
              <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.9rem',
                lineHeight:1.6, color:'rgba(245,240,232,0.85)' }}>
                12 rue des Lumières, 69002 Lyon
              </p>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
              <Phone size={16} style={{ color:'var(--color-gold)', flexShrink:0 }} />
              <a href="tel:+33478000000" style={{
                fontFamily:'var(--font-sans)', fontSize:'0.9rem',
                color:'rgba(245,240,232,0.85)', textDecoration:'none' }}>
                04 78 00 00 00
              </a>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
              <Mail size={16} style={{ color:'var(--color-gold)', flexShrink:0 }} />
              <a href="mailto:bonjour@maisonlumiere.fr" style={{
                fontFamily:'var(--font-sans)', fontSize:'0.9rem',
                color:'rgba(245,240,232,0.85)', textDecoration:'none' }}>
                bonjour@maisonlumiere.fr
              </a>
            </div>
          </div>

          {/* Horaires */}
          <div style={{ marginBottom:'2.5rem' }}>
            {HORAIRES.map(({ jour, horaire }) => {
              const ferme = horaire === 'Fermé';
              return (
                <div key={jour} style={{
                  display:'flex', justifyContent:'space-between',
                  borderBottom:'1px solid rgba(245,240,232,0.1)',
                  padding:'0.55rem 0',
                }}>
                  <span style={{ fontFamily:'var(--font-sans)', fontSize:'0.8125rem',
                    color: ferme ? 'rgba(245,240,232,0.35)' : 'rgba(245,240,232,0.75)' }}>
                    {jour}
                  </span>
                  <span style={{ fontFamily:'var(--font-sans)', fontSize:'0.8125rem',
                    color: ferme ? 'rgba(245,240,232,0.35)' : 'var(--color-gold)' }}>
                    {horaire}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Réseaux sociaux */}
          <div style={{ display:'flex', gap:'0.75rem' }}>
            {[{ icon: Camera, label: 'Instagram' }, { icon: Users, label: 'Facebook' }]
              .map(({ icon: Icon, label }) => (
              <a key={label} href="#" aria-label={label} style={{
                width:'40px', height:'40px',
                border:'1px solid rgba(245,240,232,0.3)',
                borderRadius:'50%', display:'flex',
                alignItems:'center', justifyContent:'center',
                color:'rgba(245,240,232,0.7)', textDecoration:'none',
                transition:'border-color 0.2s, color 0.2s',
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-gold)';
                  e.currentTarget.style.color = 'var(--color-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(245,240,232,0.3)';
                  e.currentTarget.style.color = 'rgba(245,240,232,0.7)';
                }}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* ── Right : carte OSM — contact-map ── */}
        <div className="contact-map">
          <iframe
            title="Localisation Maison Lumière – Lyon 2e"
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.822%2C45.748%2C4.836%2C45.756&layer=mapnik&marker=45.752%2C4.829"
            style={{ width:'100%', height:'100%', minHeight:'320px', border:'none' }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
