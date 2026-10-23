import { ChevronDown } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

export default function Hero() {
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="accueil" style={{
      position:'relative', width:'100%', height:'100vh',
      minHeight:'580px', overflow:'hidden',
      display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', textAlign:'center',
    }}>
      {/* Background */}
      <img src={heroImg} alt="" aria-hidden="true" style={{
        position:'absolute', inset:0, width:'100%', height:'100%',
        objectFit:'cover', objectPosition:'center',
      }} />

      {/* Overlay */}
      <div style={{ position:'absolute', inset:0,
        background:'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.62) 100%)',
      }} />

      {/* Content */}
      <div style={{ position:'relative', zIndex:1, width:'100%',
        maxWidth:'820px', padding:'0 1.25rem' }}>

        <p className="label-overline" style={{
          color:'var(--color-gold-light)', marginBottom:'1.25rem', letterSpacing:'0.3em',
        }}>
          Lyon · Depuis 2018
        </p>

        <h1 style={{
          fontFamily:'var(--font-serif)',
          fontSize:'clamp(2.4rem, 9vw, 6.5rem)',
          fontWeight:300, lineHeight:1.05, color:'#fff', marginBottom:'1.25rem',
        }}>
          L'art de recevoir,
          <br />
          <em style={{ fontStyle:'italic' }}>à la lyonnaise</em>
        </h1>

        <p style={{
          fontFamily:'var(--font-sans)', fontSize:'clamp(0.75rem, 2vw, 0.875rem)',
          fontWeight:300, letterSpacing:'0.08em',
          color:'rgba(255,255,255,0.85)', marginBottom:'2.5rem',
          lineHeight:1.6,
        }}>
          Cuisine bistronomique&nbsp;·&nbsp;Produits de saison&nbsp;·&nbsp;Ouvert du mardi au samedi
        </p>

        {/* CTA — hero-cta-group bascule en colonne sous 480px via index.css */}
        <div className="hero-cta-group" style={{
          display:'flex', alignItems:'center', justifyContent:'center',
          gap:'1rem', flexWrap:'wrap',
        }}>
          <button className="btn-outline-cream" onClick={() => scrollTo('#menu')}>
            Découvrir le menu
          </button>
          <button className="btn-terracotta" onClick={() => scrollTo('#reservation')}>
            Réserver
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button onClick={() => scrollTo('#histoire')} aria-label="Défiler vers le bas"
        style={{ position:'absolute', bottom:'2rem', left:'50%',
          transform:'translateX(-50%)', background:'none', border:'none',
          color:'rgba(255,255,255,0.7)', cursor:'pointer',
          animation:'hero-bounce 2s infinite', zIndex:1 }}>
        <ChevronDown size={28} />
      </button>

      <style>{`
        @keyframes hero-bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}
