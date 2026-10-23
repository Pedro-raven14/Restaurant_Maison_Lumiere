import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail]       = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer style={{ backgroundColor:'var(--color-dark)',
      color:'var(--color-cream)', padding:'4rem 1.5rem 2rem' }}>

      <div style={{ maxWidth:'1200px', margin:'0 auto' }}>

        {/* footer-top : 2 cols → 1 col via index.css */}
        <div className="footer-top">

          {/* Brand */}
          <div>
            <p style={{ fontFamily:'var(--font-serif)', fontSize:'1.5rem',
              fontWeight:400, color:'var(--color-cream)', marginBottom:'0.75rem' }}>
              Maison{' '}
              <em style={{ fontStyle:'italic', color:'var(--color-gold)' }}>Lumière</em>
            </p>
            <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.875rem',
              color:'rgba(245,240,232,0.55)', lineHeight:1.7, maxWidth:'260px' }}>
              Bistronomie de saison, au cœur de la Presqu'île lyonnaise.
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <p className="label-overline" style={{
              color:'var(--color-gold)', letterSpacing:'0.25em', marginBottom:'1rem' }}>
              La lettre de saison
            </p>
            {subscribed ? (
              <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.875rem',
                color:'rgba(245,240,232,0.6)' }}>
                Merci, vous êtes inscrit(e).
              </p>
            ) : (
              <form onSubmit={handleSubscribe}
                style={{ display:'flex', alignItems:'center' }}>
                <input type="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email" required
                  style={{ flex:1, background:'transparent', border:'none',
                    borderBottom:'1px solid rgba(245,240,232,0.25)',
                    color:'var(--color-cream)', fontFamily:'var(--font-sans)',
                    fontSize:'0.875rem', padding:'0.5rem 0', outline:'none',
                    minWidth:0 }} />
                <button type="submit" aria-label="S'inscrire à la newsletter"
                  style={{ background:'none', border:'none',
                    color:'var(--color-cream)', cursor:'pointer',
                    padding:'0.25rem 0 0.25rem 0.5rem',
                    display:'flex', alignItems:'center',
                    opacity:0.7, transition:'opacity 0.2s', flexShrink:0 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom — footer-bottom et footer-legal gèrent le wrap mobile */}
        <div className="footer-bottom" style={{
          display:'flex', justifyContent:'space-between',
          alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
          <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.75rem',
            color:'rgba(245,240,232,0.35)' }}>
            &copy; 2025 Maison Lumière — Tous droits réservés
          </p>
          <div className="footer-legal" style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap' }}>
            {['Mentions légales', 'CGV', 'Cookies'].map((item) => (
              <a key={item} href="#" onClick={(e) => e.preventDefault()}
                style={{ fontFamily:'var(--font-sans)', fontSize:'0.75rem',
                  color:'rgba(245,240,232,0.35)', textDecoration:'none',
                  transition:'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(245,240,232,0.7)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,240,232,0.35)')}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
