import { UtensilsCrossed, Leaf, BookOpen } from 'lucide-react';
import chefImg from '../assets/chef.jpg';

const BADGES = [
  { icon: UtensilsCrossed, label: 'Fait maison' },
  { icon: Leaf,            label: 'Produits locaux' },
  { icon: BookOpen,        label: 'Menu de saison' },
];

export default function Histoire() {
  return (
    <section id="histoire" className="section-pad" style={{ backgroundColor:'var(--color-cream)' }}>
      <div style={{ maxWidth:'1100px', margin:'0 auto' }}>

        {/* histoire-grid : 2 cols desktop → 1 col mobile via index.css */}
        <div className="histoire-grid">

          {/* Image */}
          <div style={{ position:'relative' }}>
            <img
              src={chefImg}
              alt="Le chef en cuisine"
              className="histoire-img"
            />
            {/* Border déco — masquée sur mobile via histoire-border en index.css */}
            <div className="histoire-border" />
          </div>

          {/* Text */}
          <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
            <p className="label-overline" style={{
              color:'var(--color-terracotta)', letterSpacing:'0.25em',
            }}>
              Notre histoire
            </p>

            <h2 style={{
              fontFamily:'var(--font-serif)',
              fontSize:'clamp(1.875rem, 4vw, 3rem)',
              fontWeight:400, lineHeight:1.15,
              color:'var(--color-text-dark)',
            }}>
              Une table de partage,{' '}
              <em style={{ fontStyle:'italic', color:'var(--color-terracotta)', display:'block' }}>
                entre Rhône et Méditerranée
              </em>
            </h2>

            <p style={{
              fontFamily:'var(--font-sans)', fontSize:'0.9375rem',
              lineHeight:1.8, color:'var(--color-text-muted)',
            }}>
              Née d'une passion pour les produits du terroir et les voyages en
              Méditerranée, Maison Lumière célèbre une cuisine de partage et de
              saison. Chaque assiette raconte une histoire, celle d'artisans
              passionnés et de saveurs authentiques.
            </p>

            {/* Signature */}
            <div>
              <p style={{
                fontFamily:'var(--font-serif)', fontSize:'1.5rem',
                fontWeight:400, fontStyle:'italic',
                color:'var(--color-text-dark)', marginBottom:'0.25rem',
              }}>
                Thomas Beaumont
              </p>
              <p className="label-overline" style={{
                color:'var(--color-text-muted)', letterSpacing:'0.2em',
              }}>
                Chef & Fondateur
              </p>
            </div>

            {/* Divider */}
            <div style={{ width:'3rem', height:'1px', backgroundColor:'var(--color-gold)' }} />

            {/* Badges */}
            <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
              {BADGES.map(({ icon: Icon, label }) => (
                <div key={label} style={{
                  display:'flex', alignItems:'center', gap:'0.4rem',
                  border:'1px solid var(--color-terracotta)',
                  color:'var(--color-terracotta)',
                  padding:'0.4rem 0.9rem',
                  fontFamily:'var(--font-sans)', fontSize:'0.6875rem',
                  fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase',
                }}>
                  <Icon size={12} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
