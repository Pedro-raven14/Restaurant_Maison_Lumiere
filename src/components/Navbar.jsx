import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Accueil',        href: '#accueil' },
  { label: 'Notre Histoire', href: '#histoire' },
  { label: 'Menu',           href: '#menu' },
  { label: 'Galerie',        href: '#galerie' },
  { label: 'Réservation',    href: '#reservation' },
  { label: 'Contact',        href: '#contact' },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Ferme le menu si on redimensionne vers desktop */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const bg     = scrolled ? 'rgba(250,247,242,0.97)' : 'transparent';
  const shadow = scrolled ? '0 1px 12px rgba(0,0,0,0.08)' : 'none';
  const logoColor   = scrolled ? 'var(--color-text-dark)' : '#fff';
  const logoItalic  = scrolled ? 'var(--color-gold)'      : 'var(--color-gold-light)';
  const linkColor   = scrolled ? 'var(--color-text-dark)' : 'rgba(255,255,255,0.9)';
  const linkHover   = scrolled ? 'var(--color-terracotta)': '#fff';
  const burgerColor = scrolled ? 'var(--color-text-dark)' : '#fff';

  return (
    <header style={{ position:'fixed', top:0, left:0, right:0, zIndex:1000,
      transition:'background-color 0.35s ease, box-shadow 0.35s ease',
      backgroundColor: bg, boxShadow: shadow }}>

      {/* ── Top bar ── */}
      <div style={{ maxWidth:'1280px', margin:'0 auto', padding:'0 1.5rem',
        height:'72px', display:'flex', alignItems:'center',
        justifyContent:'space-between', gap:'1rem' }}>

        {/* Logo */}
        <a href="#accueil" onClick={(e) => scrollTo(e, '#accueil')}
          style={{ textDecoration:'none', flexShrink:0 }}>
          <span style={{ fontFamily:'var(--font-serif)', fontSize:'1.25rem',
            fontWeight:400, color: logoColor, letterSpacing:'0.02em' }}>
            Maison{' '}
            <em style={{ fontStyle:'italic', color: logoItalic }}>Lumière</em>
          </span>
        </a>

        {/* Nav desktop — classes CSS du index.css gèrent display */}
        <nav className="nav-desktop"
          style={{ alignItems:'center', gap:'1.5rem', flex:1, justifyContent:'center' }}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}
              style={{ fontFamily:'var(--font-sans)', fontSize:'0.6875rem', fontWeight:700,
                letterSpacing:'0.14em', textTransform:'uppercase', color: linkColor,
                textDecoration:'none', transition:'color 0.2s', whiteSpace:'nowrap' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = linkHover)}
              onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a href="#reservation" onClick={(e) => scrollTo(e, '#reservation')}
          className="nav-desktop btn-terracotta"
          style={{ textDecoration:'none', fontSize:'0.6875rem', fontWeight:700,
            letterSpacing:'0.14em', textTransform:'uppercase',
            padding:'0.6rem 1.25rem', flexShrink:0, whiteSpace:'nowrap' }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-terracotta-dark)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-terracotta)')}>
          Réserver une table
        </a>

        {/* Burger mobile — .nav-burger est display:none par défaut, flex ≤ 900px */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="nav-burger"
          style={{ background:'none', border:'none', color: burgerColor, padding:'0.25rem' }}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Drawer mobile ── */}
      {menuOpen && (
        <nav style={{ backgroundColor:'var(--color-cream-light)',
          borderTop:'1px solid rgba(0,0,0,0.06)',
          padding:'1.5rem 1.5rem 2rem',
          display:'flex', flexDirection:'column', gap:'1.25rem' }}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}
              style={{ fontFamily:'var(--font-sans)', fontSize:'0.8125rem', fontWeight:700,
                letterSpacing:'0.15em', textTransform:'uppercase',
                color:'var(--color-text-dark)', textDecoration:'none',
                padding:'0.35rem 0', borderBottom:'1px solid rgba(0,0,0,0.05)' }}>
              {link.label}
            </a>
          ))}
          <a href="#reservation" onClick={(e) => scrollTo(e, '#reservation')}
            style={{ marginTop:'0.5rem', display:'block', textAlign:'center',
              backgroundColor:'var(--color-terracotta)', color:'#fff',
              padding:'0.85rem 1.5rem', fontFamily:'var(--font-sans)',
              fontSize:'0.6875rem', fontWeight:700, letterSpacing:'0.15em',
              textTransform:'uppercase', textDecoration:'none' }}>
            Réserver une table
          </a>
        </nav>
      )}
    </header>
  );
}
