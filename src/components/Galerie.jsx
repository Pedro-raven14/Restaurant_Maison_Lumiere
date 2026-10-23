import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

import imgSalle    from '../assets/g-salle.jpg';
import imgVin      from '../assets/g-vin.jpg';
import imgTarte    from '../assets/g-tarte.jpg';
import imgVeloute  from '../assets/g-veloute.jpg';
import imgProduits from '../assets/g-produits.jpg';
import imgDressage from '../assets/g-dressage.jpg';
import chefImg     from '../assets/chef.jpg';

const PHOTOS = [
  { src: imgSalle,    alt: 'La salle du restaurant' },
  { src: imgVin,      alt: 'Verre de vin rouge' },
  { src: imgTarte,    alt: 'Tarte Tatin maison' },
  { src: imgVeloute,  alt: 'Velouté de saison' },
  { src: imgProduits, alt: 'Produits frais du marché' },
  { src: imgDressage, alt: 'Dressage d\'une assiette' },
  { src: chefImg,     alt: 'Le chef' },
];

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null);

  const open  = (i) => { setLightbox(i);    document.body.style.overflow = 'hidden'; };
  const close = ()  => { setLightbox(null); document.body.style.overflow = ''; };
  const prev  = useCallback(() => setLightbox((l) => (l - 1 + PHOTOS.length) % PHOTOS.length), []);
  const next  = useCallback(() => setLightbox((l) => (l + 1) % PHOTOS.length), []);

  /* Keyboard navigation */
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape')     close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, prev, next]);

  return (
    <section id="galerie" className="section-pad" style={{ backgroundColor:'var(--color-cream)' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto' }}>

        {/* Header — galerie-header wrap en colonne sur mobile */}
        <div className="galerie-header">
          <div>
            <p className="label-overline" style={{
              color:'var(--color-terracotta)', letterSpacing:'0.25em', marginBottom:'0.5rem',
            }}>
              Galerie
            </p>
            <h2 style={{
              fontFamily:'var(--font-serif)',
              fontSize:'clamp(1.875rem, 5vw, 3.25rem)',
              fontWeight:400, color:'var(--color-text-dark)', lineHeight:1.1,
            }}>
              Instants{' '}
              <em style={{ fontStyle:'italic', color:'var(--color-terracotta)' }}>de table</em>
            </h2>
          </div>
          <p style={{
            fontFamily:'var(--font-sans)', fontSize:'0.9375rem',
            color:'var(--color-text-muted)', lineHeight:1.7,
            maxWidth:'320px', alignSelf:'flex-end',
          }}>
            Lumière dorée, gestes précis, produits sincères : un aperçu de ce qui vous attend.
          </p>
        </div>

        {/* Masonry — galerie-columns gère 3→2→1 via index.css */}
        <div className="galerie-columns">
          {PHOTOS.map((photo, i) => (
            <div key={i} onClick={() => open(i)} style={{
              breakInside:'avoid', marginBottom:'12px',
              cursor:'pointer', overflow:'hidden',
            }}>
              <img src={photo.src} alt={photo.alt} style={{
                width:'100%', display:'block',
                transition:'transform 0.4s ease',
              }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox-overlay" onClick={close}
          role="dialog" aria-modal="true" aria-label="Galerie photo">

          {/* Prev */}
          <button onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Photo précédente"
            style={{ position:'absolute', left:'0.75rem',
              background:'rgba(0,0,0,0.3)', border:'none',
              color:'#fff', borderRadius:'50%',
              width:'48px', height:'48px',
              display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'pointer', transition:'background 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.6)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.3)')}>
            <ChevronLeft size={28} />
          </button>

          <img src={PHOTOS[lightbox].src} alt={PHOTOS[lightbox].alt}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth:'90vw', maxHeight:'82vh',
              objectFit:'contain', boxShadow:'0 24px 80px rgba(0,0,0,0.6)' }} />

          {/* Next */}
          <button onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Photo suivante"
            style={{ position:'absolute', right:'0.75rem',
              background:'rgba(0,0,0,0.3)', border:'none',
              color:'#fff', borderRadius:'50%',
              width:'48px', height:'48px',
              display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'pointer', transition:'background 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.6)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.3)')}>
            <ChevronRight size={28} />
          </button>

          {/* Close */}
          <button onClick={close} aria-label="Fermer la galerie"
            style={{ position:'absolute', top:'1rem', right:'1rem',
              background:'rgba(0,0,0,0.3)', border:'none',
              color:'#fff', borderRadius:'50%',
              width:'40px', height:'40px',
              display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'pointer', transition:'background 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.6)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.3)')}>
            <X size={20} />
          </button>

          {/* Counter */}
          <p style={{ position:'absolute', bottom:'1.25rem', left:'50%',
            transform:'translateX(-50%)',
            fontFamily:'var(--font-sans)', fontSize:'0.75rem',
            color:'rgba(255,255,255,0.55)', letterSpacing:'0.1em' }}>
            {lightbox + 1} / {PHOTOS.length}
          </p>
        </div>
      )}
    </section>
  );
}
